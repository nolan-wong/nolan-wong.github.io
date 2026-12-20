function r = dc_exergy_calculation(p)
% DC_EXERGY_CALCULATION  Energy + exergy model of a liquid-cooled data center,
%            written with the ME 40 formula sheet equations and Table A-4.
%
%   r = dc_exergy_calculation(p)
%
%   INPUT
%     p : inputs struct from dc_default_inputs.m
%
%   OUTPUT
%     r : struct of results. Powers in W, temperatures in K (plus _C copies
%         in deg C), enthalpies in kJ/kg.
%
%   CONTROL VOLUMES (CVs)
%     CV1  Chip       : electricity in  -> heat out at T_chip
%     CV2  Cold plate : heat from the chip warms the water T_in -> T_out
%     Then the warm water leaves: a fraction f_reuse of its heat goes to a
%     building, the rest is sent away unused. Pumps and fans use f_aux * Q.
%
%   ASSUMPTIONS
%     1. Steady state, steady flow (dE/dt = 0, dS/dt = 0, dX/dt = 0)
%     2. Kinetic and potential energy changes neglected (V^2/2 and gz)
%     3. No chiller: cooling water comes from an unlimited source at T_in
%     4. Water is a compressed liquid: h ~ hf(T), s ~ sf(T) from Table A-4
%     5. All electricity to the chips becomes heat
%     6. The chip surface is at one temperature, T_chip (boundary temp T_B)
%     7. Pump and fan work ends up as heat at T0 (all of its exergy destroyed)
%     8. No losses in the heat exchanger or piping to the building
%
%   Calls:     water_props (Table A-4 lookup) - a local function at the
%              bottom of THIS file
%   Called by: main_data_center_exergy (sections 2 and 5, and every sweep
%              through its local function run_sweep)


%% ==================================================================
%  STEP 1: Temperatures
%  Formula sheet: T(K) = T(C) + 273.15
%  ==================================================================

T_in_C   = p.T_in_C;                      % [C] water into the cold plate
T_out_C  = T_in_C  + p.dT_water;          % [C] water out of the cold plate
T_chip_C = T_out_C + p.dT_approach;       % [C] chip temperature

T0     = p.T0_C     + 273.15;             % [K] dead state (surroundings)
T_chip = T_chip_C   + 273.15;             % [K]


%% ==================================================================
%  STEP 2: Water properties from Table A-4 (with interpolation)
%  ==================================================================

[h_in,  s_in,  v_in] = water_props(T_in_C);   % state 1: cold plate inlet
[h_out, s_out, ~   ] = water_props(T_out_C);  % state 2: cold plate outlet
[h0,    s0,    ~   ] = water_props(p.T0_C);   % dead state at T0

% Table A-4 gives kJ/kg and kJ/(kg*K). Convert to J so powers come out in W.
h_in  = h_in  * 1000;    h_out = h_out * 1000;    h0 = h0 * 1000;    % [J/kg]
s_in  = s_in  * 1000;    s_out = s_out * 1000;    s0 = s0 * 1000;    % [J/(kg*K)]


%% ==================================================================
%  STEP 3: Heat load from the chips, and pump + fan power
%  ==================================================================

W_IT  = p.N_servers * p.chips_per_server * p.TDP_W;   % [W] electricity to the chips

Q     = p.f_liquid * W_IT;                             % [W] heat the water picks up

W_aux = p.f_aux * Q;                                   % [W] pumps and fans (set by p.f_aux)


%% ==================================================================
%  STEP 4: Mass flow rate of water  (energy balance on CV2)
%  Formula sheet, energy of an open system (rate), steady, no KE/PE, no work:
%     0 = Q_dot + m_dot*h_in - m_dot*h_out   ->   m_dot = Q / (h_out - h_in)
%  ==================================================================

mdot  = Q ./ (h_out - h_in);                 % [kg/s]

V_Lpm = mdot .* v_in * 1000 * 60;            % [L/min]  (volume flow = m_dot * v, 1 m^3 = 1000 L)


%% ==================================================================
%  STEP 5: Flow exergy of the water
%  Formula sheet, exergy of a flowing fluid (no KE/PE):
%     psi = (h - h0) - T0*(s - s0)
%  ==================================================================

psi_in  = (h_in  - h0) - T0 .* (s_in  - s0);    % [Governing eq for graph 3] [J/kg] at the inlet
psi_out = (h_out - h0) - T0 .* (s_out - s0);    % [Governing eq for graph 2 & 3] [J/kg] at the outlet

X_water_out = mdot .* psi_out;                  % [Governing eq for graph 2] [W] exergy flowing out with the water

% Formula sheet, change in exergy:  delta psi = psi2 - psi1
dX_water    = mdot .* (psi_out - psi_in);       % [Governing eq for graph 3] [W] exergy ADDED to the water by the chip


%% ==================================================================
%  STEP 6: CV1 - the chip
%  Electricity is pure work, so its exergy equals its energy.
%  It leaves the chip as heat at T_chip.
%
%  Formula sheet, exergy transfer by heat:   X_heat = (1 - T0/T)*Q
%  Formula sheet, exergy balance (steady):   X_destroyed = X_in - X_out
%  Formula sheet, entropy balance (steady):  S_gen = Q/T_B (heat leaving at T_B)
%  ==================================================================

X_elec    = Q;                                  % [W] exergy of electricity in

X_heat    = (1 - T0 ./ T_chip) .* Q;            % [Governing eq for graph 1] [W] exergy of the heat leaving the chip

Xd_chip   = X_elec - X_heat;                    % [Governing eq for graph 1] [W] exergy destroyed at the chip

Sgen_chip = Q ./ T_chip;                        % [W/K] entropy generated at the chip


%% ==================================================================
%  STEP 7: CV2 - heat transfer from chip to water
%  Formula sheet, exergy balance (steady):
%     0 = X_heat + m_dot*psi_in - m_dot*psi_out - X_destroyed
%  Formula sheet, entropy balance control volume (steady):
%     S_gen = m_dot*(s_out - s_in) - Q/T_B,   with T_B = T_chip
%  ==================================================================

Xd_HT   = X_heat - dX_water;                        % [Governing eq for graph 1] [W] destroyed by the temperature gap

Sgen_HT = mdot .* (s_out - s_in) - Q ./ T_chip;     % [W/K]


%% ==================================================================
%  STEP 8: Where the warm water and the pump power go
%  ==================================================================

% --- 8a. Heat reuse (only if the outlet water is hot enough to heat a building) ---
reuse_ok  = T_out_C >= p.T_reuse_min_C;             % true / false
f_eff     = p.f_reuse .* reuse_ok;                  % fraction of heat actually reused

Q_reuse   = f_eff .* Q;                             % [W] heat sent to the building
X_reuse   = f_eff .* dX_water;                      % [W] exergy sent with that heat

% --- 8b. The rest of the warm water is sent away unused ---
Q_reject  = Q + W_aux - Q_reuse;                    % [W] heat sent away (energy balance)
X_lost    = (1 - f_eff) .* dX_water;                % [W] exergy that leaves unused

% --- 8c. Pumps and fans: their work ends up as heat at T0 ---
% Formula sheet: X_destroyed = T0 * S_gen,  with S_gen = W_aux / T0
Xd_aux    = W_aux;                                  % [W] all pump/fan exergy is destroyed
Sgen_aux  = W_aux ./ T0;                            % [W/K]


%% ==================================================================
%  STEP 9: Totals and performance
%  Formula sheet, second-law efficiency: eta_II = exergy recovered / exergy expended
%  ==================================================================

W_total    = W_IT + W_aux;                          % [W] all electricity bought

Xd_chipHT  = Xd_chip + Xd_HT;                       % [W] destroyed in chip + cold plate
Sgen_chipHT = Sgen_chip + Sgen_HT;                  % [W/K] generated in chip + cold plate

Xd_total   = Xd_chipHT + Xd_aux;                    % [W] all exergy destroyed (incl. pumps/fans)

PUE        = W_total ./ W_IT;                       % [-] power usage effectiveness

eta_II     = X_reuse ./ W_total;                    % [-] useful exergy out / electricity in


%% ==================================================================
%  STEP 10: Save the results used by the Live Script and helper files
%  ==================================================================

% temperatures
r.T0 = T0;   r.T_chip = T_chip;   r.T_chip_max = p.T_chip_max_C + 273.15;
r.T_in_C = T_in_C;   r.T_out_C = T_out_C;   r.T_chip_C = T_chip_C;

% Table A-4 enthalpies (kJ/kg), used by the energy-balance check
r.h_in = h_in/1000;    r.h_out = h_out/1000;

% energy
r.W_IT = W_IT;   r.Q = Q;   r.mdot = mdot;   r.V_Lpm = V_Lpm;
r.W_aux = W_aux;   r.W_total = W_total;   r.Q_reuse = Q_reuse;   r.Q_reject = Q_reject;

% exergy
r.X_elec = X_elec;   r.X_water_out = X_water_out;   r.dX_water = dX_water;
r.X_reuse = X_reuse;   r.X_lost = X_lost;
r.Xd_chip = Xd_chip;   r.Xd_HT = Xd_HT;   r.Xd_aux = Xd_aux;
r.Xd_chipHT = Xd_chipHT;   r.Xd_total = Xd_total;

% entropy
r.Sgen_chip = Sgen_chip;   r.Sgen_HT = Sgen_HT;   r.Sgen_aux = Sgen_aux;
r.Sgen_chipHT = Sgen_chipHT;

% performance
r.PUE = PUE;   r.eta_II = eta_II;

% copy of the inputs, so other functions know which case this was
r.p = p;

end



% =====================================================================
%  LOCAL FUNCTION (only usable inside this file)
% =====================================================================

function [h, s, v] = water_props(T_C)
% WATER_PROPS  Liquid-water properties from Table A-4 (Saturated water -
%              Temperature table) using linear interpolation.
%
%   [h, s, v] = water_props(T_C)
%
%   INPUT
%     T_C : water temperature [deg C], between 0.01 and 100 C.
%           Can be a single number or a vector.
%
%   OUTPUT (same size as T_C)
%     h : specific enthalpy  [kJ/kg]     (= hf from Table A-4)
%     s : specific entropy   [kJ/(kg*K)] (= sf from Table A-4)
%     v : specific volume    [m^3/kg]    (= vf from Table A-4)
%
%   ASSUMPTION
%     The cooling water is a compressed liquid at a pressure a little above
%     saturation. For a liquid, h and s depend almost only on T, so we use
%     the SATURATED LIQUID values at the same temperature:
%         h(T, P) ~ hf(T),   s(T, P) ~ sf(T),   v(T, P) ~ vf(T)
%
%   INTERPOLATION (formula sheet):
%     y = y0 + (x - x0) * (y1 - y0) / (x1 - x0)
%
%   Local function: only dc_exergy_calculation can call it.


%% ------------------------------------------------------------------
%  Table A-4 rows from 0.01 C to 100 C
%  Columns:   T [C]    vf [m^3/kg]   hf [kJ/kg]   sf [kJ/(kg*K)]
%  ------------------------------------------------------------------

A4 = [ ...
      0.01   0.001000     0.001    0.0000
      5      0.001000    21.020    0.0763
     10      0.001000    42.022    0.1511
     15      0.001001    62.982    0.2245
     20      0.001002    83.915    0.2965
     25      0.001003   104.83     0.3672
     30      0.001004   125.74     0.4368
     35      0.001006   146.64     0.5051
     40      0.001008   167.53     0.5724
     45      0.001010   188.44     0.6386
     50      0.001012   209.34     0.7038
     55      0.001015   230.26     0.7680
     60      0.001017   251.18     0.8313
     65      0.001020   272.12     0.8937
     70      0.001023   293.07     0.9551
     75      0.001026   314.03     1.0158
     80      0.001029   335.02     1.0756
     85      0.001032   356.02     1.1346
     90      0.001036   377.04     1.1929
     95      0.001040   398.09     1.2504
    100      0.001043   419.17     1.3072 ];

T_table  = A4(:, 1);       % [C]
vf_table = A4(:, 2);       % [m^3/kg]
hf_table = A4(:, 3);       % [kJ/kg]
sf_table = A4(:, 4);       % [kJ/(kg*K)]


%% ------------------------------------------------------------------
%  Make sure every temperature is inside the table
%  ------------------------------------------------------------------

if any(T_C < T_table(1)) || any(T_C > T_table(end))
    error('water_props: T = %.1f C is outside Table A-4 range (0.01 to 100 C).', ...
          T_C(find(T_C < T_table(1) | T_C > T_table(end), 1)));
end


%% ------------------------------------------------------------------
%  Interpolate each requested temperature, one at a time
%  ------------------------------------------------------------------

h = zeros(size(T_C));      % preallocate outputs
s = zeros(size(T_C));
v = zeros(size(T_C));

for k = 1:numel(T_C)

    x = T_C(k);                                      % temperature we want

    % row i is the last table temperature at or below x
    i = find(T_table <= x, 1, 'last');
    i = min(i, numel(T_table) - 1);                  % so row i+1 exists at 100 C

    x0 = T_table(i);       x1 = T_table(i + 1);      % bracketing temperatures

    frac = (x - x0) / (x1 - x0);                     % (x - x0)/(x1 - x0)

    % y = y0 + (x - x0)*(y1 - y0)/(x1 - x0)   for each property
    h(k) = hf_table(i) + frac * (hf_table(i + 1) - hf_table(i));
    s(k) = sf_table(i) + frac * (sf_table(i + 1) - sf_table(i));
    v(k) = vf_table(i) + frac * (vf_table(i + 1) - vf_table(i));

end

end

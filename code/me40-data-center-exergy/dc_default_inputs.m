function p = dc_default_inputs()
% DC_DEFAULT_INPUTS  Returns every input the data-center exergy model needs.
%
%   p = dc_default_inputs();
%
%   All inputs live in ONE struct "p" so the team edits numbers in ONE place.
%   To model a different data center, change the numbers below (or overwrite
%   fields after calling this function, e.g. p.T0_C = 25;).
%
%   Temperatures are entered in degrees C. The model converts them to K.


%% ------------------------------------------------------------------
%  1) IT LOAD: how much heat the chips make
%  ------------------------------------------------------------------

p.N_servers        = 1;      % number of servers

p.chips_per_server = 8;      % GPUs per server that are liquid cooled

p.TDP_W            = 700;   % [W] thermal design power of ONE chip [PLACEHOLDER - datasheet]

p.f_liquid         = 0.95;    % fraction of chip heat picked up by the water (1.0 = all of it)


%% ------------------------------------------------------------------
%  2) CHIP AND WATER TEMPERATURES
%  ------------------------------------------------------------------

p.T_in_C           = 30;     % [C] water temperature entering the cold plate (assume minimum water temp to be 15C)

p.dT_water         = 5;      % [K] temperature rise of the water across the cold plate [PLACEHOLDER]

p.dT_approach      = 15;     % [K] chip temperature minus water OUTLET temperature [PLACEHOLDER]

p.T_chip_max_C     = 85;     % [C] max allowed chip temperature (maximum chip temp ~ 85C)


%% ------------------------------------------------------------------
%  3) ENVIRONMENT (DEAD STATE)
%  ------------------------------------------------------------------

p.T0_C             = 15;     % [C] ambient / dead-state temperature at the site [PLACEHOLDER - NOAA]


%% ------------------------------------------------------------------
%  4) PUMPS AND FANS
%  ------------------------------------------------------------------

p.f_aux            = 0.03;   % [-] pump + fan power as a fraction of the heat load
                             %     (0.03 = 3% of the chip heat) [PLACEHOLDER]


%% ------------------------------------------------------------------
%  5) HEAT REUSE (the modification)
%  ------------------------------------------------------------------

p.f_reuse          = 0.75;    % [-] fraction of heat sent to building heating (baseline = 0)

p.T_reuse_min_C    = 45;     % [C] outlet water must be at least this hot to heat a building [PLACEHOLDER]

end

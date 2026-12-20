function allPass = dc_check_balances(r, tol)
% DC_CHECK_BALANCES  Sanity checks on a result from dc_exergy_calculation.m.
%
%   allPass = dc_check_balances(r)
%   allPass = dc_check_balances(r, tol)
%
%   Prints PASS/FAIL for each check and returns true only if all pass.
%
%   CHECKS
%     1. Energy balance on the water:  Q = mdot*(h_out - h_in)
%     2. Overall energy balance:       W_total = Q_reject + Q_reuse
%                                      (+ heat not taken by water, if f_liquid < 1)
%     3. Overall exergy balance:       X_in = X_reuse + X_lost + X_destroyed
%     4. Exergy Destruction (each CV): X_destroyed = T0 * S_gen
%     5. Second law:                   S_gen >= 0 in every CV
%     6. Chip under its limit:         T_chip <= T_chip_max
%     7. Water stays liquid:           0 C < T_in and T_out < 100 C
%
%   Called by: main_data_center_exergy (sections 2 and 5)


% default relative tolerance if none given
if nargin < 2
    tol = 1e-6;
end

p = r.p;                                           % inputs used for this result

relErr = @(a, b) max(abs(a - b) ./ max(abs(b), 1));   % worst relative error over all points

fprintf('\n--- Sanity checks ---\n');


%% 1) Energy balance on the water  (h from Table A-4 is in kJ/kg -> x1000 for J/kg)
err1 = relErr(r.mdot .* (r.h_out - r.h_in) * 1000, r.Q);
ok1  = err1 < tol;
printCheck('Energy balance on water (Q = mdot dh)', ok1, err1);


%% 2) Overall energy balance (everything bought ends up as heat somewhere)
Q_not_liquid = r.W_IT - r.Q;                       % chip heat that goes to room air instead
err2 = relErr(r.Q_reject + r.Q_reuse + Q_not_liquid, r.W_total);
ok2  = err2 < tol;
printCheck('Overall energy balance', ok2, err2);


%% 3) Overall exergy balance (only the liquid-cooled part is tracked)
X_in = r.X_elec + r.W_aux;                         % exergy in: chips + pumps/fans
err3 = relErr(r.X_reuse + r.X_lost + r.Xd_total, X_in);
ok3  = err3 < tol;
printCheck('Overall exergy balance', ok3, err3);


%% 4) Gouy-Stodola theorem in every control volume
err4 = max([relErr(r.T0 .* r.Sgen_chip, r.Xd_chip), ...
            relErr(r.T0 .* r.Sgen_HT,   r.Xd_HT),   ...
            relErr(r.T0 .* r.Sgen_aux,  r.Xd_aux)]);
ok4  = err4 < tol;
printCheck('Gouy-Stodola: Xd = T0*Sgen (all CVs)', ok4, err4);


%% 5) Second law: entropy generation can never be negative
minSgen = min([r.Sgen_chip(:); r.Sgen_HT(:); r.Sgen_aux(:)]);
ok5     = minSgen >= -tol;
printCheck('Second law: Sgen >= 0 (all CVs)', ok5, minSgen);


%% 6) Chip temperature limit
ok6 = all(r.T_chip <= r.T_chip_max + 1e-9);
printCheck(sprintf('Chip below %.0f C limit', p.T_chip_max_C), ok6, max(r.T_chip_C));


%% 7) Single-phase liquid water
ok7 = all(r.T_in_C > 0) && all(r.T_out_C < 100);
printCheck('Water stays liquid (0 < T < 100 C)', ok7, max(r.T_out_C));


%% Summary
allPass = ok1 && ok2 && ok3 && ok4 && ok5 && ok6 && ok7;

if allPass
    fprintf('ALL CHECKS PASSED\n\n');
else
    fprintf('*** AT LEAST ONE CHECK FAILED - see above ***\n\n');
end

end


% =====================================================================
%  Local helper function (only visible inside this file)
% =====================================================================
function printCheck(name, ok, value)

if ok
    status = 'PASS';
else
    status = 'FAIL';
end

fprintf('  [%s]  %-42s  (value: %.3g)\n', status, name, value);

end

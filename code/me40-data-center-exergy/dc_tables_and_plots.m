function out = dc_tables_and_plots(action, varargin)
% DC_TABLES_AND_PLOTS  Results tables and the team plot style, in one file.
%
%   The first input picks the job:
%
%   T = dc_tables_and_plots("table", r, "Baseline")
%   T = dc_tables_and_plots("table", [rBase rHot], ["Baseline", "Hot water + reuse"])
%       -> table with one row per quantity, a Units column and one column
%          per case (each result must be a SINGLE case, not a sweep)
%
%   dc_tables_and_plots("style", gca)
%       -> applies the team plot style (big fonts, thick lines, grid) to the
%          current plot. Call it AFTER plotting and labeling.
%
%   Called by: main_data_center_exergy (sections 3 and every plot)
%   Owner: Person A (table) / Person B (plot style)

out = [];                                    % "style" returns nothing

switch lower(string(action))

    case "table"
        out = make_results_table(varargin{:});

    case "style"
        apply_plot_style(varargin{:});

    otherwise
        error('dc_tables_and_plots: first input must be "table" or "style".');

end

end



% =====================================================================
%  LOCAL FUNCTION 1: results table
% =====================================================================
function T = make_results_table(results, caseNames)

% If no names given, call them Case 1, Case 2, ...
if nargin < 2
    caseNames = "Case " + string(1:numel(results));
end


%% List of rows: {label, units, field name in r, scale factor}
%  Add or remove rows here to change what the table shows.

rows = { ...
    'Water inlet temperature',        'C',     'T_in_C',      1;
    'Water outlet temperature',       'C',     'T_out_C',     1;
    'Chip temperature',               'C',     'T_chip_C',    1;
    'Heat load to water, Q',          'kW',    'Q',           1e-3;
    'Water flow rate',                'L/min', 'V_Lpm',       1;
    'Pumps + fans power',             'kW',    'W_aux',       1e-3;
    'Total electricity',              'kW',    'W_total',     1e-3;
    'Power Usage Efficiency (PUE)',    '-',     'PUE',         1;
    'Exergy gained by water',         'kW',    'dX_water',    1e-3;
    'Exergy in outlet water',         'kW',    'X_water_out', 1e-3;
    'Exergy destroyed: chip',         'kW',    'Xd_chip',     1e-3;
    'Exergy destroyed: heat transfer','kW',    'Xd_HT',       1e-3;
    'Exergy destroyed: chip + cold plate','kW', 'Xd_chipHT',   1e-3;
    'Heat reused',                    'kW',    'Q_reuse',     1e-3;
    'Exergy reused (useful output)',  'kW',    'X_reuse',     1e-3;
    'Second-law efficiency',          '%',     'eta_II',      100;
    'Entropy generated: chip + cold plate', 'W/K', 'Sgen_chipHT', 1;
    };

nRows  = size(rows, 1);              % number of quantities
nCases = numel(results);             % number of cases (columns)


%% Fill a numeric matrix: one row per quantity, one column per case

values = zeros(nRows, nCases);

for j = 1:nCases                     % loop over cases

    for i = 1:nRows                  % loop over quantities

        fieldName    = rows{i, 3};
        scale        = rows{i, 4};
        values(i, j) = double(results(j).(fieldName)) * scale;

    end

end


%% Build the table

T = table(string(rows(:, 2)), 'VariableNames', {'Units'}, ...
          'RowNames', rows(:, 1));

for j = 1:nCases
    T.(char(caseNames(j))) = round(values(:, j), 3);   % add one column per case
end

end



% =====================================================================
%  LOCAL FUNCTION 2: team plot style
%  Change the numbers here once and every plot in the project updates.
% =====================================================================
function apply_plot_style(ax)

if nargin < 1
    ax = gca;                        % current axes if none given
end

ax.FontSize    = 16;                 % tick labels and default text size
ax.LineWidth   = 1.2;                % axes line width
ax.Box         = 'on';               % box around the plot
grid(ax, 'on');                      % light grid

% make every line in the axes thicker so it reads on a projector
set(findobj(ax, 'Type', 'Line'), 'LineWidth', 2.5);

% bigger title / axis labels
ax.Title.FontSize  = 18;
ax.XLabel.FontSize = 17;
ax.YLabel.FontSize = 17;

end

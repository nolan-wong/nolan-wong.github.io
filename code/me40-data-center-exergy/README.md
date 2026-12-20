# Exergy Analysis of a Liquid-Cooled Data Center

ME 40 (Thermodynamics) final project, UC Berkeley, Fall 2026
Team: Nolan Wong, Boyi Hu, Deetya Srivatsavaya

Data centers turn almost all of their electricity into heat, and most of that heat is thrown away. This MATLAB model asks two questions:

1. How does chip operating temperature change the exergy destroyed in a liquid-cooled GPU server?
2. How much useful exergy can be recovered by cooling with hot water (like IBM's Aquasar) and reusing the heat to warm a building?

Project page: https://nolan-wong.github.io/project.html?p=data-center-exergy

## Files

| File | What it does |
|---|---|
| `main_data_center_exergy.mlx` | Live Script that runs everything: baseline case, chip and ambient temperature sweeps, hot-water reuse, site comparison |
| `main_data_center_exergy.pdf` | PDF export of the Live Script |
| `dc_default_inputs.m` | Every input in one struct `p` (server size, temperatures, dead state, pump/fan fraction, reuse fraction) |
| `dc_exergy_calculation.m` | The model: control-volume energy, entropy and exergy balances for the chip and cold plate, with water properties interpolated from Table A-4 |
| `dc_check_balances.m` | 7 automated checks: energy balances, overall exergy balance, Gouy-Stodola (X_d = T0·S_gen), S_gen ≥ 0, chip temperature limit, liquid water |
| `dc_tables_and_plots.m` | Results table and the shared plot style |

## How to run

Open `main_data_center_exergy.mlx` in MATLAB with all four `.m` files in the same folder, then click **Run All**.

## Model

- Baseline: 1 server, 8 GPUs at 700 W each (5.6 kW), 95% of the heat picked up by single-phase water cold plates.
- Steady state, steady flow; kinetic and potential energy neglected; water treated as compressed liquid (h ≈ hf(T), s ≈ sf(T)).
- Chip temperature = water outlet temperature + approach temperature.
- Exergy destroyed at the chip: X_d = Q − (1 − T0/T_chip)·Q. Exergy destroyed in heat transfer: X_d = (1 − T0/T_chip)·Q − ṁ(ψ_out − ψ_in).

## Results

- All 7 checks pass for both the baseline (30 °C inlet, 50 °C chip) and the hot-water case (60 °C inlet, 80 °C chip).
- Raising chip temperature from 35 °C to 85 °C cuts exergy destroyed in the chip and cold plate from 5.27 kW to 4.49 kW (14.8% less).
- Once the outlet water reaches 45 °C (chips at about 60 °C), the heat can go to a building. At 85 °C, reusing 80% of the heat delivers 4.26 kW of heat and 0.66 kW of exergy; reusing all of it delivers 0.83 kW of exergy.
- Exergy destroyed rises linearly with ambient temperature, at about 16 to 18 W per degree depending on the inlet water temperature.

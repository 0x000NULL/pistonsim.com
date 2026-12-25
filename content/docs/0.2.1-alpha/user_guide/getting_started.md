# Getting Started with PISTON

This is a longer companion to [Quickstart](quickstart.md). Where the quickstart hands you the three-step loop in five minutes, this tutorial walks the same path more slowly: it explains *why* each step exists, picks one configuration to follow end-to-end, and shows you how to read the resulting curves and tweak them. By the end you will have a CSV from a real engine sweep on disk and enough vocabulary to keep going on your own.

## Who this tutorial is for

You are comfortable on a command line, you have PISTON 0.2.1-alpha installed or unzipped on a 64-bit Windows PC, and you would rather spend ten minutes learning what each output column means than five minutes copying commands. If you only need the commands, the quickstart is a better fit. If you have never touched a four-stroke engine cycle before, read this page top-to-bottom — it links out to the deeper physics docs at the points where they become relevant.

A note on tooling: PISTON ships two front-end binaries today, `bin\piston.exe` and `bin\piston-gui.exe`. The CLI is feature-complete enough to drive every workflow in this tutorial, and this page sticks to it — the deeper diagnostics below are CLI-shaped. The GUI covers the core loop ([quickstart.md](quickstart.md) describes it as shipped: load an example or config, run a sweep, read the curves, export); it remains unvalidated against real hardware like everything else in the alpha.

## What you'll build

By the time you reach the bottom of this page you will have:

1. A working `bin\piston.exe` on your machine.
2. A CSV of an LS3 dyno sweep from idle to redline on disk.
3. An annotated reading of that CSV — peak power, peak torque, the engine-state columns, and what each column means.
4. A second sweep on a turbocharged engine (the Nissan RB26DETT) so you can see how curve shape differs between naturally aspirated and forced-induction setups.
5. A pointer into the configuration JSON that explains how the numbers you see in the CSV trace back to the engine's geometry, head, cam, and combustion settings.

That is enough to start running your own experiments — comparing cams, sweeping compression ratios, or validating a build against a real dyno trace.

## Prerequisites

- **A copy of PISTON.** The Windows installer or the portable ZIP from the [download page](/download/): binaries in `bin\`, engine configurations and data bundled. The download page shows how to check the signature and the checksum.
- **The engine configurations that ship with the release.** This tutorial uses three of the 32 in `data\engines\`:
  - `data\engines\ls3_stock.json` — GM LS3 6.2 L V8, naturally aspirated.
  - `data\engines\nissan_rb26dett.json` — Nissan RB26DETT 2.6 L inline-6, twin-turbo.
  - `data\engines\kr20ddet.json` — Nissan KR20DDET 2.0 L inline-4, single-turbo, variable compression ratio (8:1–14:1).
- **PowerShell in the PISTON folder.** All paths in this tutorial are written relative to the PISTON folder (the unzipped folder, or `C:\Program Files\PISTON` after the installer), so `cd` there before you start. Program Files is not writable without administrator rights, so the commands write their files under your home folder (`$HOME`).

## Step 1: Verify your install

Before pointing the binary at a configuration, confirm it runs:

```
bin\piston.exe --version
bin\piston.exe --help
```

`--version` prints the version string the release was tagged with and exits. `--help` lists the top-level subcommands and the global flags they share. If either command errors out, keep the folder as it was unzipped (the programs in `bin\` need the DLLs beside them, and `data\` next to `bin\`) and see [troubleshooting.md](troubleshooting.md).

The two subcommands you will use in this tutorial are:

- `piston simulate` — sweeps RPM and prints one summary line per RPM to stdout. Good for a quick sanity check.
- `piston run` — same sweep, but writes results to a file (CSV by default). Use this when you want to keep the numbers.

Two more commands are useful once you have the basics:

- `piston wizard` builds a new engine configuration interactively. You pick an engine class, it starts from a bundled engine of that class, and it asks for bore, stroke, rod length, compression ratio, the boost target on the supercharged class, fuel octane and rev limits; pressing Enter keeps each value shown. It saves the result only if it passes the same checks as `piston validate` and simulates across its rev range, then offers to run it. (The turbocharged class does not ask for a boost target: the simulated curve does not currently respond to the wastegate setting, so the answer would be ignored.) Because the published power figures and parts list of the starting engine no longer describe your edit, they are not copied into the new file.
- `piston export -i results.json -o results.csv` converts a `run` result between JSON and CSV, taking the output format from the `-o` extension (or `-f csv|json`). JSON to CSV gives exactly the CSV `run` writes. A CSV does not record the test conditions or correction standard, so converting CSV to JSON leaves those fields `null` rather than guessing them.

## Step 2: Pick a configuration

These three engines each show off a different corner of the simulator:

| File | Engine | Why it's interesting |
|---|---|---|
| `data\engines\ls3_stock.json` | GM LS3, 6.2 L V8 NA | Big naturally aspirated pushrod V8. Smooth torque curve, well-validated archetype, no boost variables to interpret. |
| `data\engines\nissan_rb26dett.json` | Nissan RB26DETT, 2.6 L I6 twin-turbo | Forced induction. Shows what a turbo torque plateau looks like vs. an NA torque hump. |
| `data\engines\kr20ddet.json` | Nissan KR20DDET, 2.0 L I4 VC-Turbo | Variable compression ratio (8:1 at high load, 14:1 at low load). Useful once you want to see the simulator switch CR mid-sweep. |

For your **first** run, use `ls3_stock.json`. It is the simplest of the three: no turbo, no VCR, a healthy NA torque curve, and the configuration file is short enough to skim later in this tutorial. Once you have an LS3 sweep on disk and have read it, come back and run the RB26DETT for contrast. Save the KR20DDET for after you are comfortable with both.

## Step 3: Run the sweep

Run a full RPM sweep on the LS3 and write the result to a CSV:

```
bin\piston.exe run --config data\engines\ls3_stock.json --output $HOME\ls3_sweep.csv --format csv
```

Notes on the invocation:

- The `--config` path is **relative to the directory you ran the command from**. If you `cd`'d to the PISTON folder, the path above resolves; otherwise prefix it with the absolute path to the file.
- `--output` is the destination CSV. It will be created (or overwritten) at that path, here in your home folder.
- `--format csv` is explicit; CSV is also the default, but writing it out makes the command unambiguous in scripts.

If you want to scope the sweep to a specific RPM band — for example, to skip idle and only look at the meat of the curve — add `--rpm-start` and `--rpm-end`:

```
bin\piston.exe simulate --config data\engines\ls3_stock.json --rpm-start 2000 --rpm-end 6500
```

Note that `simulate` here is the streaming variant: it prints one summary line per RPM to your terminal as the sweep progresses. Use it as a "watch the engine spin up" check; use `run` when you actually want a file.

By default `simulate` reports steady-state torque at each RPM (`--mode static`). `--mode time` instead runs the same time-based inertia-dyno pull as `piston run` and prints it at the same RPM steps; the two agree closely on a slow pull, and the pull always stops at the engine's redline.

A modern desktop CPU runs the full LS3 sweep in a few seconds.

## Step 4: Read the results

Open `ls3_sweep.csv` in a spreadsheet, a text editor, or your scripting tool of choice. `run` writes the time series of an inertia-dyno pull — one row per simulation timestep (0.01 s), not one row per RPM — with the columns documented in [quickstart.md § Exporting CSV](quickstart.md#exporting-csv):

| Column | Units | What it means |
|---|---|---|
| `Time(s)` | s | Time since the start of the pull. |
| `RPM` | rev/min | Crank speed at this timestep. It rises monotonically through the pull. |
| `Omega(rad/s)`, `Alpha(rad/s²)` | rad/s, rad/s² | Crank angular velocity and acceleration. |
| `Torque(N·m)` | N·m | Brake torque at the crank. Multiply by `0.7376` to convert to lb-ft. |
| `Power(W)` | W | Brake power at the crank. Divide by `745.7` to convert to HP. |
| `CorrectedTorque(N·m)`, `CorrectedPower(W)` | N·m, W | The same after the atmospheric correction the config names in `environment.correction_standard`. That defaults to `NONE`, so by default these equal the uncorrected columns. |
| `AFR` | — | Air-fuel ratio of the cycle at this operating point (trapped air over metered fuel, by mass). |
| `MAP(kPa)` | kPa | Absolute intake manifold pressure the cycle ran at — above atmospheric when boosted. |
| `ExhaustTemp(K)` | K | Exhaust gas temperature after blowdown. |
| `FuelFlow(g/s)` | g/s | Fuel flow for the whole engine. |
| `BSFC(g/kWh)` | g/kWh | Brake-specific fuel consumption: that fuel flow over brake power. Lower is better; the shipped LS3 bottoms out near 270 g/kWh at full throttle. |

The last five columns are written by the detailed cycle that `run` uses; a row with no engine data leaves them empty rather than writing zero. Any simulation warnings follow the data as `# Warnings:` comment lines. No command writes BMEP or volumetric efficiency; BMEP is `4π × torque / displacement` if you want it, and [interpreting_results.md](interpreting_results.md) says how to read breathing from `MAP(kPa)` and torque instead.

The CSV does not record the test conditions; `--format json` writes them, with the peak power and torque, beside the same data points. For one row per RPM step with lb-ft and HP, `simulate` writes a shorter CSV with the columns `RPM`, `Torque_Nm`, `Torque_lbft` and `Power_HP`:

```
bin\piston.exe simulate --config data\engines\ls3_stock.json -o $HOME\ls3_simulate.csv
```

### What to expect for an LS3

A stock-tune LS3 produces somewhere around **400–450 HP** at peak power and **400–450 lb-ft** at peak torque, with peak torque arriving roughly 1500–2500 RPM below peak power. The exact number depends on the configuration's current state — the `combustion.efficiency`, the burn settings, and intake-runner geometry in `ls3_stock.json` all push the answer up or down by tens of horsepower. **Treat the numbers as a sanity-check range, not a target.** If your sweep shows 50 HP or 1000 HP, something is wrong; if it shows 380 or 470, you are within the expected band.

The shape of the curve is the more reliable signal. For an NA V8 you should see:

- **Torque** rising smoothly from low RPM, peaking somewhere between 4000 and 5000 RPM, and falling off as the engine starts to choke on its own breathing at high RPM.
- **Power** continuing to climb past peak torque (because power = torque × RPM), peaking 1000–2000 RPM higher, and then falling once the torque drop-off outpaces the RPM gain.
- **MAP** at atmospheric pressure (about 101 kPa at sea level) across the pull. An NA engine cannot exceed it.
- **BSFC** lowest near peak torque (best efficiency) and rising at both ends of the rev range. The shipped LS3 reads about 270 g/kWh at its best point and about 350 at 1000 RPM.

If the peaks are far outside those ranges, or your BSFC bottoms out at 150 g/kWh, double-check that you ran against the right config.

For a deeper read of how each of these numbers is computed, see [physics_models.md](physics_models.md) (combustion and Otto cycle) and [simulation_workflow.md](simulation_workflow.md) (the per-stroke flow). The cross-cutting list of assumptions baked into the baseline cycle lives in [`docs/physics/limitations.md`](../physics/limitations.md).

For a column-by-column deep-dive on the CSV — sanity-check bands per column, curve shapes, peak-metric extraction, and the most common failure modes — see [interpreting_results.md](interpreting_results.md).

## Step 5: Compare a second engine

Now do the same sweep on the RB26DETT so you have two CSVs side-by-side:

```
bin\piston.exe run --config data\engines\nissan_rb26dett.json --output $HOME\rb26_sweep.csv --format csv
```

Plot `Power(W)`, `Torque(N·m)` and `MAP(kPa)` against `RPM` for each engine in your spreadsheet. Four differences should jump out:

1. **Torque shape.** The LS3 has a clear hump that peaks before 4000 RPM. The RB26DETT keeps climbing as its turbos build boost, peaks near 5600 RPM, and falls off slowly after that.
2. **MAP above atmospheric.** The LS3 stays at about 101 kPa for the whole pull. The RB26DETT climbs from about 102 kPa at 1000 RPM to about 148 kPa at redline. That extra manifold pressure is what puts more charge in each cylinder than an NA engine can breathe.
3. **Torque per litre.** Divide peak torque by displacement (6.2 L for the LS3, 2.6 L for the RB26DETT): boost lets the smaller engine do more work per litre, even with a lower compression ratio (8.5:1 vs. 10.7:1).
4. **BSFC penalty.** The RB26DETT burns more fuel per unit of work: about 298 g/kWh at its best point against about 270 for the LS3. The lower compression ratio is the main driver.

Save both CSVs. They are useful baselines for the experiments in [simulation_workflow.md](simulation_workflow.md).

## Step 6: Inspect the configuration file

Open `data\engines\ls3_stock.json` in your editor. Each top-level section maps to a piece of the simulator:

- **`geometry`** — bore, stroke, compression ratio, rod length, firing order. These feed the crank-slider kinematics ([`docs/physics/crank_slider_kinematics.md`](../physics/crank_slider_kinematics.md)) and the Otto-cycle volume curve ([`docs/physics/otto_cycle_assumptions.md`](../physics/otto_cycle_assumptions.md)). Changing `compression_ratio` will move the whole power curve up or down.
- **`valvetrain`** — valve diameters, cam duration, lobe separation angle, intake centerline. These set the breathing window. Bigger valves and longer duration push peak power up the RPM range at the cost of low-RPM torque.
- **`combustion`** — Wiebe form factors, burn duration, chamber shape, spark timing, EGR-aware tumble/swirl ratios. This is where flame-propagation behavior is parameterized; see [physics_models.md § Combustion Modeling](physics_models.md#combustion-modeling).
- **`fuel`** — type, lower heating value, stoichiometric ratio. Changing fuel changes the energy released per unit mass of charge, which moves both power and BSFC.
- **`intake_manifold`** — runner length, runner diameter, plenum volume. Drives the resonance/Helmholtz tuning that gives the VE curve its characteristic peak.
- **`egr`** (not in the LS3 file; `gm_ls1_egr.json` carries one) — fixed/maximum EGR rate and cooler effectiveness. Reduces NOx at the cost of a small power hit and a meaningful BSFC change.
- **`operating_limits`** — idle RPM, redline RPM, max intake pressure, max coolant temp. Sweeps default to ending at `redline_rpm` when `--rpm-end` is not given; an explicit `--rpm-end` is honoured as given. Raise the redline if the engine really revs higher (and accept that the simulator will let you ask physically unreasonable questions if you do).

For a guided tour of how each section feeds the simulation pipeline, read [simulation_workflow.md](simulation_workflow.md) next. For the physics behind each model, [physics_models.md](physics_models.md) is the canonical reference.

A final note before you start editing: every model in PISTON has limits, and exceeding them silently produces wrong numbers rather than an error. Before drawing strong conclusions from a swept-parameter study, check [`docs/physics/limitations.md`](../physics/limitations.md) for the assumptions baked into the baseline cycle (ideal gas, adiabatic walls in the Otto baseline, empirical Chen–Flynn friction, no transient turbo lag, etc.).

## Common issues

- **"The term 'bin\piston.exe' is not recognized."** PowerShell is not in the PISTON folder. `cd` into it first, or pass the full path to `piston.exe`.
- **"Could not open configuration file."** The `--config` path is relative to your current shell directory, not to the binary. `cd` into the PISTON folder first, or pass an absolute path.
- **Numbers look wildly wrong (10× too high, 10× too low, or NaN).** First, check that the configuration loaded the engine you think it did (the CLI prints the engine name on startup). Second, see [`docs/physics/limitations.md`](../physics/limitations.md): some configurations push past the validated envelope, and the simulator does not always warn before extrapolating.
- **The sweep ends at the redline.** With no `--rpm-end`, every sweep defaults to `operating_limits.redline_rpm`. An explicit `--rpm-end` is honoured as given on `simulate`, `report` and `optimize`; `piston run`'s physical pull always stops at the redline regardless.

For a longer, symptom-indexed walk through these and other failure modes — JSON parse errors, `Export failed`, and `Simulation failed:` exceptions — see [troubleshooting.md](troubleshooting.md).

## Next steps

You have a sweep on disk, you have read the curves, and you know which knobs in the JSON push them around. From here, the natural reading order is:

- **[Parts Selection](parts_selection.md)** — the parts-database route to a configuration: browse the SQLite catalog, run the compatibility checker, and derive the JSON geometry section from a parts pick instead of editing it by hand.
- **[Simulation Workflow](simulation_workflow.md)** — the per-stroke walk through the simulator, plus the recommended day-to-day workflow for parameter studies.
- **[Physics Models](physics_models.md)** — what each model does (Wiebe combustion, Otto cycle, Chen–Flynn friction, SAE J1349 correction) and the assumptions it carries.
- **[Dyno Simulation](dyno_simulation.md)** — inertia and brake dyno modes in detail; relevant if you want to compare PISTON output against a real dyno trace.
- **[Known Limitations](../physics/limitations.md)** — the cross-cutting index of simulation simplifications and unsupported configurations. Read this before publishing any number from PISTON as a quantitative claim.

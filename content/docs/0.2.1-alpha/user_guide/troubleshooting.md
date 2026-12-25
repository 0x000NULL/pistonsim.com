# Troubleshooting

This page is **section 7** of the [PISTON User Guide](README.md), sitting after [`interpreting_results.md`](interpreting_results.md) at the end of the user-guide reading order. Where every other page in the guide assumes things are working, this page is the one to land on when something is *not* — the program will not run, the configuration will not load, the sweep stops early, or the numbers come out implausible.

It does not re-derive the underlying concepts. Each section names a symptom you can see in your terminal, walks the diagnosis in two or three steps, and cross-links back to the page that already owns the topic.

## Who this is for

You have already produced (or tried to produce) a sweep using the workflow in [`quickstart.md`](quickstart.md) or [`getting_started.md`](getting_started.md), and something went wrong. You have a terminal open, you can re-run the failing command, and you want a fast path from the symptom you can see to the page that explains the fix.

If you have not yet run a sweep, start at [`quickstart.md`](quickstart.md) and come back here when something breaks.

## How to use this page

The section headings below name **symptoms** — `piston: command not found`, `Could not open configuration file`, "the sweep stops early," etc. Scan the headings for the symptom that matches what you saw in the terminal, follow the diagnosis steps in order (cheapest first), then act.

Two ground rules before you start:

- **Quote real terminal output where possible.** The CLI's error strings are short and consistent — copy the exact text into a search of this page or the issue tracker rather than paraphrasing.
- **Defer to the canonical pages.** Where the underlying topic already has a page (`engine_configuration.md` for JSON fields, `interpreting_results.md` for what the CSV columns mean, `physics/limitations.md` for accuracy bands), this page sends you there rather than restating it.

---

## Launch problems

### `The term 'bin\piston.exe' is not recognized`

**Symptom.** PowerShell reports that it cannot find the program you just tried to run.

**Diagnosis.**

1. PowerShell is not in the PISTON folder. The CLI does not need to be on your `PATH`; pass the relative or absolute path explicitly, e.g. `bin\piston.exe --version` from the PISTON folder.
2. The folder was split up. The programs in `bin\` need the DLLs beside them, and `data\` next to `bin\`.

**Fix.** `cd` into the PISTON folder (the unzipped folder, or `C:\Program Files\PISTON` after the installer) and run the command again. If files were moved, unzip or install the release again and keep its layout intact.

---

## Configuration loading problems

### `Could not open configuration file`

**Symptom.** The CLI exits early reporting that it could not open the file you passed via `--config`.

**Diagnosis.** The `--config` path is **relative to your current shell directory**, not to the binary. If you `cd`'d somewhere other than the PISTON folder, a path like `data\engines\ls3_stock.json` will not resolve. The `--config` option is also required and must name an existing file, so the file is checked up-front before the simulation starts.

**Fix.** Either `cd` into the PISTON folder before running the command, or pass an absolute path to the configuration file. This is the same advice given in [`getting_started.md` § Common issues](getting_started.md#common-issues).

### JSON parse error on the configuration file

**Symptom.** The CLI prints `Error: ...` followed by a JSON parser message — `expected '"' in object`, `unexpected character ','`, etc. — and exits with code 1.

**Diagnosis.** The configuration file is not valid JSON. The most common causes are:

- A trailing comma after the last element of an object or array.
- A missing or stray quotation mark around a string value or field name.
- A comment in the file (JSON does not support `//` or `/* */`).

**Fix.** Run the file through a JSON linter (`Get-Content your.json -Raw | ConvertFrom-Json` in PowerShell, or your editor's JSON-mode validation) to find the exact line. Then fix the syntax. The shape of every section is documented in [`engine_configuration.md`](engine_configuration.md); compare against a shipped config in `data\engines\` when in doubt.

### Missing required fields in the configuration

**Symptom.** The CLI loads the file but errors out partway through with a message about a missing field — geometry, valvetrain, fuel, etc.

**Diagnosis.** The shipped configs in `data\engines\` are the source of truth for the required JSON shape. A custom configuration that omits a required section or field will fail at load time.

**Fix.** Diff your file against the closest shipped config and add the missing section. Every top-level JSON section is documented in [`engine_configuration.md`](engine_configuration.md).

### Wrong engine loaded (the file printed is not the file you meant)

**Symptom.** The CLI printed a different engine name than you expected on startup. The `run` command logs `Engine: <name>`; the `simulate` command logs the same string in its success line.

**Diagnosis.** The `--config` path resolved to a different file than you intended — typically because of a relative-path collision (you ran from the wrong directory) or because two engine configs in different directories share a partial name and shell completion picked the wrong one.

**Fix.** Read the engine name the CLI printed on startup and confirm it matches the file you passed. If it does not, check your shell's working directory and the resolved path of `--config`.

---

## Sweep / simulation problems

### Sweep ends at the redline (or lower than requested)

**Symptom.** The highest `rpm` in the output is the engine's redline rather than the value you expected, or (`piston run` only) lower than the `--rpm-end` you passed.

**Diagnosis.** With no `--rpm-end`, every sweep defaults to `operating_limits.redline_rpm` from the configuration — the default used to be a fixed 7000, so an old script relying on that will now sweep a different band. An explicit `--rpm-end` is honoured as given on `simulate`, `report` and `optimize`; `piston run`'s physical pull always stops at the redline, so its CSV can end below an `--rpm-end` passed above it. See [`getting_started.md` § Common issues](getting_started.md#common-issues) and [`interpreting_results.md` § `rpm`](interpreting_results.md#times-and-rpm).

**Fix.** Pass `--rpm-end` explicitly for a different band, or raise `operating_limits.redline_rpm` in the JSON — and accept that the simulator will let you ask physically unreasonable questions if you push the redline past what the engine can actually survive (see [`engine_configuration.md`](engine_configuration.md) for the field).

### `Simulation failed: <message>` or `Error: <message>`

**Symptom.** The CLI exits with a red `Simulation failed: ...` line (from `simulate`) or `Error: ...` (from `run`). Both carry the underlying error message.

**Diagnosis.** Some part of the simulator failed during the sweep. The trailing text after the colon is the underlying message — that is the diagnostic signal.

**Fix.** Copy the exact `Simulation failed:` or `Error:` line, including the trailing message, into a bug report (see [§ When to file an issue](#when-to-file-an-issue) below). Before filing, also try narrowing the sweep band with `--rpm-start` and `--rpm-end` — a failure at one specific RPM is much easier to diagnose than "it broke."

### No progress / sweep appears to hang

**Symptom.** The CLI prints the configuration banner and then nothing happens for minutes.

**Diagnosis.** The sweep is stuck inside a sub-model on a particular RPM step. The `simulate` subcommand prints one line per RPM as it goes, so use it to localize a hang.

**Fix.**

1. Ctrl-C and re-run `simulate` (not `run`) on a smaller `--rpm-start..--rpm-end` band to find the RPM where it stops printing. That RPM goes in the bug report.

### Seeing more diagnostic output

**Symptom.** You want to see what the simulator set up — which VE strategy, whether the ECU / turbocharger / supercharger initialized, and with what parameters — and a normal run prints none of it.

**Diagnosis.** Setup diagnostics go through the structured logger at **debug** level, which is below the default. Only warnings (for example a physics-init failure that silently degrades the model) print by default, to stderr.

**Fix.** Set the `PISTON_LOG_LEVEL` environment variable to `debug` for one run (`debug`, `info`, `warn` and `error` are accepted; the default is `info`). The level is read once, when the first message is logged, so set it before launching:

```powershell
$env:PISTON_LOG_LEVEL = "debug"; bin\piston.exe simulate -c data\engines\ls3_stock.json
```

---

## Implausible results

The general rule is: when the run *completes* but the numbers look wrong, the failure mode catalogue lives in [`interpreting_results.md` § Sanity checks](interpreting_results.md#sanity-checks-when-results-are-wrong) — it has per-column bands, the curve shapes to expect, and the three top offenders walked through in detail. This page does not restate any of that.

The two top offenders cribbed from [`getting_started.md` § Common issues](getting_started.md#common-issues), in order:

1. **Wrong configuration loaded.** See [§ Wrong engine loaded](#wrong-engine-loaded-the-file-printed-is-not-the-file-you-meant).
2. **Configuration pushed past the validated envelope.** Some configurations sit outside what the simulator was validated against; the simulator does not always warn before extrapolating. See [`docs/physics/limitations.md`](../physics/limitations.md) for the cross-cutting list of what is and is not in scope.

A reminder on accuracy bands: measured peak-power error is published per engine in [`docs/validation/accuracy.generated.md`](../validation/accuracy.generated.md) for the reference fleet. Per [`docs/physics/limitations.md` § Accuracy expectations](../physics/limitations.md#accuracy-expectations), an engine outside that fleet is **unvalidated — estimate only**. Do not read tighter accuracy claims into the numbers on those engines; this page deliberately does not restate the per-column bands so that [`interpreting_results.md`](interpreting_results.md) and [`limitations.md`](../physics/limitations.md) remain the single sources of truth.

---

## CSV output problems

### `Export failed`

**Symptom.** The CLI prints `Export failed` and exits with code 1, even though the simulation itself completed.

**Diagnosis.** `DynoResults::exportToCSV` (or `exportToJSON`) returned false. The most common causes are:

- The destination directory does not exist. The CLI creates the file but not its parent directory.
- The destination is not writable (permissions, file open in another program). `C:\Program Files` is not writable without administrator rights: write under your home folder (`$HOME`).
- The `--output` path resolved somewhere other than where you expected — check the path the CLI echoes in the `Exporting results to:` line just above.

**Fix.** Confirm the parent directory of `--output` exists, confirm you can write to it, and re-run. `--format csv` is the safe explicit form; CSV is also the default, but writing it out makes the command unambiguous in scripts.

### Wrong columns / unexpected column names

**Symptom.** The CSV looks different from what [`quickstart.md` § Exporting CSV](quickstart.md#exporting-csv) and [`interpreting_results.md`](interpreting_results.md) describe.

**Diagnosis.** The CSV column contract is documented in [`quickstart.md` § Exporting CSV](quickstart.md#exporting-csv). If your copy emits something different, you are likely on a different release than these docs describe (0.2.1-alpha).

**Fix.** Read the column list in [`quickstart.md`](quickstart.md#exporting-csv) and [`interpreting_results.md`](interpreting_results.md). For column-by-column meaning and units, [`interpreting_results.md`](interpreting_results.md) is the canonical reference.

---

## Parts database problems

### `Parts database not found at ...` from a `parts` subcommand

**Symptom.** You ran `piston parts list` (or `search`/`show`/`compatible`) and the CLI printed `Parts database not found at <path>` and exited with an error.

**Diagnosis.** The subcommands resolve `piston.db` the same way the GUI does: a database beside `bin\` first, then `data\database\` (the working directory's, then relative to the executable), taking the first whose schema is current. The package ships it pre-seeded, so this error usually means the `data\` tree was separated from `bin\`. The same message names an empty file or a database with an older schema version when that is what was found.

**Fix.** Keep the unzipped layout intact (`bin\` and `data\` siblings), or unzip the release again.

### `no such table: <name>` from `sqlite3`

**Symptom.** `sqlite3 data\database\piston.db "SELECT ... FROM engine_blocks;"` reports `no such table`.

**Diagnosis.** The schema step of the database initializer did not run, or it ran against a different file. Per [`parts_selection.md` § Building the database](parts_selection.md#building-the-database), the canonical on-disk location is `data/database/piston.db`.

**Fix.** Re-run the initializer:

```
cd data\database
.\init_database.bat piston.db
```

Read the script's output for any errors. The script runs `schema.sql` first, then the seed `*_data.sql` files; a failure in `schema.sql` is the usual cause of `no such table`.

### Missing `piston.db`

**Symptom.** The parts browser is empty, or the file `data/database/piston.db` does not exist.

**Diagnosis.** Two cases:

The package ships a seeded `data\database\piston.db`, and the GUI finds it relative to the executable, so this should not happen: check the file survived extraction.

**Fix.** Unzip or install the release again. To rebuild the database from the SQL files that ship beside it, run `init_database.bat` in `data\database\` (see [`parts_selection.md` § Building the database](parts_selection.md#building-the-database)).

### Wrong working directory for the database

**Symptom.** The CLI or a script that opens `data/database/piston.db` cannot find it, even though the file exists.

**Diagnosis.** On the CLI side the path is relative to the *current working directory*, so launching from elsewhere breaks it. (The GUI is different: it probes the executable's directory and its parent for `data/` as well as the CWD, so a packaged install works from any launch location.)

**Fix.** Run the CLI from the PISTON folder, or pass an absolute path.

---

## Performance problems

### Iterating on a configuration is slow

**Symptom.** You are tweaking a JSON field, re-running, and waiting longer than you want between iterations.

**Diagnosis.** The default `run` sweep covers idle to redline. While you are pinning down a single behavior (peak torque RPM, VE peak, BSFC minimum), you do not need the full sweep.

**Fix.** Use `simulate` with `--rpm-start` and `--rpm-end` set to a narrow band around the RPM you care about. The streaming output lets you watch each row come in. Switch back to `run` once the behavior is locked.

---

## When to file an issue

When the diagnosis steps above do not resolve the problem and you are about to file an issue against the project, attach the following so a maintainer can reproduce:

- **PISTON version.** Output of `bin\piston.exe version --verbose`.
- **Engine config name printed on startup.** The `Engine: <name>` line from `run`, or the `<name> - <N>cyl <displacement>L` line from `simulate`. This confirms which file the CLI loaded.
- **Exact `--config` and `--output` arguments.** Including the full path you passed.
- **Exact terminal output** of the failing command, including any `Simulation failed:` / `Error:` / `Export failed` line and the trailing `e.what()` text.
- **Windows version and shell.** For example Windows 11 and PowerShell, or cmd.

File the issue at [github.com/pistonsim/piston/issues](https://github.com/pistonsim/piston/issues), or email support@pistonsim.com. Pasting the items above into the issue body up front saves a back-and-forth round trip.

---

## Next steps

- **[Interpreting Results](interpreting_results.md)** — section 5; for "the run completed but the numbers look weird," this is the page with the per-column sanity-check bands and the three failure-mode walkthroughs.
- **[Engine Configuration](engine_configuration.md)** — section 2; for "I want to change a value and not break the file," every JSON field's role and unit conventions live here.
- **[Known Limitations](../physics/limitations.md)** — the cross-cutting index of what the simulator does and does not model. Read this when a result feels off but you are not sure whether it is a bug or a documented simplification.

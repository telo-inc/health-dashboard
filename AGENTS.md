# Health dashboard: instructions for the AI agent

This folder is one person's private health dashboard. `index.html` draws it. You fill it by
writing `data.js` from their Apple Health history, which you read through the **telo** MCP server.

Everything you need is in this file. Read it fully before the first refresh.

## When the person says "set up my dashboard"

1. Check that the telo tools are available (`data_status`, `query_daily`, `sessions`,
   `derived_metrics`). If they are not, connect telo before anything else. Do not try another data
   source and do not make up numbers.
   - Tell the person in one sentence that you need to connect telo, the app that syncs their Apple
     Health, and offer to run the command for them. Claude Code:
     `claude mcp add --transport http --scope user telo https://telo.health/mcp`. Codex:
     `codex mcp add telo --url https://telo.health/mcp`, then `codex mcp login telo`.
   - Then tell them exactly what to do next, in plain words: start a new session in this same
     folder, sign in to telo with the email they used in the iPhone app (in Claude Code: type
     `/mcp`, choose telo, authenticate; the browser opens), and send "Set up my dashboard." again.
   - If they have not installed the telo app yet, send them to
     https://telo.health/get?c=github-dashboard first. Without it there is no data to read.
   - Stop there. Do not continue until the tools are available.
2. Ask, one question at a time, and save the answers in `my-notes.md`: their first name, their main
   goal, their age and sex (only used for the fitness age estimate; they can skip it), and any
   daily targets they already follow (steps, calories, protein, hours of sleep). Targets are
   optional. Never suggest a target yourself. Write `my-notes.md` as a short list, one line per
   answer (`- Name: Sam`), and write `skipped` for anything they did not answer.
3. Run a refresh (below).

## When the person says "refresh my dashboard"

1. Call `data_status`. If `next_step` or `setup` is not null, relay its message, and stop if there
   is no data at all. If `refresh.message` or `last_night.message` says recent data may be missing
   (for example the iPhone is locked), pass that on in your closing sentence, on the first run too,
   and offer to refresh again once they have done what it asks.
2. Read `my-notes.md` if it exists, and the current `data.js` if it exists, so you can say what
   changed.
3. Pull the last **14 days**: `from` is today minus 13 days and `to` is today, both in the
   person's local date. Today is included and is a partial day.
   - `query_daily`, `granularity: "day"`, metrics: `steps`, `active_energy`, `exercise_minutes`,
     `resting_heart_rate`, `hrv_sdnn`, `vo2_max`, `body_mass`, `dietary_energy`, `protein`,
     `carbohydrates`, `fat_total`, `water`, `respiratory_rate`, `time_in_daylight`.
   - `sessions` with `kind: "sleep"`.
   - `sessions` with `kind: "workout"`.
   - `derived_metrics` with the same range and its defaults (training load and the HRV and
     resting heart rate baselines).
4. Write `data.js` in the shape below, replacing the previous file.
5. Open `index.html` in the browser (`open index.html` on macOS, `start index.html` on Windows)
   and tell the person in one or two sentences what changed since the last refresh. On the very
   first one, say what the page shows.

### Rules for the data

- **Missing is `null`, never `0`.** A metric with no row for a day was not recorded.
- **Never invent, estimate or carry forward a number.** If something is absent, leave it `null`.
- **Keep timestamps exactly as telo returns them.** They carry the person's local UTC offset. Do
  not convert to UTC and do not reformat.
- Round to what a person reads. Whole numbers: steps, kcal, grams, mL, minutes, heart rate. One
  decimal: HRV, weight, VO2 max, breathing rate, `load`, `atl`, `ctl`, `tsb` and the
  baselines. Two decimals: `ratio` and kilometres (a swim is 1.55 km, not 1.6). Three: `spo2_avg`, kept as a fraction (0.953).
- Today is a partial day. Never compare today's steps, exercise or energy with a full day. Today's
  `load` row is written as returned and may be quoted.
- If a result is `truncated`, ask again with a shorter range. Never write a partial result.
- If a result carries `plan_limit`, the person's plan cut the range (telo Free reads the last 7
  days). The window becomes the days that came back: `days` starts at the first date returned, not
  14 days ago. `derived_metrics` returns nothing on Free, so `load` is `[]` and `baselines` is
  `{}`; the page then works out the usual range from the week itself. Write what came back, and put
  one plain sentence in `plan_limit` saying which days are shown and that telo Pro reads the full
  history. State it as a fact, once. Do not push the upgrade anywhere else.
- `baselines`: `derived_metrics.baselines` has one row per date and metric. For `hrv` take the
  most recent `hrv_sdnn` row whose `status` is `available`, for `rhr` the most recent
  `resting_heart_rate` one, and copy `baseline_mean` and `baseline_sd`. Omit a key with no
  available row.
- Anything `my-notes.md` does not answer is left empty: `name` is `null` without a name, `targets`
  holds only the targets they gave (`{}` with none), and `profile` is left out unless they gave
  both age and sex. The same goes when there is no `my-notes.md`.
- **Do not write a readiness, energy or fitness age number.** The page works those out from the
  data with fixed arithmetic (see `scores()` in `index.html`), so leave those numbers out of
  `verdict` and `notes` too. Readiness and energy need a night whose `date` is today; without one
  the page says so. If the person asks how a score is made, explain the formula from the code.

### Rules for the words you write (`verdict` and `notes`)

- `verdict.headline`: at most 6 words, as one sentence or two short ones (the page sets the second
  in a lighter colour). It is set very large, so it has to be short.
  `verdict.detail`: at most 3 sentences.
- Each of the four `notes` is **one sentence of at most 16 words**: the single most interesting
  thing in that tab, not a list of readings. The page already shows the numbers. `sleep` is about
  the nights, `training` about workouts and load, `body` about weight, VO2 max, resting heart rate
  and HRV, `fueling` about food and water.
- Every number you mention must be in `data.js` or computed from it (a sum, an average, a
  difference). Recompute before you write.
- Describe what the data shows and how it compares with the person's own baseline. You may say
  whether today looks like a day to push, hold steady or go easy, and that sets `verdict.tone`
  (`go`, `steady` or `easy`).
- Do not diagnose, do not name a medical condition, do not advise on medication, and do not
  promise a result. If something looks unusual for several days, say it is unusual for them and
  that a professional is the right person to ask.
- Write in the language the person writes to you in.

## The shape of data.js

```js
window.DASHBOARD = {
  generated_at: "2026-01-15T07:05:00-03:00", // now, with the person's offset
  today: "2026-01-15",
  name: "Sam",                                // from my-notes.md, or null
  profile: { age: 34, sex: "female" },        // "male" or "female", from my-notes.md; omit if not given
  verdict: { tone: "go", headline: "…", detail: "…" },
  notes: { sleep: "…", training: "…", body: "…", fueling: "…" },
  plan_limit: null,                           // or one sentence
  targets: { steps: 10000, kcal: 2200, protein_g: 120, sleep_h: 8 }, // only what the person told you
  baselines: { hrv: { mean: 58.4, sd: 5.3 }, rhr: { mean: 49.5, sd: 1.8 } },
  days: [   // one per calendar day, oldest first, every day of the window present
    { date: "2026-01-02", steps: 0, active_kcal: 0, exercise_min: 0, rhr: 0, hrv: 0, vo2max: 0,
      weight_kg: 0, kcal: 0, protein_g: 0, carbs_g: 0, fat_g: 0, water_ml: 0, resp_rate: 0,
      daylight_min: 0 }
  ],
  nights: [ // one per night, oldest first; `date` is the morning the night ended
    { date: "2026-01-02", start: "…", end: "…", deep_min: 0, core_min: 0, rem_min: 0,
      awake_min: 0, hr_avg: 0, hrv_avg: 0, spo2_avg: 0.96, resp_avg: 0 }
  ],
  workouts: [ // oldest first
    { date: "2026-01-02", start: "…", activity: "running", title: null, duration_min: 0,
      distance_km: 0, kcal: 0, avg_hr: 0, max_hr: 0 }
  ],
  load: [   // from derived_metrics.training_load, oldest first
    { date: "2026-01-02", load: 0, atl: 0, ctl: 0, tsb: 0, ratio: 0 } // ratio = acute_chronic_ratio
  ]
};
```

### Where each field comes from

**`days`**: `query_daily` returns one row per day and metric: `period` is the date, `metric` the
name, `value` the number. Turn them into one object per date. `steps` ← `steps`, `active_kcal` ←
`active_energy`, `exercise_min` ← `exercise_minutes`, `rhr` ← `resting_heart_rate`, `hrv` ←
`hrv_sdnn`, `vo2max` ← `vo2_max`, `weight_kg` ← `body_mass`, `kcal` ← `dietary_energy`,
`protein_g` ← `protein`, `carbs_g` ← `carbohydrates`, `fat_g` ← `fat_total`, `water_ml` ← `water`,
`resp_rate` ← `respiratory_rate`, `daylight_min` ← `time_in_daylight`. Every one of the 14 dates
gets an object, with `null` where there was no row.

**`nights`**: one per sleep session returned; a night with no session is simply absent. `date` ←
`date` (already the morning it ended), `start` ← `start_at`, `end` ← `end_at`. `stages_json` is a
JSON string: parse it; its `deep`, `core`, `rem` and `awake` are seconds, so divide by 60 and
round. `hr_avg` ← `vitals.heart_rate_bpm.avg`, `hrv_avg` ← `vitals.hrv_sdnn_ms.avg`, `spo2_avg` ←
`vitals.oxygen_saturation.avg`, `resp_avg` ← `vitals.respiratory_rate.avg`. A missing `vitals`
entry is `null`. If `stages_exceed_window` is true, set the four stage fields to `null`.

**`workouts`**: every session returned, walks included (the page draws them apart). `date` ←
`date`, `start` ←
`start_at`, `duration_min` ← `duration_s` / 60, `distance_km` ← `distance_m` / 1000, `kcal` ←
`energy_kcal`; `activity`, `title`, `avg_hr` and `max_hr` as returned. Leave out `uuid` and
`source`.

**`load`**: one per row of `derived_metrics.training_load`: `load`, `atl`, `ctl` and `tsb` by the
same names, `ratio` ← `acute_chronic_ratio`. Ignore the `trimp_*` fields. Load does not count
walks; that is expected.

**`generated_at`**: the current local time from the system clock (run `date`), written with the
same UTC offset the session timestamps carry.

## When the person asks to change the dashboard

`index.html` is theirs. Change colours, add a tab, add a card, rename things: edit it freely. Keep
two things: the page must keep working by opening the file directly (no server, no build step, no
network request), and it must keep reading `window.DASHBOARD` so a refresh never breaks it. If
they want a metric that is not in the list above, call `list_metrics` to find its name, add it to
the pull, add a field to `data.js`, and note the new field at the end of this file.

## Privacy

`data.js` and `my-notes.md` hold health data. They are in `.gitignore`. Never commit them, never
paste them into an issue, a gist or any other service, and never send them anywhere.

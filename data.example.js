// Sample numbers, generated from today's date so the page never looks stale.
// Your own data goes in data.js, which your AI writes. Nothing here is a real person.
window.DASHBOARD_EXAMPLE = (() => {
	let seed = 20260101;
	const rnd = () => (seed = (seed * 1664525 + 1013904223) % 4294967296) / 4294967296;
	const around = (mid, spread) => mid + (rnd() - 0.5) * 2 * spread;
	const pad = n => String(n).padStart(2, "0");
	const iso = d => `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;
	const N = 14, now = new Date(), day = i => { const d = new Date(now.getFullYear(), now.getMonth(), now.getDate() - (N - 1 - i)); return d; };
	const plan = ["running", null, "strength", "cycling", null, "running", "swimming"];
	const days = [], nights = [], workouts = [], load = [];
	let weight = 64.2, atl = 46, ctl = 44;
	for (let i = 0; i < N; i++) {
		const d = day(i), date = iso(d), act = plan[d.getDay()], hard = act === "running" || act === "cycling", last = i === N - 1;
		weight += around(-0.02, 0.18);
		const logged = rnd() > 0.15 && !last;
		days.push({
			date, steps: Math.round(last ? around(4200, 600) : around(hard ? 12500 : 8200, 2200)), active_kcal: Math.round(last ? around(150, 20) : around(hard ? 720 : 430, 90)),
			exercise_min: Math.round(around(act ? 58 : 14, 10)), rhr: Math.round(around(hard ? 53 : 51, 1.6)), hrv: +around(hard ? 58 : 66, 6).toFixed(1),
			vo2max: +around(38.4, 0.25).toFixed(1), weight_kg: rnd() > 0.3 ? +weight.toFixed(1) : null,
			kcal: logged ? Math.round(around(hard ? 2350 : 2050, 180)) : null, protein_g: logged ? Math.round(around(118, 14)) : null,
			carbs_g: logged ? Math.round(around(hard ? 270 : 215, 25)) : null, fat_g: logged ? Math.round(around(72, 10)) : null,
			water_ml: logged ? Math.round(around(2100, 350) / 50) * 50 : null, resp_rate: +around(14.6, 0.5).toFixed(1), daylight_min: Math.round(around(70, 40))
		});
		const bed = around(22.9, 0.45), total = around(455, 35), startD = new Date(d.getFullYear(), d.getMonth(), d.getDate() - 1, Math.floor(bed), Math.round((bed % 1) * 60));
		const endD = new Date(startD.getTime() + (total + 12) * 60000), t = x => `${iso(x)}T${pad(x.getHours())}:${pad(x.getMinutes())}:00`;
		const deep = Math.round(around(62, 14)), rem = Math.round(around(104, 18)), awake = Math.round(around(12, 6));
		nights.push({ date, start: t(startD), end: t(endD), deep_min: deep, core_min: Math.round(total - deep - rem), rem_min: rem, awake_min: awake, hr_avg: Math.round(around(52, 2)), hrv_avg: Math.round(around(64, 7)), spo2_avg: +around(0.965, 0.008).toFixed(3), resp_avg: +around(14.4, 0.5).toFixed(1) });
		let mins = 0;
		if (act && !last) {
			mins = Math.round(around(act === "cycling" ? 78 : act === "strength" ? 44 : 50, 8));
			const km = act === "running" ? mins / 5.6 : act === "cycling" ? mins * 0.42 : act === "swimming" ? mins * 0.03 : null;
			workouts.push({ date, start: `${date}T07:${pad(Math.round(around(20, 15)))}:00`, activity: act, title: null, duration_min: mins, distance_km: km ? +km.toFixed(1) : null, kcal: Math.round(mins * (hard ? 10.5 : 6.5)), avg_hr: Math.round(around(hard ? 148 : 118, 6)), max_hr: Math.round(around(hard ? 171 : 142, 5)) });
		}
		atl += (mins - atl) / 7; ctl += (mins - ctl) / 42;
		load.push({ date, load: mins, atl: +atl.toFixed(1), ctl: +ctl.toFixed(1), tsb: +(ctl - atl).toFixed(1), ratio: +(atl / ctl).toFixed(2) });
	}
	days[N - 1].hrv = 64.8; days[N - 1].rhr = 51;
	const n = nights[N - 1], h = Math.floor((n.deep_min + n.core_min + n.rem_min) / 60), m = (n.deep_min + n.core_min + n.rem_min) % 60;
	return {
		generated_at: `${iso(now)}T07:05:00`, today: iso(now), name: null, profile: { age: 34, sex: "female" },
		verdict: { tone: "go", headline: "Good day for the hard session.", detail: `HRV is ${days[N - 1].hrv} ms against a 62 baseline and you slept ${h}h ${pad(m)}m. Your last week of training is in line with the last six, so the planned session fits.` },
		notes: {
			sleep: "Bedtime moved by less than an hour across the two weeks, and deep sleep held near an hour a night.",
			training: "Five sessions a week, mostly running and cycling. The 7-day load is tracking the 42-day one, with no sudden jump.",
			body: "Weight is steady and VO2 max is flat. Resting heart rate rises a couple of beats the morning after the harder days.",
			fueling: "Most days are logged. Protein averages close to 1.8 g per kg, and energy goes up on the long days."
		},
		plan_limit: null, targets: { steps: 10000, kcal: 2200, protein_g: 120 },
		baselines: { hrv: { mean: 62, sd: 6 }, rhr: { mean: 52, sd: 1.5 } },
		days, nights, workouts, load
	};
})();

# Project context

Business facts and decisions for the FIT availability site. PLAN.md is the original build plan;
this file records what we've learned and decided since. Keep it current (see CLAUDE.md).

## Business

- **Name:** Fitness Institute of Texas (FIT), UT Austin. Website: https://sites.edb.utexas.edu/fit/
- **This site:** https://fitopenings.com (old address https://rw9296.github.io/Fitschedule/ redirects)
- **Texting number:** 512-703-0780 (`+15127030780`). Used everywhere on this site. Staff confirm by
  text and book by hand in Full Slate.
- **Calling number:** 512-471-0081. This is the number on the FIT website. Not shown on this site.
- **Sign-off on the site:** "Hook 'em! — Rachel"
- **Timezone:** America/Chicago
- **Full Slate:** staff schedule at https://app.fullslate.com/schedule (logged in on the owner's Mac).
  No public Full Slate booking link was found on the FIT website (checked 2026-11-08), and the sync
  doesn't use one: it reads this staff schedule only.

## Services

**Same thing, different names:** DXA = Body Comp FIT. VO₂ / VO₂ max = Aerobic FIT. Calorie FIT = RMR.
Bone Density FIT is a separate service (it also uses the DXA scanner).

Names as shown on the site. Confirm Full Slate's exact spelling during the discovery run.

| Service | Length | Prep shown to clients |
| --- | --- | --- |
| Body Comp + Aerobic FIT | 2 hours | Combination, not a Full Slate service (see Booking rules). No eating or caffeine 4 hours before. No vigorous exercise the day before. |
| Body Comp + Aerobic FIT with Lactate | 2½ hours | Combination, not a Full Slate service. DXA first. No vigorous exercise 24 hours before; no food or caffeine 4 hours before; exercise clothes. |
| Body Comp + Lactate FIT | 90 min | Combination, not a Full Slate service. DXA first. Same prep as Lactate FIT. |
| Aerobic FIT | 90 min | VO₂ max test. No eating or caffeine 4 hours before. No vigorous exercise the day before. |
| Body Comp FIT | 60 min | DXA scan. No eating or exercise 3 hours before. |
| Body Comp FIT (2 people) | 90 min | Two people scanned back to back in one appointment, one staff member. In Full Slate it is booked as a normal "Body Comp FIT" (or "Longhorn Body Comp FIT") that runs 90 minutes. Same prep as Body Comp FIT. |
| Bone Density FIT | 30 min | Can be added to a Total Body DXA for 5 extra minutes. No set slots; clients text any 30-minute time. |
| Muscle FIT | 2½ hours | No vigorous exercise the day before. |
| Aerobic FIT with Lactate | 2 hours | No vigorous exercise for 24 hours before. No food or caffeine 4 hours before. Wear or bring exercise clothes. |
| Lactate FIT | 60 min | No vigorous exercise for 24 hours before. No food or caffeine 4 hours before. Wear or bring exercise clothes. |
| RMR + Body Comp FIT | 2 hours | Combination, not a Full Slate service. Starts 7:30–9 AM. Same prep as RMR. |
| RMR | 90 min | Starts 7:30–9 AM. Fast overnight (water is fine). No vigorous exercise for 12 hours before; light activity that morning. |

Lactate FIT (its name in Full Slate too) is the "lactate threshold only" test ($85) on
https://sites.edb.utexas.edu/fit/aerobic-fit-with-lactate/. That page also offers VO₂ max plus
lactate ("Aerobic FIT with Lactate", 2 hours, $150), which is booked as its own service.

**Every service name in Full Slate starts with 🤘** (Hook 'em). In page text it reads as the word
**"Longhorn"**. When matching, ignore it and any spacing after it: "🤘 Body Comp FIT" /
"Longhorn Body Comp FIT" in Full Slate is "Body Comp FIT" on the site.

### Full Slate names and equipment

Confirmed from the 2026-11-11 discovery run and the owner. One booking can list several services,
comma-separated (e.g. "Longhorn Body Comp FIT, Longhorn Bone Density FIT").

| Full Slate name | Site name | Uses |
| --- | --- | --- |
| Longhorn Body Comp FIT | Body Comp FIT | DXA |
| Longhorn Bone Density FIT | Bone Density FIT | DXA |
| Longhorn Aerobic FIT | Aerobic FIT | Metabolic cart |
| Longhorn Aerobic FIT with Lactate | Aerobic FIT with Lactate | Metabolic cart |
| Longhorn Lactate FIT | Lactate FIT | Metabolic cart |
| Longhorn Calorie FIT | RMR | Metabolic cart |
| Longhorn Muscle FIT | Muscle FIT | Neither |
| Student Body Comp FIT | (not offered on the site) | DXA |
| GetFIT Pre DXA | (not offered on the site) | DXA |
| GetFIT Post DXA | (not offered on the site) | DXA |
| GF Aerobic | (not offered on the site) | Neither |
| Longhorn Health Coach Check In | (not offered on the site) | Neither (virtual, on Zoom) |

Every booking blocks its staff member, whatever the service. Any other service name not in this
table: the sync treats it as using **both** machines (the safe choice: it hides times rather than
offering a wrong one) and lists the name in its log so it can be added here.

RMR is called "Calorie FIT (RMR)" on the FIT website (details from
https://sites.edb.utexas.edu/fit/calorie-fit/). It uses a Parvo Medics TrueOne 2400 metabolic
cart (see Equipment).

## Booking rules

The sync applies these when working out openings from the staff schedule.

- **Combined bookings are 30 minutes shorter than the sum.** When a client books more than one
  assessment together, the total appointment is shortened by 30 minutes. Examples:
  Body Comp FIT (60) + Aerobic FIT (90) = 2 hours; Aerobic FIT (90) + Lactate FIT (60) = 2 hours,
  which is the "Aerobic FIT with Lactate" service.
- **Body Comp (DXA) always comes first** when combined with Aerobic FIT or Aerobic FIT with Lactate.
- **Body Comp + Aerobic FIT** (once labeled "DXA + VO₂") is not a Full Slate service. In Full Slate
  it's Body Comp FIT then Aerobic FIT.
- **Body Comp + Aerobic FIT with Lactate** (2½ hours: 60 + 120 − 30) and **Body Comp + Lactate FIT**
  (90 min: 60 + 60 − 30) are combinations too, DXA first.
- **Staffing for Body Comp + an aerobic test** (Aerobic FIT, Aerobic FIT with Lactate, Lactate FIT):
  - Preferred: one person does both parts, start to finish.
  - Allowed fallback: Rachel Watson does the DXA, then Xavier Cantu or Sammy Reyes does the aerobic
    part. Rachel uses this when Xavier and Sammy are busy at the start time.
  - So an opening exists if one qualified person is free for the whole block, OR Rachel is free for
    the DXA part and Xavier or Sammy is free for the aerobic part (plus the metabolic cart).
  - The DXA part takes 30–45 minutes, then the handoff. To be safe, the split option needs Rachel
    free for the first 45 minutes and Xavier or Sammy free from 30 minutes in until the end.
- **RMR + Body Comp FIT** is a 2-hour combination (90 + 60 − 30), not a Full Slate service. Rachel
  Watson does all of it. RMR first, then DXA.
- **RMR is Rachel Watson only.** No one else performs RMR, so RMR and RMR + Body Comp FIT openings
  require Rachel to be free for the whole appointment.

- **Closed dates:** no times on 2026-12-25 (Christmas Day) or 2027-01-01 (New Year's Day). Set in `CLOSED_DATES` in
  `scripts/compute-openings.js`.
- **Weekdays only:** Monday–Friday. No Saturday or Sunday times, even if Full Slate shows hours.
- **Working hours:** only a staff member's unshaded hours in Full Slate are offered. A booking
  outside those hours (e.g. a 7:30 AM before an 8:00 start) doesn't make that time open.
- **Personal events** (Lunch, Eat, meetings: entries with no service) mean that person is busy.

- **RMR start times:** 7:30 AM to 9:00 AM only. A 9:30 AM start is sometimes possible, depending
  on the client's wake-up time. The site doesn't list it; clients can text to ask.

## Equipment

- **Metabolic cart: only one.** RMR, Aerobic FIT (also the Aerobic part of
  Body Comp + Aerobic FIT), Lactate FIT and Aerobic FIT with Lactate all use it, so no two of them can overlap. One opening for each means the cart
  is free for that service's whole length, not just that a qualified staff member is free.
- **DXA scanner: only one.** Used by Body Comp FIT, Bone Density FIT and every combination with
  Body Comp. Up to two DXA appointments may run at once, including starting at the same time:
  the scan is 8–12 minutes, so one client talks with staff for 7–10 minutes while the other is
  scanned (and clients often arrive 5–10 minutes early or late anyway). Never three at once: if
  two of Rachel, Xavier, Sammy and Brittney already have a DXA appointment overlapping a time, the third
  can't be offered one then.
- **Only Rachel, Xavier, Sammy and Brittney (DXA only) use either machine.** Other staff never block the equipment.

## Staff

**Only Rachel Watson, Xavier Cantu, Sammy Reyes and Brittney Fernandez are booked through this
site.** Openings are worked out for these four only. The other six don't use the metabolic cart or the DXA scanner,
so the sync ignores their appointments entirely.

Names exactly as they appear in Full Slate's Staff list, with their calendar color (from a
screenshot of the schedule sidebar, 2026-11-08). The services each person can perform are still
to be filled in.

| Staff member | Full Slate color | Services they can perform | Notes (days, hours, limits) |
| --- | --- | --- | --- |
| Rachel Watson | pink / lilac | RMR (only she does it), RMR + Body Comp FIT, Body Comp FIT, Bone Density FIT, Muscle FIT | Owner; signs off the site; the person working with Claude on this project. Has some weekend hours in Full Slate, but the site offers weekdays only. Not Aerobic FIT, so not Body Comp + Aerobic FIT unless the parts can be split between staff (unconfirmed) |
| Xavier Cantu | purple | Everything except RMR (all single services and combinations) | Takes over the aerobic part of a combo after Rachel's DXA |
| Angeles Villarreal | teal | Not booked by text | |
| Brittany Crim | blue | Not booked by text | Same-looking blue as Jacob Soriano |
| Jenna Schmitz | beige | Not booked by text | |
| Lidia Gutierrez | gray | Not booked by text | |
| Sammy Reyes | green | Everything except RMR (all single services and combinations) | Takes over the aerobic part of a combo after Rachel's DXA |
| Ellen Tally | red / salmon | Not booked by text | |
| Brittney Fernandez | orange | Body Comp FIT only (no combinations, not the DXA part of a split) | Usually Fridays 7:15–10:00 AM. Offered only in that window, and only when Full Slate also shows Brittney working and free. Starts are on the hour and half hour, so 7:30–9:00. Spelled "Brittney", unlike Brittany Crim |
| Jacob Soriano | blue | Not booked by text | Same-looking blue as Brittany Crim |

Reading tip for the sync: identify staff by name in the page text, not by color. Brittany Crim and
Jacob Soriano share a near-identical blue, and the two first names are spelled differently.

## Decisions log

Newest first. One line each: date, decision, why.

- **2026-12-28:** The sync runs 4 times a day (Texas 7 AM, 11 AM, 3 PM, 7 PM; was every two hours) and
  the stale banner waits 5 hours (was 3). Why: the owner won't be checking Full Slate as often and wants
  to save usage. The Mac's time zone is Shanghai while traveling, so the cron is `7 1,5,9,21 * * *` to
  hit those Texas times; change it back to `7 7,11,15,19 * * *` on Central time.
- **2027-01-02:** Added "Body Comp FIT (2 people)": 90 minutes, one staff member (Rachel, Xavier, Sammy
  or Brittney), one DXA slot for the whole 90 minutes, listed at every half hour where Body Comp FIT
  would fit for 90 minutes. Why: owner wants two people to be able to book one appointment. On the site it is not a separate tab: the Body Comp FIT tab has a
  "How many people? 1 person / 2 people" switch (owner's request, to keep the Single list tidy);
  in the data and in the All view it is still its own service. Full Slate bookings for it use the existing "Body Comp FIT"
  name (owner confirmed), so EQUIP needs no change: the booking's real 90-minute range blocks the
  staff member and counts as one DXA.
- **2026-12-07:** The sync runs every two hours (7 AM–9 PM, 8 a day; was hourly) on Sonnet 5.5, and the
  stale banner waits 3 hours (was 2). Why: hourly Opus runs used up the weekly limit; a 2-hour banner
  would flash between runs. "Hourly task" elsewhere in these docs means this scheduled sync.
- **2026-12-04:** Other staff's DXA appointments (e.g. Ellen's GetFIT Post DXA, Jenna's Body Comp
  FIT) stay ignored and don't count toward the two-DXA-at-once limit. Why: owner's choice. Accepted
  risk: the site may now and then offer a third DXA at the same time.

- **2026-12-01:** Brittney Fernandez is offered for Body Comp FIT only, Fridays 7:15–10:00 (`ONLY` in
  `compute-openings.js`). Why: owner's rule. The window is fixed in code because Full Slate also shows
  open hours for Brittney on other days. Full Slate can still shorten it (time off, bookings).
  Brittney's DXA bookings count toward the two-at-once limit.
- **2026-12-01:** 2026-12-25 is a closed date (Claude's choice, owner to confirm). Why: it's a Friday
  and Brittney had no time off in Full Slate, so Christmas Day times would have been offered.
- **2026-11-30:** The slot limit is 4000 (was 1500). Why: the first 42-day sync found 1547 openings
  and was stopped by the old limit, and January days run about 70–146 each. A fully open day is about
  140, so 31 weekdays misread as all free (about 4340) would still fail. Revisit if the window changes.
- **2026-11-30:** The site shows the next **42 days** (rolling, six weeks; was 28). Why: the owner
  asked to include the first week of January. A sync now reads about 30 weekdays, so runs take longer.
- **2026-11-30:** 2027-01-01 is a closed date (Claude's choice, owner to confirm). Why: Xavier had no
  time off in Full Slate that day, so New Year's Day times would have been offered. Dec 23–25 and
  28–31 were already blocked in Full Slate for Rachel, Xavier and Sammy.
- **2026-11-30:** The hourly sync may click Full Slate's "Day" view button, only when the schedule
  opens in Week or Weekdays view. Why: Full Slate opened in Week view from Nov 27, 2:10 PM, the sync
  couldn't switch it, and 11 runs in a row stopped. The button only changes how the schedule is shown.

- **2026-11-23:** The Pages workflow is split into a **build** job (validate, package) and a
  **deploy** job. Why: with both in one job, every push-triggered deploy from 2:19 to 3:19 PM failed
  with 'No artifacts named "github-pages"' (the package wasn't registered yet), while hand-started
  runs worked. Two jobs is GitHub's recommended layout and gives the package time to register.

- **2026-11-23:** Fix a failed Pages deploy by starting a fresh run (Run workflow), never by
  re-running the failed one. Why: on Nov 23 the 2:19 and 2:33 deploys failed on GitHub's side, and
  re-running the failed one made two copies of the site package, so GitHub couldn't pick one and
  failed again. A fresh run published at once. See README "Deploy".

- **2026-11-20:** The site shows the next **28 days** (rolling; was 7 since 2026-11-11, then 14 for an
  hour the same morning), and the slot limit is 1500 (was 300). Why: the owner asked for times through
  Dec 18, and Thanksgiving week had very few openings. Bone Density FIT stays off and weekends stay off.
  A sync now reads about 20 weekdays, so each run takes longer.
- **2026-11-17:** Every sync run ends by closing its own Claude in Chrome tab group, including runs
  that fail or stop early (a "Finish" step in the skill and the hourly task). Why: tabs from earlier
  runs were piling up in Chrome.
- **2026-11-15:** Shared links show a preview card: `public/og.png` (1200×630, the page's colors
  and fonts) plus Open Graph tags in index.html, and a FIT icon for tabs and home screens. Why: the
  link gets texted and posted, and a bare URL looks like spam.
- **2026-11-14:** The site's address is **https://fitopenings.com** (bought at Porkbun, DNS there,
  custom domain on GitHub Pages); www and the github.io link redirect to it. Why: a short,
  memorable link for the FIT website and texts.

- **2026-11-14:** Openings are worked out by `scripts/compute-openings.js` (with `npm test`), not by
  the model. Its `EQUIP` and `SERVICES` must stay in step with this file. Why: the hourly sync
  runs unattended and needs the same answer every time.
- **2026-11-14:** Hourly sync scheduled on the owner's Mac, every day 7 AM–9 PM. Why: keep the
  site fresh so the stale banner stays off.

- **2026-11-14:** "Health Coach Check In" uses no machines; it still blocks the staff member.
  Why: owner confirmed it's a virtual Zoom call.

- **2026-11-14:** Weekdays only: no Saturday or Sunday times are offered, whatever Full Slate
  shows. `validate.js` rejects weekend dates. Replaces the 2026-11-11 weekend entry below. Why:
  owner's request.

- **2026-11-11:** The site shows the next 7 days (was 14), and Bone Density FIT is never listed as
  times. Why: the first real sync found 633 openings over 14 days, over the 300 limit and too many
  to scroll; owner chose this. Bone Density already says "text us any 30-minute slot".
- **2026-11-11:** ~~Rachel works some weekend hours (unshaded Saturdays 8–5, Sundays 2–4 PM in Full
  Slate), so weekend openings with her are offered.~~ (Replaced 2026-11-14: weekdays only.) Why:
  owner confirmed.

- **2026-11-11:** The sync reads the schedule's page structure (read-only JavaScript), not plain
  text, and identifies staff by each entry's color class. Why: entry text doesn't name the staff
  member (discovery run).
- **2026-11-11:** Unknown Full Slate service names count as using both DXA and the cart. Why: hide
  a time rather than offer a wrong one.
- **2026-11-11:** Only unshaded working hours are offered; personal events block the person.
  Why: owner's rule.

- **2026-11-11:** The sync reads only the logged-in staff schedule through Claude in Chrome and works
  out openings from Rachel's, Xavier's and Sammy's appointments using the rules in this file. No
  public booking page. Source labels are now `dashboard_calendar` and `dashboard_calendar_vision`.
  Why: owner's decision; no public Full Slate booking link exists.
- **2026-11-08:** At most two DXA appointments at once (one scanner); other staff ignored entirely.
  Why: owner's rule; only Rachel, Xavier and Sammy use the equipment.
- **2026-11-08:** Openings only for Rachel Watson, Xavier Cantu and Sammy Reyes. ~~Other staff's
  appointments still block shared equipment.~~ (Replaced the same day by the entry above: other
  staff are ignored entirely.) Why: only these three are booked by text.
- **2026-11-08:** Filter buttons split into Single and Combined groups; added "Body Comp + Lactate FIT" (90 min).
  Why: 12 buttons were too many to scan in one list.
- **2026-11-08:** Added "Body Comp + Aerobic FIT with Lactate" (2½ hours) to the site. Why: offered, DXA first.
- **2026-11-08:** Added "RMR + Body Comp FIT" (2 hours, 7:30–9 AM starts) to the site. Why: offered together, all by Rachel.
- **2026-11-08:** Site shows 🤘 before service names (filters, details card, time buttons); texts and
  availability.json stay plain. Why: owner's request, matches Full Slate's 🤘 prefix.
- **2026-11-08:** The sync ignores the longhorn prefix on Full Slate service names when matching.
  Why: every name has it; the site labels don't.
- **2026-11-08:** Renamed "DXA only" to "Body Comp FIT" and "DXA + VO₂" to "Body Comp + Aerobic FIT"; prep lines
  mention DXA and VO₂ so clients still recognize them. Why: match Full Slate names.
- **2026-11-08:** Renamed "VO₂ only" to "Aerobic FIT" on the site. Why: same service; matches Full Slate.
- **2026-11-08:** Added "Aerobic FIT with Lactate" (2 hours) as a service. Why: booked separately in Full Slate.
- **2026-11-08:** Added "Lactate FIT" (60 min) as a service, named to match Full Slate. Why: clients can book lactate threshold without VO₂.
- **2026-11-08:** Openings for RMR, VO₂ and lactate tests require the one metabolic cart to be free.
  Why: there's only one cart.
- **2026-11-08:** RMR shows only 7:30–9:00 AM starts; 9:30 is by request. Why: owner's rule.
- **2026-11-08:** Added RMR as a sixth service, labeled "RMR" on the site. Why: Rachel performs it; it was missing.
- **2026-11-08:** Openings come from the Full Slate staff schedule, not a public booking page.
  Why: owner's instruction; staff availability always comes from Full Slate.
- **2026-11-08:** The sync's first run is a read-only discovery run. Why: the staff schedule shows
  booked appointments, not open start times, and inferring gaps risks showing times that aren't open.
  (Since 2026-11-11 discovery records how to read the staff schedule, not a booking page.)
- **2026-11-08:** Slots are written by `scripts/write-availability.js`, which also blocks a >60% drop.
  Why: the model never hand-writes timestamps or ordering.
- **2026-11-08:** Different services may share a start time (unique key is date + time + service).
  Why: FIT runs DXA and Muscle FIT in parallel.
- **2026-11-08:** Self-hosted fonts (Barlow Condensed, Source Sans 3, SIL OFL) in `public/fonts/`.
  Why: match the FIT look while keeping "no external requests".
- **2026-11-08:** Design follows the FIT "This week's openings" artifact: burnt orange, condensed
  uppercase headings, service filter chips, prep notes per service.
- **2026-11-08:** Tapping the phone number opens a text (`sms:`), never a call.
- **2026-11-08:** Hosting moved from Railway to GitHub Pages (free). Repo made public.
  Site: https://rw9296.github.io/Fitschedule/
- **2026-11-08:** Cloud sessions use the personal "fitschedule" environment, which allows
  `rw9296.github.io` and `sites.edb.utexas.edu`.

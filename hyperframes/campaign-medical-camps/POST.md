# Swecha free medical camps: donation campaign post kit and sources

Video: `renders/swecha-medical-camps-donate.mp4` (about 55 s, 1080×1920).
Built from `script.json`. Source: Swecha Foundation, *Community Health at Scale: CSR Partnership
Proposal for Monthly Free Multi-Speciality Medical Camps*, September 2026. Cumulative figures are
through the 54th camp, as the proposal states. Call to action: https://ehrs.peoples-health.in/donate

Photos: 19 photos from Swecha's camps, supplied by the team. They show patients, so they are kept
out of this repository (`assets/photos/` is gitignored); put them back as `p01.jpg`–`p19.jpg` to
rebuild. Before posting, confirm the camp's consent practice covers patients' faces in a public
fundraising video; if not, swap the close patient shots (p08, p13, p19) for wide or volunteer shots.

Branding: the Swecha logo (`assets/brand/`, made transparent from the supplied PNG) sits in a
badge at the top left, on the first card and on the end card; a donate strip with the link stays
on screen throughout. The Thanksgiving version adds a "Thanksgiving Giving Drive" tag.

## Every number in the video

| On screen / spoken | Value | Where in the proposal |
|---|---|---|
| Camps completed | 54 | Cover; p. 5 |
| Consultations | 39,549 (spoken "more than 39,000") | Cover; p. 5 |
| Patients, areas | 11,000+ unique patients from 183 areas (Telangana, Andhra Pradesh and nearby borders) | p. 5, Geographic reach |
| Doctors, specialities, volunteers | 60+ doctors in the network; up to 12 specialities; 200+ volunteers per camp | pp. 3, 5, 7 |
| Tests and medicines | 400+ free tests in a camp (blood, thyroid, ECG); up to one month of prescribed medicines; 141 medicine types | pp. 5, 6 |
| Eye care | 2,700 eye check-ups, 810 free spectacles, 34 cataract surgeries | p. 5 |
| End card | 700+ patients at current camp scale; first Sunday of every month; Swecha Office, Gachibowli | pp. 1, 3, 5 |

## Caption / title (under 100 characters)

```
Free medical care every first Sunday in Hyderabad. Help keep it free #Swecha #Donate #Hyderabad
```

## Description

```
On the first Sunday of every month, Swecha Foundation runs a free multi-speciality medical camp at the Swecha Office in Gachibowli, Hyderabad.

So far (through the 54th camp):
• 54 camps and 39,549 consultations
• 11,000+ patients from 183 areas across Telangana, Andhra Pradesh and beyond
• 60+ doctors, up to 12 specialities, and 200+ volunteers at every camp
• 400+ free tests in a camp, and up to a month of prescribed medicines from a 141-type formulary
• 2,700 eye check-ups, 810 free spectacles and 34 cataract surgeries

Your donation keeps these camps free, month after month.

Donate: https://ehrs.peoples-health.in/donate

Figures from Swecha Foundation's 2026 programme proposal. Photos from Swecha's camps.
Voice: AI text-to-speech (Indian English). Music: original.

#Swecha #MedicalCamp #Hyderabad #Donate #CommunityHealth
```

## Pinned comment

```
Every camp serves 700+ patients. Every share helps as much as every rupee 🙏
Donate: https://ehrs.peoples-health.in/donate
```

## Before posting

- [ ] Watch once with sound.
- [ ] Confirm consent for patients' faces (see Photos above).
- [ ] Check the donate link opens on a phone.

---

# Thanksgiving version (donation drive)

Video: `renders/swecha-medical-camps-thanksgiving.mp4` (57 s, 1080×1920). Built from
`script-thanks.json`: a Thanksgiving giving-season appeal to individuals and companies. Story:
the need (free care every month) → proof (54 camps, 11,000+ patients) → what a donation provides
(tests, medicines, eye care) → a CSR pitch to companies (sponsor one camp or partner for a year,
as the proposal offers) → "Donate this Thanksgiving". No rupee amounts. Autumn rust-and-gold
theme with handwritten headlines (Caveat, SIL OFL). Photo styles: mosaic, polaroids, split
screen, pans, circle wipes, push and pull. Music: `lib/music.py --style warm` (original: G major
I–V–vi–IV at 84 BPM, piano arpeggio, melody, soft bass, light shaker).

The end card gives the CSR contact from the proposal's cover (manager@swecha.net); change it in
`script-thanks.json` → `end.lines` if companies should write elsewhere.

## When to post

- Thanksgiving Day is Thursday 26 November 2026; #GivingTuesday is Tuesday 1 December 2026.
- Post by 24 November and pin it; share again on 26 November and on 1 December (#GivingTuesday).
- For companies, send the video with the CSR proposal PDF.

## Caption / title (under 100 characters)

```
This Thanksgiving, give the gift of free medical care 🙏 Donate to Swecha #GivingTuesday
```

## Description

```
This Thanksgiving, as people and companies choose where to give, choose free medical care for families who need it most.

Every first Sunday, Swecha Foundation runs a free multi-speciality medical camp at the Swecha Office, Gachibowli, Hyderabad.

It works: 54 camps so far, 39,549 consultations and 11,000+ patients from 183 areas.

Your donation provides:
• Free tests: 400+ in a camp, including blood tests, thyroid tests and ECGs
• Up to a month of prescribed medicines for each patient
• Eye care: 810 free spectacles and 34 cataract surgeries so far

Individuals: donate today → https://ehrs.peoples-health.in/donate
Companies: sponsor a camp or partner with us for the year (CSR) → manager@swecha.net

Figures from Swecha Foundation's 2026 programme proposal (through the 54th camp). Photos from Swecha's camps.
Voice: AI text-to-speech (Indian English). Music: original.

#Thanksgiving #GivingTuesday #Swecha #MedicalCamp #Hyderabad #CSR
```

## Pinned comment

```
This Thanksgiving, one share can bring a donor 🙏 Please donate or pass it on:
https://ehrs.peoples-health.in/donate
Companies: sponsor a camp → manager@swecha.net
```

---

# Five-year milestone version: join as a volunteer, doctor or donor

Video: `renders/swecha-medical-camps-5-years.mp4` (1:13, 1080×1920, Indian English voice, warm
music, -14 LUFS). Built from `script-5years.json` with `node build.mjs --script script-5years.json`.
Theme: the camp turns five in February 2027 (Feb 2022 → Feb 2027). Green and gold, a "5 years"
medallion on screen throughout, counting-up numbers, and an end card with three ways to join.

Source: *Free Medical Camp — Swecha* (6-page PDF, printed 7 December 2026). These figures replace
the proposal's earlier "54 camps" numbers. No captions (`"captions": false`): the cards carry the
numbers, and the photo area is taller.

Photos: mostly from the team's Google Drive folder of camp photos (86 files, `SRI*.JPG`; the
non-camp ones, a river, a coracle, a statue, were left out), downscaled to 1800 px and saved as
`assets/photos/dNNN.jpg`, where NNN is the file's position in the folder sorted by name; plus a few
of the earlier `pNN.jpg` photos. Like those, they are gitignored. Same consent check as above.

## Every number in the video

| On screen / spoken | Value | Where in the PDF |
|---|---|---|
| Turns five in February 2027; 58 camps; 58 of 60 months | Feb 2022 → Feb 2027 | p. 1, "Five years of first Sundays" |
| Consultations, patients, medicine units | 46.4k ("more than 46,000"), 26.8k ("nearly 27,000"), 30.8M | p. 1 |
| Volunteers, doctors | ~2,600 unique volunteers, ~90 unique doctors, 9,100 volunteer appearances | p. 1, "The people" |
| A camp day | registration opens 5:00 am; ~600 patients; ~800 consultations; 12–16 doctors | p. 3 |
| Eye camp | 5,400 check-ups, 810 spectacles, 34 cataract surgeries; free prescribed tests | p. 4 |
| Doctors needed | GPs and specialists: gynaecology, paediatrics, orthopaedics, ENT, cardiology, endocrinology | p. 3, "Clinician mix" |
| Volunteer roles | medico students 1:1 with doctors, nursing students on vitals, pharmacy students on packaging, B.Tech students and IT employees across the camp | p. 4, "Volunteer groups" |
| Donor asks | medicines, nutrition (food for every patient), tertiary care; CSR | p. 6 |

The donate link (ehrs.peoples-health.in/donate) and the venue (Swecha Office, Gachibowli) come
from the earlier proposal; the PDF has no sign-up link. **Add a volunteer/doctor sign-up link or
number** to `script-5years.json` (`url`, `end.small`) if Swecha has one, and rebuild.

## Caption (under 100 characters)

```
5 years of free care, every first Sunday. Join as a volunteer, doctor or donor 💚 #Swecha
```

## Description

```
In February 2027, Swecha's Free Medical Camp turns five.

Since February 2022, on the first Sunday of the month:
• 58 camps
• 46.4k consultations for 26.8k patients
• 30.8 million medicine units, free
• ~2,600 volunteers and ~90 doctors
• Quarterly eye camp: 5,400 check-ups, 810 spectacles, 34 cataract surgeries

Join us for the next five years:
🩺 Doctors: GPs and specialists (gynaecology, paediatrics, orthopaedics, ENT, cardiology, endocrinology), one Sunday a month
🙋 Volunteers: medical, nursing, pharmacy and engineering students, IT professionals
💚 Donors & CSR: medicines, food for every patient, tertiary care
Donate: https://ehrs.peoples-health.in/donate

Every first Sunday · Swecha Office, Gachibowli, Hyderabad
Voice-over is AI-generated (Kokoro). Photos: Swecha medical camps.

#Swecha #FreeMedicalCamp #Hyderabad #Volunteer #Doctors #CSR #5Years #HealthForAll
```

## Pinned comment

```
Doctor, student or company? Comment "JOIN" and we'll tell you how to be part of the next camp 👇
```

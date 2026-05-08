
# Safe Report – Anonymous Student Reporting System

## Problem
At Queens Memorial College, SS3 students extort JSS1–JSS2 students weekly. Victims cannot report without retaliation. Three suicides in five years were covered up as accidents. The principal is unaware; two housemasters take cuts; parents cannot withdraw children due to WAEC results and blacklist threats.

## Solution
A web app with 4 pages:
1. **Report form (/)** – Student enters dorm block, incident date, description, and a secret code word (self‑chosen). No login, no name.
2. **Status check (/status)** – Student enters code word to see if report is new, reviewed, or action taken. Also shows thank‑you after submission.
3. **Staff login (/dashboard/login)** – Clean housemaster authenticates with email/password.
4. **Dashboard (/dashboard)** – Table/card view of all reports. Filter by status or dorm. Update status. Export CSV.

## Tech Stack
- Next.js 14 (App Router)
- Supabase (PostgreSQL + Auth)
- Tailwind CSS
- Deployed on Vercel

## Database Schema
One table `reports` with columns: id, submitted_at, dorm_block, incident_date, description, code_word, status (new/reviewed/action_taken). Row Level Security: public INSERT, authenticated SELECT/UPDATE.

## Setup Instructions (for developer)
1. Clone repo, `npm install`
2. Create Supabase project, run SQL schema
3. Add `.env.local` with `NEXT_PUBLIC_SUPABASE_URL`, `NEXT_PUBLIC_SUPABASE_ANON_KEY`, `SUPABASE_SERVICE_ROLE_KEY`
4. Create staff user in Supabase Auth
5. `npm run dev`

## Expected Outcomes
- Week 3: First anonymous reports
- Week 4: Clean housemaster acts on hot spots
- Week 8: Extortion drops significantly
- Goal: No more suicides recorded as “accidents”

---

## Detailed Features Explanation

### Feature 1: Anonymous Report Form
- **What:** A public webpage with four fields (dorm block, incident date, description, code word).
- **How it works:** No login. No IP logging. The student chooses any code word (e.g., "blue77") – the system does not generate it.
- **Why it solves the problem:** Students who fear being identified can submit from any device. The code word gives them a way to follow up without revealing identity.

### Feature 2: Code‑Word‑Based Status Check
- **What:** A separate page where a student enters their code word and sees the status of their most recent report.
- **How it works:** The system looks up the code word, returns the latest report’s status (new / reviewed / action taken) plus submission date and dorm block.
- **Why it solves the problem:** Students can see if the school is ignoring them. The mother at the gate can verify if reports are being actioned.

### Feature 3: Staff Dashboard (Authenticated)
- **What:** A password‑protected interface accessible only via `/dashboard/login`.
- **How it works:** The clean housemaster logs in with email/password. Once logged in, they see:
  - All reports sorted newest first.
  - Filters by status and dorm block.
  - Action buttons: "Mark reviewed", "Mark action taken".
  - Export CSV button.
- **Why it solves the problem:** Gives the housemaster data to act on and a paper trail to share.

### Feature 4: Thank‑You + Status Check Combined Page
- **What:** After submission, redirect to `/status?submitted=true` showing a success banner and the status checker.
- **Why it solves the problem:** Immediate confirmation and easy follow‑up in one place.

### Feature 5: Row‑Level Security (Supabase RLS)
- **What:** Database policies: public INSERT, authenticated SELECT/UPDATE.
- **Why it solves the problem:** Even if code has a vulnerability, the database enforces security.

### Feature 6: Index on Code Word
- **What:** Database index on `code_word` column.
- **Why it solves the problem:** Fast status lookups even with thousands of reports.

### Feature 7: Mobile‑First Responsive Design
- **What:** Works perfectly on phones (Tailwind CSS, card view on narrow screens).
- **Why it solves the problem:** Students use cheap smartphones; can submit from hidden locations.

### Feature 8: CSV Export
- **What:** Button on dashboard downloads all reports as CSV.
- **Why it solves the problem:** Creates evidence that can be shared with principal, mother at gate, media, or Education Board.

## Non‑Features (Deliberately Excluded)
- No image/audio uploads
- No real‑time notifications
- No student accounts
- No email verification
- No location tracking (only dorm block)

---

## Case Study Understanding

### What I Understood from the Queens Memorial College Case Study

#### 1. The Core Problem is Not Just Violence – It’s a System
The case describes a protection racket enabled by the school’s structure: a powerless principal, corrupt housemasters, parent blacklisting, and student fear.

#### 2. The Suicides Are Not "Accidents"
Three suicides in five years, the most recent leaving a note naming SS3 captains. The school never saw the note – only the mother. She has protested every Friday for six weeks.

#### 3. The Roommate’s Silence is the Loudest Evidence
The boy who died asked his roommate for help two days earlier. The roommate did nothing because "helping meant becoming the next target." A 13‑year‑old chose survival. Any solution must not require courage.

#### 4. Traditional Interventions Fail
- Telling a teacher → two housemasters are complicit.
- Anonymous tip box → SS3 students monitor it.
- Parent complaint → child blacklisted from universities.
- Police → chairman has political connections.
- Media → whistleblower students get expelled.
- Withdraw child → WAEC results are excellent; parents won’t sacrifice future.

#### 5. Why Safe Report Fits This Case Study

| Obstacle | How Safe Report Bypasses It |
|----------|-----------------------------|
| No safe way to report | Anonymous web form, no login, no IP logging |
| Fear of retaliation | No identity stored; student uses self‑chosen code word |
| Corrupt housemasters hide reports | Only clean housemaster gets dashboard access |
| Principal unaware | Dashboard shows exact numbers and patterns |
| Parents powerless | Students share code words with mother; she checks statuses |
| Blacklist threat | CSV export creates public evidence |
| Students won’t help each other | App requires no help – one student, one device, two minutes |
| SS3 students monitor everything | Cannot monitor every browser session; students clear history |

#### 6. The Real Success Metric
The case ends: *"The roommate hasn't slept properly since."*  
Safe Report will not bring back the boy, but it will give the next student a way to speak without dying. One day, that roommate will check his code word, see “action taken,” and finally sleep.

#### 7. What the Case Study Taught Me
- **Simplicity is safety.** Complex features introduce bugs and attack surfaces.
- **Don’t force courage.** Design for the most scared student.
- **External pressure beats internal reform.** The school will change when ignoring reports becomes too expensive.
- **The mother at the gate is the solution’s best friend.** Give her data, and she becomes unstoppable.

**Final understanding:** This case is not about technology. It’s about power. Safe Report redistributes power from abusers to victims, one anonymous report at a time.

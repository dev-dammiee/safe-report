# Safe Report System - Quick Reference Card

## 🚀 5-Minute Setup

```bash
# 1. Run SQL (in Supabase SQL Editor)
DATABASE_SETUP.sql (entire contents)

# 2. Create staff user
Supabase → Auth → Users → Add User
(e.g., staff@example.edu / password123)

# 3. Install packages
npm install @supabase/ssr lucide-react

# 4. Start dev server
npm run dev

# 5. Test at http://localhost:3000
```

## 📍 Routes

| URL | Purpose | Protected |
|-----|---------|-----------|
| `/` | Submit Report | ❌ |
| `/status` | Check Status | ❌ |
| `/(staff)/login` | Staff Login | ❌ |
| `/(staff)/dashboard` | Manage Reports | ✅ |

## 🗂️ Key Files

### Must Exist:
1. `src/lib/supabaseBrowser.ts` - Client operations
2. `src/lib/supabaseServer.ts` - Server operations
3. `src/app/actions/submitReport.ts` - Form handler
4. `src/app/page.tsx` - Report form
5. `src/app/status/page.tsx` - Status check
6. `src/app/(staff)/login/page.tsx` - Login
7. `src/app/(staff)/dashboard/page.tsx` - Dashboard (server)
8. `src/app/(staff)/dashboard/DashboardClient.tsx` - Dashboard UI

### Database:
- `DATABASE_SETUP.sql` - Run this in Supabase

## 🔧 Environment Variables

```env
NEXT_PUBLIC_SUPABASE_URL=https://xxx.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=sb_xxx
SUPABASE_SERVICE_ROLE_KEY=eyJ...
```

Get from: Supabase → Project Settings → API

## 📝 Form Fields

Input Name → Database Column
- `dormBlock` → `dorm_block`
- `incidentDate` → `incident_date`
- `description` → `description`
- `codeWord` → `code_word`

## 🔍 Database

**Table: reports**
- ID (auto)
- dorm_block
- incident_date
- description
- code_word (indexed)
- status (new/reviewed/action_taken)
- created_at
- updated_at

**RLS Policies:**
- ✅ Public INSERT
- ✅ Auth SELECT
- ✅ Auth UPDATE

## 🧪 Test Data

**User to Create:**
- Email: `staff@youruniversity.edu`
- Password: Choose secure password
- Purpose: Staff dashboard login

**Test Report:**
- Dorm: Block A
- Date: Today
- Description: Test report for verification
- Code Word: testcode123

## ✅ Test Checklist

```
□ Form submits successfully
□ Status page shows report
□ Staff can login
□ Dashboard displays reports
□ Can update report status
□ Can filter by dorm
□ Can filter by status
□ Can export to CSV
□ Mobile view works
□ No console errors
```

## 🚨 Troubleshooting

| Problem | Fix |
|---------|-----|
| "Table not found" | Run DATABASE_SETUP.sql |
| "Unauthorized" | Check SUPABASE_SERVICE_ROLE_KEY |
| Can't login | Verify staff user created in Auth |
| Form fails | Check NEXT_PUBLIC_ variables |
| Code word fails | Verify exact spelling (case-sensitive) |
| Dashboard empty | Check reports were actually inserted |

## 🎨 Styling

- **Base**: Slate 900-700 dark theme
- **Accent**: Cyan-400 / Blue-500
- **Error**: Red-500
- **Success**: Green-500
- **Warning**: Yellow-500

Fully styled with Tailwind CSS - no CSS files needed.

## 🔐 Security Features

✅ RLS enforced at database level
✅ Service role key never exposed to client
✅ Session check on dashboard (server-side)
✅ Anonymous submissions supported
✅ Error messages user-friendly (no SQL leaks)

## 📱 Responsive

- Mobile (<640px): Card view
- Tablet (640-1024px): Responsive cards
- Desktop (>1024px): Full table

## 🚀 Deployment Notes

**Before going live:**
1. Change demo credentials
2. Update dorm block options
3. Set up error monitoring
4. Test with real data
5. Brief staff on procedures
6. Communicate link to students

**Recommended:**
- Vercel for hosting (Tailwind/Next.js optimized)
- Supabase free tier up to 2GB
- Monitor API usage in Supabase

## 📞 Support Resources

- Supabase Docs: https://supabase.com/docs
- Next.js Docs: https://nextjs.org/docs
- Tailwind Docs: https://tailwindcss.com

---

**Keep this card handy during setup!**

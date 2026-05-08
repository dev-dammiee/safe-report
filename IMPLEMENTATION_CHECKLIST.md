# Safe Report System - Implementation Checklist

## Pre-Implementation
- [ ] You have Supabase account set up
- [ ] You have Next.js 14 project with App Router
- [ ] You have Tailwind CSS configured
- [ ] You have `.env.local` file with Supabase credentials

## Database Setup
- [ ] Copy `DATABASE_SETUP.sql` entire content
- [ ] Open Supabase SQL Editor (SQL → New Query)
- [ ] Paste SQL and click **Run**
- [ ] Verify table `reports` exists in Tables section
- [ ] Verify RLS is enabled on `reports` table

## Supabase Auth Setup
- [ ] Go to Authentication → Users in Supabase
- [ ] Click **Add User**
- [ ] Create staff user with email: (e.g., `staff@youruniversity.edu`)
- [ ] Set a secure password
- [ ] Save credentials for dashboard login testing

## Environment Variables
- [ ] Verify `.env.local` contains:
  ```
  NEXT_PUBLIC_SUPABASE_URL=https://...
  NEXT_PUBLIC_SUPABASE_ANON_KEY=sb_...
  SUPABASE_SERVICE_ROLE_KEY=eyJ...
  ```
- [ ] No typos in variable names
- [ ] All three variables are present

## Dependencies
- [ ] Run: `npm install @supabase/ssr`
- [ ] Run: `npm install lucide-react` (if not already installed)
- [ ] Verify no errors in console

## File Verification
- [ ] `src/lib/supabaseBrowser.ts` exists ✓
- [ ] `src/lib/supabaseServer.ts` exists ✓
- [ ] `src/app/actions/submitReport.ts` exists ✓
- [ ] `src/app/page.tsx` (report form) exists ✓
- [ ] `src/app/status/page.tsx` exists ✓
- [ ] `src/app/(staff)/login/page.tsx` exists ✓
- [ ] `src/app/(staff)/dashboard/page.tsx` exists ✓
- [ ] `src/app/(staff)/dashboard/DashboardClient.tsx` exists ✓

## Local Testing
- [ ] Run: `npm run dev`
- [ ] App starts without errors on http://localhost:3000
- [ ] Go to `/` - report form loads and displays
- [ ] Fill in all fields (Dorm Block, Incident Date, Description, Code Word)
- [ ] Click "Submit Report"
- [ ] See success and redirect to `/status?submitted=true`
- [ ] See "Report Submitted Successfully" message on status page

## Status Page Testing
- [ ] Go to `/status`
- [ ] Enter the code word you just used
- [ ] Click **Search**
- [ ] See the report details you just submitted
- [ ] Verify all fields display correctly
- [ ] Verify status shows "New - Pending Review"

## Login Testing
- [ ] Go to `/(staff)/login`
- [ ] Login with staff credentials you created in Supabase
- [ ] Should redirect to `/(staff)/dashboard`
- [ ] See report you submitted in the table/cards
- [ ] Verify email shows in "Logged in as"

## Dashboard Testing
- [ ] Dashboard page loads successfully
- [ ] See your test report in the list
- [ ] Click "Mark Reviewed" button
- [ ] Report status changes to "Reviewed"
- [ ] Click "Action Taken" button
- [ ] Report status changes to "Action Taken"
- [ ] Both action buttons disappear when status is "Action Taken"

## Filter Testing
- [ ] In Dorm Block filter, select your test report's dorm
- [ ] Verify report is still visible
- [ ] Select a different dorm
- [ ] Report should disappear
- [ ] In Status filter, select "New"
- [ ] No reports should show (since you marked as "Action Taken")
- [ ] Select "Action Taken"
- [ ] Your report appears again

## CSV Export Testing
- [ ] Click "Export CSV" button
- [ ] File downloads as `reports-YYYY-MM-DD.csv`
- [ ] Open CSV file in Excel/Google Sheets
- [ ] Verify columns: ID, Dorm Block, Incident Date, Description, Status, Submitted
- [ ] Verify your test report data is in the file

## Mobile Responsiveness Testing
- [ ] Resize browser to mobile width (< 640px)
- [ ] Dashboard shows card view instead of table
- [ ] All fields readable on mobile
- [ ] Buttons are clickable on mobile
- [ ] No layout breaking

## Error Handling Testing
- [ ] Try submitting form without filling fields
- [ ] See error message "All fields are required"
- [ ] Try status page with wrong code word
- [ ] See error message "No report found with this code word"
- [ ] Try logging in with wrong password
- [ ] See error message "Invalid login credentials"

## Logout Testing
- [ ] On dashboard, click "Logout" button
- [ ] Redirect to `/(staff)/login`
- [ ] Try to access `/dashboard` directly
- [ ] Should redirect to `/login` (session check)

## Final Verification
- [ ] All routes accessible and working
- [ ] All forms submit without errors
- [ ] All filters work correctly
- [ ] CSV export works
- [ ] Mobile responsive design works
- [ ] Error messages display properly
- [ ] No console errors (F12 → Console)
- [ ] No Supabase permission errors

## Deployment Checklist (Optional)
- [ ] Review all error handling code
- [ ] Set secure staff passwords (not "demo123")
- [ ] Update any hardcoded dorm block options if needed
- [ ] Test with real incident data
- [ ] Set up monitoring for errors
- [ ] Plan user communication about the system
- [ ] Document staff login credentials securely

## Post-Launch
- [ ] Communicate report form link to students: `/`
- [ ] Train staff on dashboard usage
- [ ] Set process for updating report statuses
- [ ] Monitor for any issues or bugs
- [ ] Collect feedback from users

---

**Status: ☐ Not Started | ⊡ In Progress | ✓ Complete**

All items should be checked before considering the system production-ready.

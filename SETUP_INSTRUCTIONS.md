# Safe Report System - Setup Instructions

## Overview
This is a complete anonymous incident reporting system built with Next.js 14, Supabase, and Tailwind CSS. The system includes:
- Anonymous report submission form
- Report status tracking
- Staff dashboard for managing reports
- CSV export functionality
- Responsive mobile design with dark theme

## Prerequisites
- Next.js 14 project with App Router
- Tailwind CSS configured
- Supabase account (https://supabase.com)
- Node.js 18+

## Step-by-Step Setup

### 1. Install Required Dependencies
Run this command if you haven't already:

```bash
npm install @supabase/ssr
```

If you get warnings about lucide-react, install it:
```bash
npm install lucide-react
```

### 2. Create Supabase Table and RLS Policies

Go to your Supabase project dashboard:

1. Navigate to **SQL Editor**
2. Click **New Query**
3. Copy and paste the entire content from `DATABASE_SETUP.sql`
4. Click **Run**

This creates:
- `reports` table with all necessary columns
- Index on `code_word` for fast lookups
- Row Level Security (RLS) policies for public insert, authenticated select/update

### 3. Create Supabase Auth User (Staff)

1. Go to **Authentication** → **Users** in your Supabase dashboard
2. Click **Add User**
3. Enter a staff email (e.g., `staff@youruniversity.edu`)
4. Set a secure password
5. Click **Create User**

**Note:** Save this email and password - you'll use it to login to the dashboard.

### 4. Verify Environment Variables

Make sure your `.env.local` file has these exact variables (no additional modifications needed):

```
NEXT_PUBLIC_SUPABASE_URL=https://czlvqvgevatzmqhcpnkl.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=sb_publishable_9h9q9fEASrmd3fjHsRT9lg_UnXCh...
SUPABASE_SERVICE_ROLE_KEY=eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...
```

The `SUPABASE_SERVICE_ROLE_KEY` is used only on the server side for secure operations.

### 5. Start Your Development Server

```bash
npm run dev
```

The application will be available at `http://localhost:3000`

---

## Application Routes

### Public Routes
- **`/`** - Report submission form
- **`/status`** - Check report status using code word

### Staff Routes (Requires Login)
- **`/(staff)/login`** - Staff login page
- **`/(staff)/dashboard`** - Reports management dashboard (protected)

---

## Feature Guide

### 1. Report Submission (`/`)
- Anonymous form with 4 required fields:
  - **Dorm Block** - Select from dropdown (Block A-E or Other)
  - **Incident Date** - Date picker
  - **Description** - Text area for detailed incident description
  - **Code Word** - Secret word for status checking
- After successful submission, redirects to `/status?submitted=true`
- Form field names map directly to database columns (e.g., `dormBlock` → `dorm_block`)

### 2. Report Status Page (`/status`)
- Shows success message when `?submitted=true` parameter is present
- Allows students to enter their code word to view report status
- Displays:
  - Current status (New, Reviewed, or Action Taken)
  - Dorm block and incident date
  - Submission date and time
  - Full description they submitted

### 3. Staff Login (`/(staff)/login`)
- Email/password authentication using Supabase Auth
- Redirects to dashboard on successful login
- Only authenticated users can access the dashboard

### 4. Dashboard (`/(staff)/dashboard`)
- **Protected:** Redirects to login if not authenticated (server-side check)
- **Responsive:**
  - Desktop: Full table view with all columns
  - Mobile/Tablet: Card view for easier navigation
- **Features:**
  - Filter by status (All, New, Reviewed, Action Taken)
  - Filter by dorm block
  - Quick action buttons to update report status
  - Export all filtered reports to CSV (with timestamp)
  - Shows "Logged in as" email
  - One-click logout

---

## Database Schema

### reports Table
```sql
- id (BIGSERIAL PRIMARY KEY) - Unique report ID
- dorm_block (VARCHAR) - Location of incident
- incident_date (DATE) - When incident occurred
- description (TEXT) - Detailed incident description
- code_word (VARCHAR) - Secret word for status checking
- status (VARCHAR, DEFAULT 'new') - Report status (new, reviewed, action_taken)
- created_at (TIMESTAMP) - When report was submitted
- updated_at (TIMESTAMP) - Last update time
```

### RLS Policies
1. **Public INSERT** - Anyone can submit a report
2. **Authenticated SELECT** - Only logged-in staff can view reports
3. **Authenticated UPDATE** - Only logged-in staff can update report status

---

## File Structure

```
src/
├── app/
│   ├── page.tsx                 # Report form (homepage)
│   ├── status/
│   │   └── page.tsx            # Status check page
│   ├── actions/
│   │   └── submitReport.ts      # Server action for form submission
│   └── (staff)/
│       ├── login/
│       │   └── page.tsx        # Staff login
│       └── dashboard/
│           ├── page.tsx        # Protected dashboard (server component)
│           └── DashboardClient.tsx  # Dashboard UI (client component)
├── lib/
│   ├── supabaseBrowser.ts      # Browser client (public operations)
│   └── supabaseServer.ts       # Server client (service role)
└── globals.css                  # Tailwind styles
```

---

## Troubleshooting

### "Could not find database table" error
- Make sure you ran the SQL from `DATABASE_SETUP.sql` in Supabase
- Check that the SQL executed without errors

### "Unauthorized" when accessing dashboard
- Verify you created a staff user in Supabase Auth
- Clear browser cookies and login again
- Check that `SUPABASE_SERVICE_ROLE_KEY` is set in `.env.local`

### "Code word not found" on status page
- Verify the exact code word entered (case-sensitive)
- Make sure a report was actually submitted with that code word

### Form submission fails silently
- Check browser console (F12) for errors
- Verify RLS policies are enabled in Supabase
- Check that `NEXT_PUBLIC_SUPABASE_URL` and `NEXT_PUBLIC_SUPABASE_ANON_KEY` are correct

### Dashboard doesn't load
- Make sure you're logged in (not redirected to login)
- Check that your Supabase API key has the correct permissions
- Verify `SUPABASE_SERVICE_ROLE_KEY` is set

---

## Security Notes

1. **Anonymous Submissions**: Reports are submitted without authentication
2. **Service Role Key**: Only used server-side for server actions - never exposed to client
3. **RLS Policies**: Enforce database-level access control
4. **Code Word**: Simple but effective way for anonymous status checking
5. **Staff Authentication**: Required for all dashboard operations

---

## Next Steps

1. Run the SQL setup
2. Create a staff user in Supabase Auth
3. Start the development server
4. Test the form submission
5. Login to the dashboard and verify reports appear
6. Update report statuses and test filtering

For more info, visit:
- Supabase Docs: https://supabase.com/docs
- Next.js Docs: https://nextjs.org/docs
- Tailwind CSS: https://tailwindcss.com/docs

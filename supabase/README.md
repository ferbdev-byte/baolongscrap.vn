# Supabase Database Setup

## Contact Form Integration

### 1. Create Contacts Table

Run the migration file in your Supabase SQL Editor:

```sql
-- File: supabase/migrations/001_create_contacts_table.sql
```

Or copy the SQL content from `001_create_contacts_table.sql` and paste it into:

1. Go to your Supabase project dashboard
2. Click on "SQL Editor" in the left sidebar
3. Click "New query"
4. Paste the SQL code
5. Click "Run"

### 2. Table Structure

```
contacts
├── id (bigserial, primary key)
├── name (text, not null)
├── email (text, not null)
├── phone (text, nullable)
├── service (text, nullable)
├── message (text, not null)
├── status (text, default: 'new')
│   └── Options: 'new', 'read', 'replied', 'unread'
├── ip_address (text, nullable)
├── user_agent (text, nullable)
├── created_at (timestamptz, default: NOW())
└── updated_at (timestamptz, auto-updated)
```

### 3. Security (Row Level Security)

The table has RLS enabled with the following policies:

- ✅ **Anyone can INSERT** - Public contact form can submit
- ✅ **Authenticated users can SELECT** - Admin dashboard can view
- ✅ **Authenticated users can UPDATE** - Admin can mark as read/replied
- ✅ **Authenticated users can DELETE** - Admin can delete messages

### 4. Indexes

For optimal performance, the following indexes are created:

- `idx_contacts_created_at` - For sorting by date
- `idx_contacts_status` - For filtering by status
- `idx_contacts_email` - For searching by email

### 5. How It Works

#### Contact Form Flow:

```
User fills form → EmailJS sends email → API saves to Supabase → Admin sees in dashboard
```

#### Files Involved:

- **Form**: `src/components/Contact/ContactForm.js`
- **API**: `src/app/api/contact/route.js`
- **Admin**: `src/app/admin/contacts/page.js`

### 6. Testing

1. **Submit a test contact**:
   - Go to your website contact form
   - Fill in the form
   - Submit

2. **Check Supabase**:
   - Go to Supabase Dashboard
   - Click "Table Editor"
   - Select "contacts" table
   - You should see your submission

3. **Check Admin Dashboard**:
   - Go to `/admin/contacts`
   - You should see the message appear

### 7. Environment Variables Required

Make sure you have these in your `.env.local`:

```env
# Supabase
NEXT_PUBLIC_SUPABASE_URL=your_supabase_url
NEXT_PUBLIC_SUPABASE_ANON_KEY=your_anon_key
SUPABASE_SERVICE_ROLE_KEY=your_service_role_key

# Email (Resend)
RESEND_API_KEY=your_resend_api_key
EMAIL_FROM=your_verified_email@domain.com
EMAIL_TO=baolongscrap@gmail.com

# EmailJS (for client-side)
NEXT_PUBLIC_EMAILJS_SERVICE_ID=your_service_id
NEXT_PUBLIC_EMAILJS_TEMPLATE_ID=your_template_id
NEXT_PUBLIC_EMAILJS_PUBLIC_KEY=your_public_key
```

### 8. Troubleshooting

**Messages not appearing in admin?**

- Check Supabase Table Editor to see if data is being saved
- Check browser console for errors
- Verify RLS policies are enabled
- Make sure you're authenticated in admin dashboard

**Can't submit form?**

- Check API route is working: `/api/contact`
- Check Supabase connection
- Check RLS policy allows anonymous INSERT
- Check browser console for errors

**Email sent but not saved to database?**

- Check Supabase service role key
- Check table name is correct: `contacts`
- Check column names match in API route
- Check RLS policies

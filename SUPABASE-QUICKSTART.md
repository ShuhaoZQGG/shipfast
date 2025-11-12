# Supabase Quick Start Guide

Get your ShipFast boilerplate running with Supabase in 5 minutes!

## Step 1: Create Supabase Project (2 minutes)

1. Go to [supabase.com](https://supabase.com)
2. Click "Start your project"
3. Sign in with GitHub (or create account)
4. Click "New project"
5. Fill in:
   - **Name**: `shipfast-prod` (or your choice)
   - **Database Password**: Generate a strong password (save it!)
   - **Region**: Choose closest to you
   - **Plan**: Free
6. Click "Create new project"
7. Wait ~2 minutes for provisioning ☕

## Step 2: Get Your Credentials (1 minute)

### Database URL

1. In Supabase dashboard, go to **Settings** (gear icon) → **Database**
2. Scroll to **Connection string**
3. Select **Connection pooling** → **Mode: Transaction**
4. Copy the URI (should look like this):
   ```
   postgresql://postgres.[ref]:[YOUR-PASSWORD]@aws-0-us-east-1.pooler.supabase.com:6543/postgres?pgbouncer=true
   ```
5. **Important**: Replace `[YOUR-PASSWORD]` with your actual database password!

### API Keys

1. Go to **Settings** → **API**
2. Copy these three values:
   - **Project URL** (e.g., `https://abcdefgh.supabase.co`)
   - **anon public** key
   - **service_role** key (secret - for server use only)

## Step 3: Update .env File (1 minute)

In your `.env` file, update these variables:

```env
# Set provider to Supabase
DATABASE_PROVIDER="supabase"

# Database URL (from Step 2)
DATABASE_URL="postgresql://postgres.[ref]:[password]@aws-0-us-east-1.pooler.supabase.com:6543/postgres?pgbouncer=true"

# Supabase API (from Step 2)
NEXT_PUBLIC_SUPABASE_URL="https://[your-ref].supabase.co"
NEXT_PUBLIC_SUPABASE_ANON_KEY="your-anon-public-key"
SUPABASE_SERVICE_ROLE_KEY="your-service-role-key"

# Keep all other variables (Stripe, Google OAuth, etc.) as they are
```

## Step 4: Set Up Database Tables (1 minute)

Run this command to create all tables:

```bash
npx prisma db push
```

You should see:
```
✔ Generated Prisma Client
The database is now in sync with your Prisma schema.
```

## Step 5: Start Your App!

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) 🎉

## Verify It's Working

1. **Check database tables**: Go to Supabase dashboard → **Table Editor**
   - You should see: `User`, `Account`, `Session`, `VerificationToken`

2. **Test sign-in**: Go to `/auth/signin`
   - Try Google OAuth or Magic Link
   - Check Supabase → **Table Editor** → **User** table
   - You should see your user created!

3. **Test Stripe** (optional):
   - Click a pricing plan
   - Complete checkout with test card: `4242 4242 4242 4242`
   - Check that `hasAccess` is updated in your User table

## Troubleshooting

### "Can't reach database server"
- ✅ Check your DATABASE_URL is correct
- ✅ Make sure you replaced `[YOUR-PASSWORD]` with actual password
- ✅ Verify the connection string includes `?pgbouncer=true`

### "P1001: Can't reach database"
- ✅ Wait a few minutes - Supabase might still be setting up
- ✅ Check your internet connection
- ✅ Try pinging your database from Supabase dashboard → SQL Editor

### Tables not created
```bash
# Force regenerate Prisma Client
npx prisma generate

# Try pushing again
npx prisma db push
```

### "Prisma Client not found"
```bash
npm install
npx prisma generate
```

## Next Steps

### View Your Data
```bash
# Open Prisma Studio (database GUI)
npx prisma studio
```

Or use Supabase's built-in Table Editor!

### Enable Row Level Security (Production)

For production, enable RLS in Supabase:

1. Go to **Authentication** → **Policies**
2. Enable RLS on tables:
   ```sql
   ALTER TABLE "User" ENABLE ROW LEVEL SECURITY;
   ALTER TABLE "Account" ENABLE ROW LEVEL SECURITY;
   ALTER TABLE "Session" ENABLE ROW LEVEL SECURITY;
   ```
3. Create policies as needed

### Set Up Backups

Supabase Pro plan includes:
- Daily automatic backups
- Point-in-time recovery
- High availability

Free tier: Manual backups via Supabase dashboard

### Monitor Usage

Check your usage at: **Settings** → **Usage**

Free tier limits:
- 500MB database
- 1GB file storage
- 2GB bandwidth
- 50,000 monthly active users

## Useful Commands

```bash
# View your database schema
npx prisma studio

# Create a migration (for version control)
npx prisma migrate dev --name init

# Apply migrations in production
npx prisma migrate deploy

# Reset database (⚠️ deletes all data!)
npx prisma migrate reset

# Generate Prisma types
npx prisma generate

# Format your schema file
npx prisma format
```

## Benefits You Now Have

- ✅ PostgreSQL database (production-ready)
- ✅ Built-in backups (Pro plan)
- ✅ Database GUI (Table Editor)
- ✅ SQL Editor for custom queries
- ✅ Real-time capabilities (optional)
- ✅ File storage (optional)
- ✅ Edge Functions (optional)
- ✅ Automatic API generation

## Need More Help?

- 📚 [Full Supabase Setup Guide](./scripts/setup-supabase.md)
- 📚 [Supabase Documentation](https://supabase.com/docs)
- 📚 [Prisma Documentation](https://www.prisma.io/docs)
- 💬 [ShipFast Support](#)

## Switching from MongoDB?

Already using MongoDB and want to switch?

1. Update `.env` with Supabase credentials (see Step 3)
2. Change `DATABASE_PROVIDER="supabase"`
3. Run `npx prisma db push`
4. Migrate your data (write a script or manual)
5. Restart dev server

That's it! You're now using Supabase! 🚀

# Setting Up Supabase

This guide will help you set up Supabase as your database for the ShipFast boilerplate.

## Step 1: Create a Supabase Project

1. Go to [Supabase](https://supabase.com)
2. Sign in or create an account
3. Click "New Project"
4. Fill in your project details:
   - **Name**: Your project name (e.g., "shipfast-production")
   - **Database Password**: A strong password (save this!)
   - **Region**: Choose closest to your users
   - **Plan**: Free tier works great to start
5. Click "Create new project"
6. Wait for your database to be provisioned (~2 minutes)

## Step 2: Get Your Connection Strings

1. In your Supabase project dashboard, go to **Settings** → **Database**
2. Find the **Connection string** section
3. Copy the **Connection pooling** URI (for Prisma)
4. It will look like:
   \`\`\`
   postgresql://postgres.[project-ref]:[password]@aws-0-[region].pooler.supabase.com:6543/postgres?pgbouncer=true
   \`\`\`
5. For **direct connection** (migrations), use the **Connection string** URI:
   \`\`\`
   postgresql://postgres.[project-ref]:[password]@db.[project-ref].supabase.co:5432/postgres
   \`\`\`

## Step 3: Get Your API Keys

1. Go to **Settings** → **API**
2. Copy the following:
   - **Project URL** (e.g., \`https://[project-ref].supabase.co\`)
   - **anon public** key
   - **service_role** key (keep this secret!)

## Step 4: Update Environment Variables

Add these to your \`.env\` file:

\`\`\`env
# Set to 'supabase' to use Supabase instead of MongoDB
DATABASE_PROVIDER="supabase"

# Supabase Database URL for Prisma
# Use the connection pooling URL from Step 2
DATABASE_URL="postgresql://postgres.[project-ref]:[password]@aws-0-[region].pooler.supabase.com:6543/postgres?pgbouncer=true"

# For running migrations, use the direct connection URL
DIRECT_URL="postgresql://postgres.[project-ref]:[password]@db.[project-ref].supabase.co:5432/postgres"

# Supabase API URLs and Keys
NEXT_PUBLIC_SUPABASE_URL="https://[project-ref].supabase.co"
NEXT_PUBLIC_SUPABASE_ANON_KEY="your-anon-key"
SUPABASE_SERVICE_ROLE_KEY="your-service-role-key"
\`\`\`

## Step 5: Run Prisma Migrations

Install dependencies if you haven't:

\`\`\`bash
npm install
\`\`\`

Generate Prisma Client:

\`\`\`bash
npx prisma generate
\`\`\`

Push the schema to your database:

\`\`\`bash
npx prisma db push
\`\`\`

Or run migrations:

\`\`\`bash
npx prisma migrate deploy
\`\`\`

## Step 6: Verify Setup

Check that everything is working:

\`\`\`bash
npx prisma studio
\`\`\`

This will open Prisma Studio in your browser where you can view your database tables.

## Step 7: Enable Row Level Security (Optional but Recommended)

For production, enable RLS in Supabase:

1. Go to **Authentication** → **Policies**
2. Create policies for your tables
3. Or use Supabase's built-in auth integration

## Useful Commands

**Generate Prisma Client:**
\`\`\`bash
npx prisma generate
\`\`\`

**View your database in the browser:**
\`\`\`bash
npx prisma studio
\`\`\`

**Create a new migration:**
\`\`\`bash
npx prisma migrate dev --name your_migration_name
\`\`\`

**Apply migrations in production:**
\`\`\`bash
npx prisma migrate deploy
\`\`\`

**Reset database (⚠️ WARNING: Deletes all data):**
\`\`\`bash
npx prisma migrate reset
\`\`\`

## Switching from MongoDB to Supabase

If you're switching from MongoDB:

1. Set \`DATABASE_PROVIDER="supabase"\` in your \`.env\`
2. Add all Supabase environment variables
3. Run \`npx prisma db push\`
4. Restart your development server

The app will now use Supabase instead of MongoDB!

## Production Deployment

When deploying to Vercel or other platforms:

1. Add all environment variables to your deployment platform
2. Make sure to use the **connection pooling** URL for \`DATABASE_URL\`
3. Run migrations: \`npx prisma migrate deploy\` in your build command
4. Or use \`npx prisma db push\` if you don't want to manage migrations

## Troubleshooting

**"Can't reach database server"**
- Check your connection string
- Verify the password is correct
- Make sure your IP is allowed (Supabase allows all by default)

**"Relation does not exist"**
- Run \`npx prisma db push\` to create tables
- Or run \`npx prisma migrate deploy\`

**"Connection pool exhausted"**
- Increase the pool size in Supabase dashboard
- Or upgrade your plan for more connections

## Benefits of Using Supabase

- ✅ Free tier with generous limits
- ✅ PostgreSQL database (more powerful than MongoDB for some use cases)
- ✅ Built-in authentication (optional, we use NextAuth)
- ✅ Real-time subscriptions
- ✅ Storage for files
- ✅ Edge functions
- ✅ Auto-generated REST API
- ✅ Database backups
- ✅ Easy scaling

## Next Steps

- Set up database backups
- Configure Row Level Security policies
- Monitor your database usage in Supabase dashboard
- Consider adding database indexes for better performance

Happy shipping! 🚀

# Quick Start Guide

Get your ShipFast boilerplate running in 5 minutes!

## Step 1: Install Dependencies

```bash
npm install
```

This will install all required packages including Next.js, Tailwind CSS, Stripe, NextAuth, and more.

## Step 2: Choose Your Database

### Option A: MongoDB (Quick Start)

```bash
# Install MongoDB (macOS)
brew install mongodb-community
brew services start mongodb-community

# Or use MongoDB Atlas (cloud) - get connection string from atlas.mongodb.com
```

Update `.env`:
```env
DATABASE_PROVIDER="mongodb"
DATABASE_URL="mongodb://localhost:27017/shipfast"
```

### Option B: Supabase (Recommended for Production)

1. Create project at [supabase.com](https://supabase.com)
2. Get connection string from Settings → Database
3. Update `.env`:

```env
DATABASE_PROVIDER="supabase"
DATABASE_URL="postgresql://postgres.[ref]:[password]@..."
NEXT_PUBLIC_SUPABASE_URL="https://[ref].supabase.co"
NEXT_PUBLIC_SUPABASE_ANON_KEY="your-anon-key"
```

4. Run migrations:
```bash
npx prisma db push
```

📚 **Detailed guide**: [SUPABASE-QUICKSTART.md](./SUPABASE-QUICKSTART.md)

## Step 3: Set Up Environment Variables

```bash
# Copy example file
cp .env.example .env
```

Edit `.env` and add:

**Required:**
- `DATABASE_PROVIDER` - "mongodb" or "supabase"
- `DATABASE_URL` - Your database connection string
- `NEXTAUTH_SECRET` - Generate with: `openssl rand -base64 32`
- `NEXTAUTH_URL` - http://localhost:3000

**For Google OAuth:**
- `GOOGLE_CLIENT_ID` - From Google Cloud Console
- `GOOGLE_CLIENT_SECRET` - From Google Cloud Console

**For Stripe:**
- `NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY` - From Stripe Dashboard
- `STRIPE_SECRET_KEY` - From Stripe Dashboard
- `STRIPE_WEBHOOK_SECRET` - From Stripe CLI or Dashboard
- `STRIPE_PRICE_ID_STARTER` - Your Starter plan price ID
- `STRIPE_PRICE_ID_PRO` - Your Pro plan price ID

**For Email:**
- `EMAIL_SERVER_PASSWORD` - Your Resend API key
- `EMAIL_FROM` - Your sender email

## Step 4: Run Development Server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) 🎉

## What You'll See

✅ Beautiful landing page with hero, features, pricing, testimonials, FAQ
✅ Authentication pages (sign in with Google or Magic Link)
✅ User dashboard (after signing in)
✅ Blog with sample posts
✅ Fully responsive design

## Testing the App

### Test Authentication

1. Go to `/auth/signin`
2. Click "Continue with Google" or enter email for magic link
3. After signing in, you'll be redirected to `/dashboard`

### Test Stripe Payments (Test Mode)

1. Go to home page and click a pricing plan
2. Use test card: `4242 4242 4242 4242`
3. Any future expiry date, any 3-digit CVC
4. Complete checkout
5. Check your dashboard - `hasAccess` should be true

### Test Webhooks Locally

```bash
# Install Stripe CLI
brew install stripe/stripe-cli/stripe

# Login
stripe login

# Forward webhooks to local server
stripe listen --forward-to localhost:3000/api/stripe/webhook
```

## Common Issues

### "Can't connect to database"

**MongoDB:**
- Make sure MongoDB is running: `brew services list`
- Check connection string in `.env`

**Supabase:**
- Verify connection string is correct
- Make sure you ran `npx prisma db push`

### "Module not found" errors

```bash
npm install
```

### Port 3000 already in use

```bash
# Kill process on port 3000
npx kill-port 3000

# Or use different port
PORT=3001 npm run dev
```

### Tailwind styles not working

```bash
# Clear Next.js cache
rm -rf .next
npm run dev
```

## Project Structure

```
├── app/                    # Next.js 14 App Router
│   ├── api/               # API routes (auth, Stripe)
│   ├── auth/              # Auth pages
│   ├── blog/              # Blog pages
│   ├── dashboard/         # User dashboard
│   └── page.tsx           # Landing page
├── components/            # React components
│   ├── landing/          # Landing page sections
│   ├── layout/           # Header, Footer
│   └── dashboard/        # Dashboard components
├── lib/                   # Utilities
│   ├── auth.ts           # NextAuth config
│   ├── stripe.ts         # Stripe setup
│   ├── db.ts             # Database abstraction
│   └── email.ts          # Email utilities
├── models/               # MongoDB models (if using MongoDB)
├── prisma/               # Prisma schema & migrations (if using Supabase)
└── .env                  # Your environment variables
```

## Next Steps

1. **Customize branding:**
   - Update colors in `tailwind.config.ts`
   - Edit content in `components/landing/`
   - Update metadata in `app/layout.tsx`

2. **Set up services:**
   - [Google OAuth Setup](./SETUP.md#setting-up-google-oauth)
   - [Stripe Setup](./SETUP.md#setting-up-stripe)
   - [Email Setup](./SETUP.md#setting-up-email-resend)

3. **Add your features:**
   - Create new pages in `app/`
   - Add components to `components/`
   - Build API routes in `app/api/`

4. **Deploy:**
   - Push to GitHub
   - Import to Vercel
   - Add environment variables
   - Deploy!

## Documentation

- 📚 [Full README](./README.md)
- 📚 [Setup Guide](./SETUP.md)
- 📚 [Supabase Quick Start](./SUPABASE-QUICKSTART.md)
- 📚 [Database Comparison](./DATABASE-COMPARISON.md)
- 📚 [Feature List](./FEATURES.md)

## Get Help

- Check existing docs first
- Review error messages carefully
- Search GitHub issues
- Ask in Discord community

## Ready to Ship! 🚀

You now have a production-ready SaaS boilerplate. Start building your unique features and ship your startup fast!

---

Made with ❤️ using ShipFast Boilerplate

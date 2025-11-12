# ShipFast Boilerplate 🚀

A production-ready Next.js 14 boilerplate to ship your startup in days, not weeks. Built with TypeScript, Tailwind CSS, NextAuth, Stripe, and everything you need to launch fast.

## ✨ Features

- ⚡ **Next.js 14** with App Router and TypeScript
- 🔐 **Authentication** - Google OAuth & Magic Links with NextAuth
- 💳 **Stripe Payments** - Complete subscription handling with webhooks
- 📧 **Email Integration** - Transactional emails with Resend
- 🗄️ **Database Choice** - MongoDB OR Supabase (PostgreSQL) - you choose!
- 🎨 **Beautiful UI** - Tailwind CSS + daisyUI components
- 🚀 **SEO Optimized** - Meta tags, sitemaps, and blog functionality
- 📱 **Fully Responsive** - Mobile-first design
- 🔒 **Protected Routes** - Middleware and API route protection
- 📝 **Blog System** - Built-in blog with sample posts
- 💼 **User Dashboard** - Complete account management

## 🗄️ Database Options

This boilerplate supports **both MongoDB and Supabase (PostgreSQL)**. Choose the one you prefer:

- **MongoDB**: Great for flexible schema, easy to get started
- **Supabase**: PostgreSQL + built-in auth, real-time, storage, and more

Simply set `DATABASE_PROVIDER` in your `.env` file to either `"mongodb"` or `"supabase"`.

📚 **Not sure which to choose?** Read the [Database Comparison Guide](./DATABASE-COMPARISON.md)
⚡ **Want to use Supabase?** Check out the [Supabase Quick Start](./SUPABASE-QUICKSTART.md) (5 minutes!)

## 🏃‍♂️ Quick Start

### Prerequisites

- Node.js 18+ installed
- Database: **MongoDB** (local/Atlas) OR **Supabase** account
- Stripe account
- Google OAuth credentials
- Resend account for emails

### 1. Clone and Install

\`\`\`bash
git clone <your-repo-url>
cd ShipFast
npm install
\`\`\`

### 2. Environment Setup

Copy \`.env.example\` to \`.env\` and fill in your credentials:

\`\`\`bash
cp .env.example .env
\`\`\`

Required environment variables:

\`\`\`env
# Database Provider - Choose 'mongodb' or 'supabase'
DATABASE_PROVIDER="mongodb"

# If using MongoDB:
DATABASE_URL="mongodb://localhost:27017/shipfast"

# If using Supabase (uncomment and fill in):
# DATABASE_URL="postgresql://postgres.[ref]:[password]@[region].pooler.supabase.com:6543/postgres?pgbouncer=true"
# NEXT_PUBLIC_SUPABASE_URL="https://[ref].supabase.co"
# NEXT_PUBLIC_SUPABASE_ANON_KEY="your-anon-key"

# NextAuth
NEXTAUTH_URL="http://localhost:3000"
NEXTAUTH_SECRET="your-secret-key-here"

# Google OAuth
GOOGLE_CLIENT_ID="your-google-client-id"
GOOGLE_CLIENT_SECRET="your-google-client-secret"

# Email
EMAIL_SERVER_PASSWORD="your-resend-api-key"
EMAIL_FROM="noreply@yourdomain.com"

# Stripe
NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY="pk_test_..."
STRIPE_SECRET_KEY="sk_test_..."
STRIPE_WEBHOOK_SECRET="whsec_..."
STRIPE_PRICE_ID_STARTER="price_..."
STRIPE_PRICE_ID_PRO="price_..."
\`\`\`

### 3. Run Development Server

\`\`\`bash
npm run dev
\`\`\`

Open [http://localhost:3000](http://localhost:3000) in your browser.

## 🔧 Configuration Guide

### Setting Up Google OAuth

1. Go to [Google Cloud Console](https://console.cloud.google.com/)
2. Create a new project
3. Enable Google+ API
4. Create OAuth 2.0 credentials
5. Add authorized redirect URI: \`http://localhost:3000/api/auth/callback/google\`
6. Copy Client ID and Client Secret to \`.env\`

### Setting Up Stripe

1. Create a [Stripe account](https://stripe.com)
2. Get your API keys from the Dashboard
3. Create products and prices
4. Copy price IDs to \`.env\`
5. Set up webhook endpoint: \`/api/stripe/webhook\`
6. Add webhook signing secret to \`.env\`

**Test the webhook locally:**

\`\`\`bash
stripe listen --forward-to localhost:3000/api/stripe/webhook
\`\`\`

### Setting Up Email (Resend)

1. Create a [Resend account](https://resend.com)
2. Get your API key
3. Add your domain and verify DNS records
4. Copy API key to \`.env\` as \`EMAIL_SERVER_PASSWORD\`

### Setting Up Your Database

Choose **MongoDB** OR **Supabase** - the boilerplate works with both!

#### Option A: MongoDB

**Local MongoDB:**
\`\`\`bash
# Install MongoDB locally
brew install mongodb-community  # macOS
# or follow instructions for your OS

# Start MongoDB
brew services start mongodb-community

# Set in .env:
DATABASE_PROVIDER="mongodb"
DATABASE_URL="mongodb://localhost:27017/shipfast"
\`\`\`

**MongoDB Atlas (Cloud):**
1. Create a [MongoDB Atlas](https://www.mongodb.com/cloud/atlas) account
2. Create a free cluster
3. Get your connection string
4. Update \`DATABASE_URL\` in \`.env\`

#### Option B: Supabase (PostgreSQL)

**Recommended if you want:**
- PostgreSQL database
- Built-in authentication (optional)
- Real-time subscriptions
- File storage
- Auto-generated REST API

**Setup:**
\`\`\`bash
# 1. Create account at https://supabase.com
# 2. Create a new project
# 3. Get your connection string from Settings → Database
# 4. Set in .env:
DATABASE_PROVIDER="supabase"
DATABASE_URL="postgresql://postgres.[ref]:[password]@[region].pooler.supabase.com:6543/postgres?pgbouncer=true"
NEXT_PUBLIC_SUPABASE_URL="https://[ref].supabase.co"
NEXT_PUBLIC_SUPABASE_ANON_KEY="your-anon-key"

# 5. Run Prisma migrations:
npx prisma db push
\`\`\`

**📚 Detailed Supabase Setup:** See [scripts/setup-supabase.md](scripts/setup-supabase.md) for step-by-step instructions.

## 📁 Project Structure

\`\`\`
├── app/
│   ├── api/
│   │   ├── auth/          # NextAuth endpoints
│   │   └── stripe/        # Stripe checkout & webhooks
│   ├── auth/              # Auth pages (signin, error, verify)
│   ├── blog/              # Blog pages
│   ├── dashboard/         # Protected dashboard
│   ├── layout.tsx         # Root layout
│   └── page.tsx           # Landing page
├── components/
│   ├── dashboard/         # Dashboard components
│   ├── landing/           # Landing page sections
│   └── layout/            # Header, Footer
├── lib/
│   ├── auth.ts            # NextAuth configuration
│   ├── email.ts           # Email utilities
│   ├── mongodb.ts         # Database connection
│   └── stripe.ts          # Stripe utilities
├── models/
│   └── User.ts            # User model
├── types/
│   └── next-auth.d.ts     # Type definitions
└── middleware.ts          # Route protection
\`\`\`

## 🚀 Deployment

### Deploy to Vercel

1. Push your code to GitHub
2. Import project in [Vercel](https://vercel.com)
3. Add all environment variables
4. Deploy!

\`\`\`bash
# Or use Vercel CLI
npm i -g vercel
vercel
\`\`\`

### Post-Deployment

1. Update \`NEXTAUTH_URL\` to your production domain
2. Update OAuth redirect URIs
3. Update Stripe webhook endpoint
4. Test all functionality in production

## 📝 Customization

### Branding

1. Update app name in \`package.json\`
2. Update metadata in \`app/layout.tsx\`
3. Update colors in \`tailwind.config.ts\`
4. Replace logo and favicon

### Adding Features

- **Database Models**: Add to \`models/\` directory
- **API Routes**: Add to \`app/api/\` directory
- **Pages**: Add to \`app/\` directory
- **Components**: Add to \`components/\` directory

### Styling

This project uses Tailwind CSS with daisyUI. Customize in:
- \`tailwind.config.ts\` - Theme configuration
- \`app/globals.css\` - Global styles
- Component files - Component-specific styles

## 🧪 Testing Payments

Use Stripe test cards:

- Success: \`4242 4242 4242 4242\`
- Decline: \`4000 0000 0000 0002\`
- 3D Secure: \`4000 0025 0000 3155\`

Use any future expiry date and any 3-digit CVC.

## 📚 Learn More

- [Next.js Documentation](https://nextjs.org/docs)
- [NextAuth.js Documentation](https://next-auth.js.org)
- [Stripe Documentation](https://stripe.com/docs)
- [Tailwind CSS Documentation](https://tailwindcss.com/docs)
- [MongoDB Documentation](https://docs.mongodb.com)

## 🤝 Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

## 📄 License

MIT License - feel free to use this for personal or commercial projects.

## 💬 Support

- 📧 Email: support@shipfast.com
- 💬 Discord: [Join our community](#)
- 🐦 Twitter: [@shipfast](#)

## 🎉 Credits

Built with ❤️ by indie makers, for indie makers.

---

**Ready to ship?** Get started now and launch your startup in days! 🚀

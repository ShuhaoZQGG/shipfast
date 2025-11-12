# Setup Guide

This guide will walk you through setting up the ShipFast boilerplate step by step.

## Step 1: Install Dependencies

\`\`\`bash
npm install
\`\`\`

## Step 2: Set Up Environment Variables

Create a \`.env\` file in the root directory:

\`\`\`bash
cp .env.example .env
\`\`\`

### Generate NextAuth Secret

\`\`\`bash
openssl rand -base64 32
\`\`\`

Copy the output and set it as \`NEXTAUTH_SECRET\` in your \`.env\` file.

## Step 3: Set Up MongoDB

### Option A: Local MongoDB

\`\`\`bash
# macOS
brew install mongodb-community
brew services start mongodb-community

# Your DATABASE_URL will be:
DATABASE_URL="mongodb://localhost:27017/shipfast"
\`\`\`

### Option B: MongoDB Atlas (Recommended)

1. Go to [MongoDB Atlas](https://www.mongodb.com/cloud/atlas)
2. Create a free account
3. Create a new cluster (free tier available)
4. Click "Connect" → "Connect your application"
5. Copy the connection string
6. Replace \`<password>\` with your database password
7. Add it to your \`.env\` file

Example:
\`\`\`
DATABASE_URL="mongodb+srv://username:password@cluster0.xxxxx.mongodb.net/shipfast?retryWrites=true&w=majority"
\`\`\`

## Step 4: Set Up Google OAuth

1. Go to [Google Cloud Console](https://console.cloud.google.com/)
2. Create a new project or select an existing one
3. Navigate to "APIs & Services" → "Credentials"
4. Click "Create Credentials" → "OAuth client ID"
5. Choose "Web application"
6. Add authorized redirect URI:
   - Development: \`http://localhost:3000/api/auth/callback/google\`
   - Production: \`https://yourdomain.com/api/auth/callback/google\`
7. Copy the Client ID and Client Secret to your \`.env\` file

## Step 5: Set Up Stripe

1. Create a [Stripe account](https://stripe.com)
2. Go to [Dashboard](https://dashboard.stripe.com/test/apikeys)
3. Copy your **Publishable key** and **Secret key**
4. Add them to your \`.env\` file

### Create Products

1. Go to "Products" in Stripe Dashboard
2. Click "Add product"
3. Create your pricing tiers (e.g., Starter, Pro)
4. Copy the price IDs (starts with \`price_\`)
5. Add them to your \`.env\` file

### Set Up Webhooks (Local Development)

Install Stripe CLI:

\`\`\`bash
# macOS
brew install stripe/stripe-cli/stripe

# Login
stripe login
\`\`\`

In a separate terminal, run:

\`\`\`bash
stripe listen --forward-to localhost:3000/api/stripe/webhook
\`\`\`

Copy the webhook signing secret (starts with \`whsec_\`) to your \`.env\` file.

### Set Up Webhooks (Production)

1. Go to "Developers" → "Webhooks" in Stripe Dashboard
2. Click "Add endpoint"
3. Enter your webhook URL: \`https://yourdomain.com/api/stripe/webhook\`
4. Select events to listen for:
   - \`checkout.session.completed\`
   - \`customer.subscription.created\`
   - \`customer.subscription.updated\`
   - \`customer.subscription.deleted\`
   - \`invoice.paid\`
   - \`invoice.payment_failed\`
5. Copy the signing secret to your production environment variables

## Step 6: Set Up Email (Resend)

1. Create a [Resend account](https://resend.com)
2. Go to "API Keys"
3. Create a new API key
4. Add it as \`EMAIL_SERVER_PASSWORD\` in your \`.env\` file

### Add Your Domain (Production)

1. Go to "Domains" in Resend
2. Click "Add Domain"
3. Add your domain
4. Follow DNS verification instructions
5. Wait for verification (usually a few minutes)

For development, you can use the default \`onboarding@resend.dev\` email.

## Step 7: Run the Development Server

\`\`\`bash
npm run dev
\`\`\`

Open [http://localhost:3000](http://localhost:3000) in your browser.

## Step 8: Test Everything

### Test Authentication

1. Go to \`/auth/signin\`
2. Try signing in with Google
3. Try magic link authentication

### Test Stripe Checkout

1. Go to home page
2. Click on a pricing plan
3. Use test card: \`4242 4242 4242 4242\`
4. Complete checkout
5. Check your Stripe Dashboard for the payment

### Test Webhooks

1. Make a test purchase
2. Check the terminal where your app is running
3. You should see webhook events being received
4. Check your database - user should have \`hasAccess: true\`

## Troubleshooting

### MongoDB Connection Issues

- Make sure MongoDB is running (for local setup)
- Check your connection string format
- Verify network access in MongoDB Atlas (allow your IP)
- Check username and password are correct

### OAuth Issues

- Verify redirect URIs match exactly
- Check that OAuth consent screen is configured
- Make sure \`NEXTAUTH_URL\` is correct

### Stripe Issues

- Use test mode API keys (start with \`pk_test_\` and \`sk_test_\`)
- Make sure webhook endpoint is accessible
- Check webhook signing secret is correct
- Verify events are being sent in Stripe Dashboard

### Email Issues

- Verify Resend API key is correct
- Check domain verification status
- For production, make sure DNS records are set

## Next Steps

1. Customize the branding (colors, logo, text)
2. Add your own features
3. Deploy to Vercel
4. Update environment variables in production
5. Test everything in production
6. Launch! 🚀

## Need Help?

- Check the [README.md](./README.md) for more information
- Join our Discord community
- Email us at support@shipfast.com

Happy shipping! 🎉

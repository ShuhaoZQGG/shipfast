# Troubleshooting Guide

Common issues and solutions for ShipFast Boilerplate.

## Database Issues

### "MongoParseError: Invalid scheme" when using Supabase

**Problem:**
```
MongoParseError: Invalid scheme, expected connection string to start with "mongodb://" or "mongodb+srv://"
```

**Cause:** You set `DATABASE_PROVIDER="supabase"` but the app is trying to connect to MongoDB.

**Solution:** ✅ Already fixed in the latest version!

The boilerplate now correctly detects the `DATABASE_PROVIDER` and only initializes the appropriate database client.

**Verify your .env:**
```env
DATABASE_PROVIDER="supabase"
DATABASE_URL="postgresql://postgres.[ref]:[password]@aws-0-[region].pooler.supabase.com:6543/postgres?pgbouncer=true"
NEXT_PUBLIC_SUPABASE_URL="https://[ref].supabase.co"
NEXT_PUBLIC_SUPABASE_ANON_KEY="your-anon-key"
```

**Make sure to:**
1. Set `DATABASE_PROVIDER="supabase"` (not "mongodb")
2. Use PostgreSQL connection string (starts with `postgresql://`)
3. Run `npx prisma db push` to create tables

### Can't Connect to MongoDB

**Symptoms:**
- Error: "MongoNetworkError: connect ECONNREFUSED"
- App won't start

**Solutions:**

**Check MongoDB is running:**
```bash
# macOS
brew services list
brew services start mongodb-community

# Windows
net start MongoDB

# Linux
sudo systemctl status mongod
sudo systemctl start mongod
```

**Check connection string:**
```env
# Local MongoDB
DATABASE_URL="mongodb://localhost:27017/shipfast"

# MongoDB Atlas
DATABASE_URL="mongodb+srv://username:password@cluster.mongodb.net/shipfast?retryWrites=true&w=majority"
```

**Test connection:**
```bash
# Using mongosh
mongosh "mongodb://localhost:27017/shipfast"
```

### Can't Connect to Supabase

**Symptoms:**
- Error: "Can't reach database server"
- Prisma errors

**Solutions:**

**1. Check connection string format:**
```env
# Should look like this:
DATABASE_URL="postgresql://postgres.[PROJECT-REF]:[YOUR-PASSWORD]@aws-0-[region].pooler.supabase.com:6543/postgres?pgbouncer=true"
```

**2. Verify password:**
- Make sure you replaced `[YOUR-PASSWORD]` with your actual database password
- Password should NOT contain special characters that need URL encoding
- If it does, encode them or generate a new simpler password

**3. Check Supabase project status:**
- Go to your Supabase dashboard
- Make sure project is active (not paused)
- Check database is ready (Settings → Database)

**4. Run migrations:**
```bash
npx prisma db push
```

**5. Test with Prisma Studio:**
```bash
npx prisma studio
```

## Build Errors

### "Module not found" Errors

**Problem:**
```
Module not found: Can't resolve '@auth/mongodb-adapter'
```

**Solution:**
```bash
# Clean install
rm -rf node_modules package-lock.json
npm install
```

### Tailwind CSS Compilation Errors

**Problem:**
```
The `border-border` class does not exist
```

**Solution:** ✅ Already fixed in the latest version!

If you still see CSS errors:
```bash
# Clear Next.js cache
rm -rf .next
npm run dev
```

### TypeScript Errors

**Problem:**
```
Cannot find module '@/lib/something'
```

**Solution:**
```bash
# Regenerate TypeScript types
rm -rf .next
npm run dev
```

## Authentication Issues

### Google OAuth Not Working

**Checklist:**
1. ✅ Google Client ID and Secret are correct
2. ✅ Authorized redirect URI is set: `http://localhost:3000/api/auth/callback/google`
3. ✅ For production: Add `https://yourdomain.com/api/auth/callback/google`
4. ✅ OAuth consent screen is configured
5. ✅ Google+ API is enabled (legacy, but sometimes needed)

**Test:**
```bash
# Check env vars are loaded
echo $GOOGLE_CLIENT_ID
echo $GOOGLE_CLIENT_SECRET
```

### Magic Link Not Sending

**Checklist:**
1. ✅ Resend API key is correct
2. ✅ Email sender is verified in Resend
3. ✅ DNS records are set up (for custom domain)
4. ✅ Check spam folder

**Debug:**
```bash
# Check Resend logs at https://resend.com/emails
```

**Test email manually:**
```typescript
// Create test file: test-email.ts
import { Resend } from 'resend';

const resend = new Resend('your-api-key');

resend.emails.send({
  from: 'noreply@yourdomain.com',
  to: 'test@example.com',
  subject: 'Test',
  html: '<p>Test email</p>'
}).then(console.log).catch(console.error);
```

## Stripe Issues

### Webhooks Not Working Locally

**Problem:** Payments succeed but user doesn't get access

**Solution:** Use Stripe CLI

```bash
# Install Stripe CLI
brew install stripe/stripe-cli/stripe

# Login
stripe login

# Forward webhooks
stripe listen --forward-to localhost:3000/api/stripe/webhook

# Copy the webhook signing secret to .env
STRIPE_WEBHOOK_SECRET="whsec_..."
```

### Test Cards Not Working

**Use these test cards:**
- Success: `4242 4242 4242 4242`
- Decline: `4000 0000 0000 0002`
- 3D Secure: `4000 0025 0000 3155`

**Other info:**
- Expiry: Any future date
- CVC: Any 3 digits
- ZIP: Any 5 digits

### Customer Not Created

**Check:**
1. ✅ Stripe secret key is correct (starts with `sk_test_`)
2. ✅ Webhook endpoint is receiving events
3. ✅ Check Stripe Dashboard → Developers → Webhooks → Events

## Environment Variable Issues

### Variables Not Loading

**Problem:** `process.env.SOMETHING` is undefined

**Solutions:**

**1. Restart dev server:**
```bash
# Stop server (Ctrl+C)
npm run dev
```

**2. Check .env file location:**
- Must be in project root
- Named exactly `.env` (not `.env.local` for server-side vars)

**3. Check variable name:**
- Must start with `NEXT_PUBLIC_` for client-side access
- Server-side vars don't need prefix

**4. Check syntax:**
```env
# Correct
DATABASE_URL="mongodb://localhost:27017/shipfast"

# Wrong (no spaces around =)
DATABASE_URL = "mongodb://localhost:27017/shipfast"
```

## Port Already in Use

**Problem:**
```
Port 3000 is already in use
```

**Solutions:**

**Kill process on port:**
```bash
# Find and kill process
npx kill-port 3000

# Or use different port
PORT=3001 npm run dev
```

## Prisma Issues

### "Prisma Client not generated"

**Solution:**
```bash
npx prisma generate
```

### Migration Errors

**Problem:** Can't run migrations

**Solution:**
```bash
# Reset database (⚠️ deletes all data!)
npx prisma migrate reset

# Or push schema without migrations
npx prisma db push
```

## Performance Issues

### Slow Page Loads

**Check:**
1. Database connection (local MongoDB is faster for dev)
2. Image optimization (use Next.js Image component)
3. Clear `.next` cache

```bash
rm -rf .next
npm run dev
```

### Development Mode is Slow

**This is normal!** Next.js dev mode includes:
- Hot reloading
- Source maps
- Error overlays

Production build is much faster:
```bash
npm run build
npm start
```

## Deployment Issues

### Vercel Deployment Fails

**Check:**
1. ✅ All environment variables are set in Vercel
2. ✅ Build command is correct: `npm run build`
3. ✅ Database is accessible from Vercel (use connection pooling URL)
4. ✅ Prisma migrations run: Add `prisma generate` to build

**Build command for Vercel:**
```json
{
  "scripts": {
    "build": "prisma generate && next build"
  }
}
```

### Environment Variables Not Working in Production

**Make sure:**
1. All vars are added in deployment platform (Vercel/Netlify)
2. `NEXT_PUBLIC_` prefix for client-side vars
3. Redeploy after adding vars

## Getting More Help

### Debug Mode

Enable verbose logging:

```env
# Add to .env
DEBUG=*
NODE_ENV=development
```

### Check Logs

**Next.js:**
- Terminal output shows server errors
- Browser console shows client errors

**Database:**
- MongoDB: Check logs in MongoDB Atlas or local logs
- Supabase: Check Logs in Supabase dashboard

**Stripe:**
- Dashboard → Developers → Events
- Dashboard → Developers → Webhooks → Event logs

### Still Stuck?

1. Check existing GitHub issues
2. Review the setup guides:
   - [QUICK-START.md](./QUICK-START.md)
   - [SETUP.md](./SETUP.md)
   - [SUPABASE-QUICKSTART.md](./SUPABASE-QUICKSTART.md)
3. Create a new GitHub issue with:
   - Error message
   - Steps to reproduce
   - Your configuration (without secrets!)
   - What you've tried

---

**Most issues can be solved by:**
1. Restarting the dev server
2. Running `npm install`
3. Clearing `.next` cache
4. Checking environment variables
5. Reading error messages carefully!

Happy debugging! 🐛✨

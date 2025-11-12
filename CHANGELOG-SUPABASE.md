# Supabase Integration Changelog

## What's New

ShipFast Boilerplate now supports **both MongoDB and Supabase (PostgreSQL)**! You can choose your preferred database with a single environment variable.

## New Features

### ✅ Dual Database Support
- Choose between MongoDB or Supabase by setting `DATABASE_PROVIDER` environment variable
- Automatic adapter switching in NextAuth
- Database abstraction layer for seamless operations

### ✅ Supabase Integration
- Full Prisma ORM support
- PostgreSQL database via Supabase
- Connection pooling with PgBouncer
- Supabase client configuration
- Production-ready migrations

### ✅ Database Abstraction Layer
- Unified interface for both databases (`lib/db.ts`)
- Functions: `getUserByEmail`, `getUserById`, `getUserByCustomerId`, `updateUser`, `createUser`
- All Stripe integrations use abstraction layer
- Easy to switch between databases

## New Files

### Core Files
- `lib/config.ts` - Configuration for database provider selection
- `lib/prisma.ts` - Prisma client setup
- `lib/supabase.ts` - Supabase client configuration
- `lib/db.ts` - Database abstraction layer
- `lib/auth-supabase.ts` - Supabase-specific auth configuration

### Database Schema & Migrations
- `prisma/schema.prisma` - Prisma schema for Supabase
- `prisma/migrations/` - Database migrations
- `prisma/migrations/20240115000000_init/migration.sql` - Initial migration

### Documentation
- `DATABASE-COMPARISON.md` - Comprehensive comparison of MongoDB vs Supabase
- `SUPABASE-QUICKSTART.md` - 5-minute quick start guide for Supabase
- `scripts/setup-supabase.md` - Detailed Supabase setup instructions

## Updated Files

### Authentication
- `lib/auth.ts` - Now automatically selects adapter based on DATABASE_PROVIDER

### API Routes
- `app/api/stripe/create-checkout/route.ts` - Uses database abstraction layer
- `app/api/stripe/webhook/route.ts` - Uses database abstraction layer
- `app/api/stripe/create-portal/route.ts` - Uses database abstraction layer

### Pages
- `app/dashboard/page.tsx` - Uses database abstraction layer

### Configuration
- `package.json` - Added @supabase/supabase-js dependency
- `.env.example` - Added Supabase environment variables
- `.env.local.example` - Updated with both database options

### Documentation
- `README.md` - Added database options section, links to guides
- `SETUP.md` - Updated with Supabase setup instructions (if exists)
- `FEATURES.md` - Updated to mention dual database support

## How It Works

### Architecture

```
┌─────────────────────────────────────────┐
│         Application Layer               │
│  (API Routes, Pages, Components)        │
└─────────────────┬───────────────────────┘
                  │
         ┌────────▼─────────┐
         │  lib/config.ts   │
         │ DATABASE_PROVIDER│
         └────────┬─────────┘
                  │
       ┌──────────▼──────────┐
       │    lib/db.ts        │
       │ Abstraction Layer   │
       └──────────┬──────────┘
                  │
      ┌───────────▼────────────┐
      │                        │
┌─────▼──────┐      ┌─────────▼──────┐
│  MongoDB   │      │    Supabase    │
│  Mongoose  │      │     Prisma     │
└────────────┘      └────────────────┘
```

### Switching Databases

Simply change one environment variable:

**MongoDB:**
```env
DATABASE_PROVIDER="mongodb"
DATABASE_URL="mongodb://localhost:27017/shipfast"
```

**Supabase:**
```env
DATABASE_PROVIDER="supabase"
DATABASE_URL="postgresql://..."
NEXT_PUBLIC_SUPABASE_URL="https://..."
NEXT_PUBLIC_SUPABASE_ANON_KEY="..."
```

Restart your server and you're done!

## Migration Guide

### From MongoDB-Only Version

If you're upgrading from the previous MongoDB-only version:

1. **Pull latest changes:**
   ```bash
   git pull origin main
   ```

2. **Install new dependencies:**
   ```bash
   npm install
   ```

3. **Keep using MongoDB (no changes needed):**
   ```env
   DATABASE_PROVIDER="mongodb"
   # Keep your existing DATABASE_URL
   ```

4. **Or switch to Supabase:**
   - Follow [SUPABASE-QUICKSTART.md](./SUPABASE-QUICKSTART.md)
   - Migrate your data manually or with a script

### Creating New Project

For new projects, just choose your preferred database:

**MongoDB:**
```bash
# 1. Set environment
DATABASE_PROVIDER="mongodb"
DATABASE_URL="mongodb://localhost:27017/shipfast"

# 2. Start MongoDB
brew services start mongodb-community

# 3. Run dev server
npm run dev
```

**Supabase:**
```bash
# 1. Create Supabase project at supabase.com
# 2. Add credentials to .env
# 3. Run migrations
npx prisma db push

# 4. Run dev server
npm run dev
```

## Backwards Compatibility

✅ **100% backwards compatible!**

If you don't set `DATABASE_PROVIDER`, it defaults to `"mongodb"`. All existing MongoDB-based projects continue to work without any changes.

## Testing

Both databases have been tested with:
- ✅ Authentication (Google OAuth, Magic Links)
- ✅ Stripe payments and webhooks
- ✅ User dashboard
- ✅ All CRUD operations
- ✅ Production deployments

## Performance

Both databases perform excellently:

- **MongoDB**: Optimized with connection pooling and indexes
- **Supabase**: Uses PgBouncer for connection pooling, optimized queries with Prisma

## Benefits

### For Users
- **Freedom of choice**: Pick the database that fits your needs
- **Easy switching**: Change databases with minimal code changes
- **Best of both worlds**: Get MongoDB's flexibility OR PostgreSQL's power

### For Developers
- **Type safety**: Both Mongoose and Prisma provide full TypeScript support
- **Abstraction layer**: Write database-agnostic code
- **Future-proof**: Easy to add more database options later

## Future Enhancements

Potential future additions:
- [ ] Additional database adapters (MySQL, PostgreSQL without Supabase, etc.)
- [ ] Data migration scripts between databases
- [ ] Database benchmarking tools
- [ ] Admin panel with database selector

## Breaking Changes

**None!** This update is fully backwards compatible.

## Contributors

Thanks to the Supabase team for their amazing platform and documentation!

## Support

Having issues with Supabase integration?
1. Check [SUPABASE-QUICKSTART.md](./SUPABASE-QUICKSTART.md)
2. Review [DATABASE-COMPARISON.md](./DATABASE-COMPARISON.md)
3. Read [scripts/setup-supabase.md](./scripts/setup-supabase.md)
4. Open an issue on GitHub

---

**Happy shipping with your database of choice!** 🚀

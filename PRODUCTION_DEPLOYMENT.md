# Production Deployment Guide

This guide covers deploying the Vastrika Boutique full-stack application to production on Vercel.

## Prerequisites

- Git repository (GitHub, GitLab, or Bitbucket)
- Vercel account (free tier available)
- All environment variables configured and tested locally

## Step 1: Prepare for Production

### 1.1 Code Quality Checks

```bash
# Run linter
npm run lint

# Check TypeScript
npm run type-check
```

### 1.2 Build and Test Locally

```bash
# Build the application
npm run build

# Test the production build
npm run start
```

Verify all features work correctly in production mode.

## Step 2: Set Up Production Database

### 2.1 Supabase Production Project

1. Create a new Supabase project for production
2. Run the database schema (`DATABASE_SCHEMA.sql`)
3. Create admin user account
4. Add initial categories and coupons
5. Copy production API keys

### 2.2 Cloudinary Production Configuration

1. Upgrade Cloudinary account if needed
2. Configure delivery optimization settings
3. Set up security policies

### 2.3 OAuth Providers - Production

**Google OAuth:**
1. Add production redirect URI: `https://yourdomain.com/api/auth/callback/google`
2. Create separate OAuth credentials for production

**Facebook OAuth:**
1. Add production redirect URI: `https://yourdomain.com/api/auth/callback/facebook`
2. Create separate app or configure for production

## Step 3: Deploy to Vercel

### 3.1 Connect Repository

1. Go to [vercel.com](https://vercel.com) and sign in
2. Click "New Project"
3. Select your Git provider (GitHub, GitLab, Bitbucket)
4. Select the repository
5. Click "Import"

### 3.2 Configure Environment Variables

1. In Vercel project settings, go to **Settings → Environment Variables**
2. Add all variables from `.env.local`:

```
NEXT_PUBLIC_SUPABASE_URL=<production-url>
NEXT_PUBLIC_SUPABASE_ANON_KEY=<production-key>
SUPABASE_SERVICE_ROLE_KEY=<production-service-key>
NEXTAUTH_SECRET=<secure-random-string>
NEXTAUTH_URL=https://yourdomain.com
GOOGLE_CLIENT_ID=<production-id>
GOOGLE_CLIENT_SECRET=<production-secret>
FACEBOOK_CLIENT_ID=<production-id>
FACEBOOK_CLIENT_SECRET=<production-secret>
NEXT_PUBLIC_CLOUDINARY_CLOUD_NAME=<cloud-name>
CLOUDINARY_API_KEY=<production-key>
CLOUDINARY_API_SECRET=<production-secret>
ADMIN_EMAIL=admin@yourdomain.com
ADMIN_PASSWORD_HASH=<bcrypt-hash>
NEXT_PUBLIC_SITE_URL=https://yourdomain.com
NEXT_PUBLIC_SITE_NAME=Vastrika Boutique
```

### 3.3 Deploy

1. Click "Deploy"
2. Wait for build to complete
3. Access your site at the provided Vercel URL

## Step 4: Configure Custom Domain

### 4.1 Add Domain to Vercel

1. In project settings, go to **Domains**
2. Enter your custom domain
3. Follow Vercel's DNS configuration instructions
4. Update domain registrar's nameservers

### 4.2 SSL Certificate

Vercel automatically provides free SSL certificates via Let's Encrypt.

### 4.3 Update OAuth Providers

Update all OAuth redirect URIs with your custom domain:
- Google: `https://yourdomain.com/api/auth/callback/google`
- Facebook: `https://yourdomain.com/api/auth/callback/facebook`

## Step 5: Verify Production Deployment

### 5.1 Test All Features

- [ ] Authentication works (email, Google, Facebook)
- [ ] Products load correctly
- [ ] Shopping cart functions
- [ ] Checkout process works
- [ ] Orders are created
- [ ] Admin dashboard is accessible
- [ ] Image uploads work
- [ ] Coupon codes apply correctly

### 5.2 Performance Checks

1. Visit [PageSpeed Insights](https://pagespeed.web.dev)
2. Enter your production URL
3. Verify performance scores
4. Address any critical issues

### 5.3 Security Checks

1. Verify HTTPS is enabled
2. Check security headers are set
3. Verify CORS is properly configured
4. Test authentication flows

## Step 6: Monitoring and Maintenance

### 6.1 Vercel Analytics

1. Enable **Web Analytics** in Vercel dashboard
2. Monitor performance metrics
3. Set up alerts for issues

### 6.2 Error Tracking

1. Enable **Error Tracking** in Vercel dashboard
2. Monitor application errors
3. Set up notifications

### 6.3 Supabase Monitoring

1. Monitor database performance
2. Set up backups
3. Configure alerts for usage limits

### 6.4 Cloudinary Monitoring

1. Monitor image upload usage
2. Configure storage limits
3. Monitor bandwidth usage

## Step 7: Continuous Deployment

### 7.1 Auto-Deploy on Push

Vercel automatically deploys when you push to your main branch:

```bash
# Local development
git add .
git commit -m "Add feature"
git push origin main

# Vercel automatically deploys
```

### 7.2 Preview Deployments

- Pull requests automatically create preview deployments
- Share preview URLs with team for testing
- Merge to main when approved

### 7.3 Rollback if Needed

1. Go to Vercel project **Deployments**
2. Find the previous working deployment
3. Click **Promote to Production**

## Production Optimization

### 8.1 Image Optimization

Cloudinary handles image optimization automatically. Verify:
- [ ] WebP format is enabled
- [ ] Responsive images are configured
- [ ] Lazy loading is working

### 8.2 Database Performance

1. Set up Supabase database backups
2. Monitor query performance
3. Add indexes where needed (already included in schema)

### 8.3 Caching Strategy

1. Verify static assets are cached
2. Configure ISR (Incremental Static Regeneration) for product pages
3. Use Redis for session caching if needed

## Backup and Disaster Recovery

### 8.1 Database Backups

1. Supabase automatically backs up daily
2. Configure weekly backups in Supabase settings
3. Test restore procedures

### 8.2 Code Backups

1. Ensure Git repository is backed up
2. Use GitHub/GitLab branch protection
3. Keep production secrets in Vercel only (never in Git)

## Cost Optimization

### 9.1 Vercel Costs

- Free tier includes: 100GB bandwidth/month, serverless functions
- Consider Pro plan if exceeding limits
- Monitor usage in Vercel dashboard

### 9.2 Supabase Costs

- Free tier: 50,000 monthly active users
- Monitor usage in Supabase dashboard
- Set up alerts for approaching limits

### 9.3 Cloudinary Costs

- Free tier: 25 monthly credits
- Monitor transformations and storage
- Optimize image sizes to reduce transformations

## Troubleshooting Production Issues

### Build Failures

1. Check build logs in Vercel dashboard
2. Verify all environment variables are set
3. Ensure package.json scripts are correct

### Runtime Errors

1. Check Vercel Function logs
2. Enable Error Tracking
3. Check browser console for client-side errors

### Database Connection Issues

1. Verify Supabase URL and keys are correct
2. Check if project is active in Supabase
3. Verify RLS policies if getting permission errors

### OAuth Failures

1. Verify redirect URIs match exactly
2. Check credentials are for production
3. Verify NEXTAUTH_URL is set correctly

## Scaling Considerations

As your boutique grows:

1. **Database**: Consider upgrading Supabase tier
2. **Images**: Cloudinary can handle scaling
3. **Serverless Functions**: Vercel scales automatically
4. **Sessions**: Consider Redis for distributed sessions
5. **Analytics**: Set up advanced tracking
6. **CDN**: Already included with Vercel Edge Network

## Support Resources

- Vercel Documentation: https://vercel.com/docs
- Supabase Documentation: https://supabase.com/docs
- Next.js Documentation: https://nextjs.org/docs
- Cloudinary Documentation: https://cloudinary.com/documentation

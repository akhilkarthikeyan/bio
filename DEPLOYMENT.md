# Deployment Guide

## Quick Deploy to Vercel

1. **Push to GitHub:**
   ```bash
   git add .
   git commit -m "Initial portfolio setup"
   git push origin main
   ```

2. **Deploy to Vercel:**
   - Go to [vercel.com](https://vercel.com)
   - Import your GitHub repository
   - Vercel will auto-detect Nuxt 3 and deploy

3. **Or use Vercel CLI:**
   ```bash
   npm i -g vercel
   vercel
   ```

## Manual Build & Deploy

```bash
npm run build
npx vercel deploy --prebuilt
```

## Environment Variables

For production deployment, set these in Vercel dashboard:

- `NUXT_SECRET_KEY` - Your application secret
- `DATABASE_URL` - If using a database
- `SMTP_*` - Email service credentials for contact form

## Domain Setup

1. Add your custom domain in Vercel dashboard
2. Update DNS records as instructed
3. SSL certificate will be automatically generated

## Performance

The build is optimized for:
- ⚡ Edge runtime for fastest response times
- 📱 Mobile-first responsive design  
- 🎯 Core Web Vitals optimization
- 🚀 Automatic image optimization
- 💾 Optimized bundle size (204 kB gzip)

## Custom Contact Form

To enable the contact form:
1. Set up email service (SMTP or service like SendGrid)
2. Add API route in `server/api/contact.post.ts`
3. Update environment variables

## Analytics

Add analytics by including tracking scripts in `nuxt.config.ts`:

```ts
app: {
  head: {
    script: [
      // Google Analytics, Plausible, etc.
    ]
  }
}
```
# Quick Deployment Steps

## Your Resend API Key
```
re_XNvGMQHA_Fa5axHKqQA9krLTj6KgezQgZ
```

## Step 1: Create GitHub Repository

1. Go to: https://github.com/new
2. Repository name: `dentist-website`
3. Description: `Professional family dentist landing page`
4. Keep it **Private** or **Public** (your choice)
5. **DO NOT** initialize with README, .gitignore, or license
6. Click **Create repository**

## Step 2: Push Code to GitHub

After creating the repository, GitHub will show you commands. Use these:

```bash
git branch -M main
git remote add origin https://github.com/YOUR_USERNAME/dentist-website.git
git push -u origin main
```

**Replace `YOUR_USERNAME` with your actual GitHub username.**

If you need to authenticate, GitHub will prompt you to login via browser.

## Step 3: Deploy to Vercel

### Option A: Using Vercel Website (Easiest)

1. Go to: https://vercel.com
2. Click **"Add New..."** → **"Project"**
3. Click **"Import Git Repository"**
4. Select your `dentist-website` repository
5. In **Environment Variables** section, add:
   - **Name:** `RESEND_API_KEY`
   - **Value:** `re_XNvGMQHA_Fa5axHKqQA9krLTj6KgezQgZ`
   - Check all environments: Production, Preview, Development
6. Click **Deploy**
7. Wait 2-3 minutes for deployment to complete

### Option B: Using Vercel CLI

```bash
# Install Vercel CLI globally
npm i -g vercel

# Login to Vercel
vercel login

# Deploy
vercel

# When prompted:
# - Set up and deploy? Y
# - Which scope? [Select your account]
# - Link to existing project? N
# - Project name? dentist-website
# - Directory? ./
# - Override settings? N

# Add environment variable
vercel env add RESEND_API_KEY production
# Paste: re_XNvGMQHA_Fa5axHKqQA9krLTj6KgezQgZ

# Deploy to production
vercel --prod
```

## Step 4: Update Email Configuration

After deployment, update the email addresses in the code:

1. Open `app/api/appointment/route.ts`
2. Change line 19:
   ```typescript
   from: 'Family Dentist <appointments@yourdomain.com>',
   ```
3. Change line 20:
   ```typescript
   to: ['your-actual-email@example.com'],
   ```
4. Commit and push:
   ```bash
   git add .
   git commit -m "Update email configuration"
   git push
   ```

Vercel will automatically redeploy with the changes.

## Verification Checklist

After deployment:
- [ ] Visit your Vercel URL (e.g., `https://dentist-website.vercel.app`)
- [ ] Check all sections load correctly
- [ ] Test navigation scrolling
- [ ] Verify all images display
- [ ] Test appointment form submission
- [ ] Check email arrives in inbox (or spam folder)
- [ ] Test on mobile device

## Your Deployment URLs

After deploying, you'll get:
- **Production:** `https://dentist-website.vercel.app` (or custom domain)
- **Preview:** Automatic preview URLs for each commit

## Troubleshooting

### Form not sending emails?
1. Verify `RESEND_API_KEY` is set in Vercel dashboard
2. Check Vercel function logs for errors
3. Verify email addresses in `route.ts`

### Images not loading?
1. Check images are in `public/images/` folder
2. Verify they were committed to Git
3. Check browser console for 404 errors

### Need help?
- Vercel Docs: https://vercel.com/docs
- Resend Docs: https://resend.com/docs
- Next.js Docs: https://nextjs.org/docs

---

**Note:** Keep your Resend API key secure. Never commit it to Git or share it publicly.

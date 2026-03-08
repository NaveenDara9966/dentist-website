# Deployment Guide

## Prerequisites

Before deploying, ensure you have:

1. ✅ A GitHub account
2. ✅ A Vercel account (sign up at [vercel.com](https://vercel.com))
3. ✅ A Resend API key (sign up at [resend.com](https://resend.com))

## Step 1: Set Up Resend

1. Go to [resend.com](https://resend.com) and create an account
2. Navigate to the API Keys section
3. Create a new API key
4. Copy the API key (you'll need this for Vercel)

### Configure Email Domain (Optional but Recommended)

1. In Resend dashboard, go to "Domains"
2. Add your custom domain
3. Follow DNS configuration instructions
4. Once verified, update `app/api/appointment/route.ts`:
   ```typescript
   from: 'Family Dentist <appointments@yourdomain.com>',
   to: ['info@yourdomain.com'],
   ```

## Step 2: Push to GitHub

1. Initialize Git repository (if not already done):

```bash
cd D:\Windsurf\Windsurf_Windsurf\Dentist
git init
```

2. Create a new repository on GitHub:
   - Go to [github.com/new](https://github.com/new)
   - Name it `dentist-website` (or your preferred name)
   - Don't initialize with README (we already have one)
   - Click "Create repository"

3. Add and commit your files:

```bash
git add .
git commit -m "Initial commit: Family Dentist landing page"
```

4. Connect to GitHub and push:

```bash
git branch -M main
git remote add origin https://github.com/YOUR_USERNAME/dentist-website.git
git push -u origin main
```

Replace `YOUR_USERNAME` with your actual GitHub username.

## Step 3: Deploy to Vercel

### Option A: Deploy via Vercel Dashboard (Recommended)

1. Go to [vercel.com](https://vercel.com) and sign in with GitHub

2. Click "Add New..." → "Project"

3. Import your `dentist-website` repository

4. Configure your project:
   - **Framework Preset**: Next.js (should auto-detect)
   - **Root Directory**: `./`
   - **Build Command**: `npm run build` (default)
   - **Output Directory**: `.next` (default)

5. Add Environment Variables:
   - Click "Environment Variables"
   - Add: `RESEND_API_KEY` = `your_resend_api_key_here`
   - Make sure it's available for Production, Preview, and Development

6. Click "Deploy"

7. Wait for deployment to complete (usually 1-2 minutes)

8. Your site will be live at `https://your-project-name.vercel.app`

### Option B: Deploy via Vercel CLI

1. Install Vercel CLI:

```bash
npm i -g vercel
```

2. Login to Vercel:

```bash
vercel login
```

3. Deploy:

```bash
vercel
```

4. Follow the prompts:
   - Set up and deploy? **Y**
   - Which scope? Select your account
   - Link to existing project? **N**
   - Project name? `dentist-website`
   - Directory? `./`
   - Override settings? **N**

5. Add environment variable:

```bash
vercel env add RESEND_API_KEY
```

Enter your Resend API key when prompted.

6. Deploy to production:

```bash
vercel --prod
```

## Step 4: Configure Custom Domain (Optional)

1. In Vercel dashboard, go to your project

2. Navigate to "Settings" → "Domains"

3. Add your custom domain (e.g., `www.familydentist.com`)

4. Follow the DNS configuration instructions:
   - For **www subdomain**: Add CNAME record pointing to `cname.vercel-dns.com`
   - For **root domain**: Add A record pointing to Vercel's IP

5. Wait for DNS propagation (can take up to 48 hours, usually much faster)

6. Vercel will automatically provision SSL certificate

## Step 5: Test Your Deployment

1. Visit your deployed site

2. Test all functionality:
   - ✅ Navigation scrolls to sections
   - ✅ All images load correctly
   - ✅ Appointment form submits successfully
   - ✅ Sticky bottom bar appears
   - ✅ Mobile responsiveness
   - ✅ Map displays correctly

3. Test the appointment form:
   - Fill out the form
   - Submit
   - Check if you receive the email (check spam folder)

## Troubleshooting

### Form Not Sending Emails

**Issue**: Form submits but no email received

**Solutions**:
1. Check Resend API key is correctly set in Vercel environment variables
2. Verify the `from` email domain is verified in Resend
3. Check Vercel function logs for errors
4. Ensure `to` email address is correct

### Images Not Loading

**Issue**: Images showing broken or not loading

**Solutions**:
1. Ensure images are in the correct directory (`images/` and `images/reviews/`)
2. Check image paths in components match actual file names
3. Verify images were committed to Git and pushed to GitHub

### Build Errors

**Issue**: Deployment fails during build

**Solutions**:
1. Check Vercel build logs for specific errors
2. Ensure all dependencies are in `package.json`
3. Run `npm run build` locally to test
4. Check TypeScript errors

### Environment Variables Not Working

**Issue**: API calls failing in production

**Solutions**:
1. Verify environment variables are set in Vercel dashboard
2. Redeploy after adding environment variables
3. Check variable names match exactly (case-sensitive)

## Continuous Deployment

Once set up, Vercel automatically deploys:

- **Production**: Every push to `main` branch
- **Preview**: Every push to other branches or pull requests

To update your site:

```bash
git add .
git commit -m "Update content"
git push
```

Vercel will automatically build and deploy the changes.

## Monitoring

### View Deployment Logs

1. Go to Vercel dashboard
2. Select your project
3. Click on a deployment
4. View build logs and function logs

### Analytics (Optional)

Enable Vercel Analytics:
1. Go to project settings
2. Navigate to "Analytics"
3. Enable Web Analytics
4. View visitor data and performance metrics

## Security Best Practices

1. ✅ Never commit `.env.local` to Git (already in `.gitignore`)
2. ✅ Use environment variables for all sensitive data
3. ✅ Keep dependencies updated: `npm audit` and `npm update`
4. ✅ Enable Vercel's security headers (automatic)
5. ✅ Use HTTPS only (Vercel provides this automatically)

## Support

For deployment issues:
- **Vercel**: [vercel.com/support](https://vercel.com/support)
- **Resend**: [resend.com/docs](https://resend.com/docs)
- **Next.js**: [nextjs.org/docs](https://nextjs.org/docs)

---

**Deployment Checklist**:

- [ ] Resend account created and API key obtained
- [ ] GitHub repository created
- [ ] Code pushed to GitHub
- [ ] Vercel account created
- [ ] Project imported to Vercel
- [ ] Environment variables configured
- [ ] Deployment successful
- [ ] Site tested and working
- [ ] Custom domain configured (optional)
- [ ] Email notifications tested

**Congratulations! Your dentist website is now live! 🎉**

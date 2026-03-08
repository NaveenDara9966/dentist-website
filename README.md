# Family Dentist Landing Page

A professional, elegant landing page for a family dentist practice built with Next.js, TypeScript, and Tailwind CSS.

## Features

- **Responsive Design**: Mobile-first approach with beautiful UI across all devices
- **Professional Layout**: Blue and white color scheme with elegant design
- **Top Bar**: Social media links, phone number, and address
- **Navigation**: Smooth scrolling to sections
- **Hero Section**: Eye-catching hero with appointment booking form
- **Services Section**: Showcase of dental services with images
- **Pricing Section**: Transparent pricing for dental services
- **Testimonials**: Patient reviews with carousel
- **Map Integration**: Google Maps showing clinic location
- **Sticky Bottom Bar**: Prominent call-to-action for appointments
- **Contact Form**: Integrated with Resend for email notifications

## Tech Stack

- **Framework**: Next.js 15 (App Router)
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **Icons**: Lucide React
- **Email**: Resend
- **Deployment**: Vercel

## Getting Started

### Prerequisites

- Node.js 18+ installed
- A Resend API key (sign up at [resend.com](https://resend.com))

### Installation

1. Clone the repository or navigate to the project directory:

```bash
cd D:\Windsurf\Windsurf_Windsurf\Dentist
```

2. Install dependencies:

```bash
npm install
```

3. Create a `.env.local` file in the root directory:

```bash
RESEND_API_KEY=your_resend_api_key_here
```

4. Run the development server:

```bash
npm run dev
```

5. Open [http://localhost:3000](http://localhost:3000) in your browser

## Project Structure

```
Dentist/
├── app/
│   ├── api/
│   │   └── appointment/
│   │       └── route.ts          # API endpoint for form submissions
│   ├── globals.css               # Global styles
│   ├── layout.tsx                # Root layout
│   └── page.tsx                  # Home page
├── components/
│   ├── TopBar.tsx                # Top bar with contact info
│   ├── Navigation.tsx            # Main navigation menu
│   ├── Hero.tsx                  # Hero section with form
│   ├── Services.tsx              # Services showcase
│   ├── Pricing.tsx               # Pricing cards
│   ├── Testimonials.tsx          # Patient testimonials
│   ├── Map.tsx                   # Location map
│   ├── Footer.tsx                # Footer section
│   └── StickyBottomBar.tsx       # Sticky call-to-action bar
├── images/                       # Image assets
│   ├── 1.jpg - 6.jpg            # Service images
│   └── reviews/                  # Testimonial photos
│       └── 1.jpg - 6.jpg
├── docs/
│   └── PRD.md                    # Product Requirements Document
└── public/                       # Public assets

```

## Configuration

### Email Setup (Resend)

1. Sign up for a free account at [resend.com](https://resend.com)
2. Get your API key from the dashboard
3. Add the API key to `.env.local`
4. Update the `from` email in `app/api/appointment/route.ts` with your verified domain
5. Update the `to` email with your actual clinic email

### Customization

- **Colors**: Edit `tailwind.config.ts` to change the primary blue color scheme
- **Content**: Update text in component files
- **Images**: Replace images in the `images/` folder
- **Contact Info**: Update phone number and address in `TopBar.tsx`, `Map.tsx`, `Footer.tsx`, and `StickyBottomBar.tsx`
- **Social Media**: Update social media links in `TopBar.tsx` and `Footer.tsx`

## Deployment

### Deploy to Vercel

1. Push your code to GitHub:

```bash
git init
git add .
git commit -m "Initial commit"
git branch -M main
git remote add origin https://github.com/yourusername/dentist-website.git
git push -u origin main
```

2. Go to [vercel.com](https://vercel.com) and sign in with GitHub

3. Click "New Project" and import your repository

4. Add environment variables:
   - `RESEND_API_KEY`: Your Resend API key

5. Click "Deploy"

Your site will be live at `https://your-project-name.vercel.app`

### Custom Domain

1. In Vercel dashboard, go to your project settings
2. Navigate to "Domains"
3. Add your custom domain and follow the DNS configuration instructions

## Contact Information

- **Phone**: 9404892075
- **Address**: Subhramanyam Garu, Andhra Pradesh, India
- **Email**: info@familydentist.com

## License

This project is private and proprietary.

## Support

For issues or questions, please contact the development team.

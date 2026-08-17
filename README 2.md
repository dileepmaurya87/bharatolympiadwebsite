# 🌐 India Olympiad - Public Website (Standalone)

**S3-Ready Static Marketing Website**

## 🎯 Purpose

This is a **completely standalone** React app for the India Olympiad public marketing website. It can be:
- Hosted on AWS S3 + CloudFront (cheapest)
- Hosted on any static hosting (Netlify, Vercel, etc.)
- Hosted on VPS with Nginx (alongside backend)

## 📦 What's Inside

- ✅ Complete landing page with all sections
- ✅ No backend dependency on initial load
- ✅ Links to student portal (external domain)
- ✅ Contact form (optional API call)
- ✅ SEO optimized
- ✅ Mobile responsive
- ✅ Production ready

## 🚀 Quick Start

```bash
# Install dependencies
npm install

# Start development server
npm start

# Build for production
npm run build

# Deploy to S3 (after configuring AWS CLI)
npm run deploy:s3
```

## 🌍 Environment Configuration

Copy `.env.example` to `.env.production`:

```bash
cp .env.example .env.production
```

Edit the URLs to point to your actual domains:
- `REACT_APP_STUDENT_PORTAL_URL` - Where student login/dashboard is hosted
- `REACT_APP_API_URL` - Backend API for contact form
- `REACT_APP_ADMIN_PORTAL_URL` - Admin panel URL

## 📊 Hosting Options

### Option 1: AWS S3 + CloudFront (Recommended)

**Cost:** $1-5/month for 10,000 visitors

**Setup:**
1. Create S3 bucket: `www.indiaolympiad.com`
2. Enable static website hosting
3. Upload build files
4. Create CloudFront distribution
5. Point domain DNS to CloudFront

**Deploy:**
```bash
npm run build
aws s3 sync build/ s3://www.indiaolympiad.com --delete
```

### Option 2: VPS with Nginx

**Cost:** $0 (use existing VPS)

**Setup:**
```bash
npm run build
scp -r build/* user@your-vps:/var/www/html/
```

### Option 3: Netlify/Vercel (Free Tier)

**Cost:** $0

Just connect your GitHub repo and deploy!

## 🔗 External Links

All user action buttons link to external portals:
- **Student Login** → `REACT_APP_STUDENT_PORTAL_URL/login`
- **Enroll Now** → `REACT_APP_STUDENT_PORTAL_URL/register`
- **Admin Login** → `REACT_APP_ADMIN_PORTAL_URL/login`

## 📁 Structure

```
public-website/
├── public/
│   ├── index.html          # SEO optimized HTML
│   └── manifest.json       # PWA manifest
│
├── src/
│   ├── components/         # Reusable components
│   │   ├── Header.jsx
│   │   ├── Footer.jsx
│   │   └── ...
│   │
│   ├── pages/             # Page components
│   │   ├── HomePage.jsx
│   │   ├── AboutPage.jsx
│   │   └── ...
│   │
│   ├── App.jsx            # Main app
│   └── index.jsx          # Entry point
│
├── package.json
├── .env.example
└── README.md
```

## 🎨 Customization

### Change Colors

Edit `src/App.jsx`:
```javascript
const theme = createTheme({
  palette: {
    primary: { main: '#YOUR_COLOR' }
  }
});
```

### Update Content

Edit page files in `src/pages/`:
- `HomePage.jsx` - Main landing page
- `AboutPage.jsx` - About us
- etc.

## 🚀 Deployment

### Manual S3 Deployment

```bash
# 1. Build
npm run build

# 2. Upload to S3
aws s3 sync build/ s3://www.indiaolympiad.com \
  --delete \
  --cache-control "public, max-age=31536000"

# 3. Invalidate CloudFront cache
aws cloudfront create-invalidation \
  --distribution-id YOUR_ID \
  --paths "/*"
```

### Automated with GitHub Actions

See `.github/workflows/deploy-website.yml` for CI/CD setup.

## 💰 Hosting Costs

| Provider | Monthly Cost | Speed |
|----------|-------------|-------|
| **S3 + CloudFront** | $1-5 | ⚡⚡⚡ Fast |
| **Netlify Free** | $0 | ⚡⚡ Good |
| **VPS (with backend)** | $0 | ⚡ Depends |

## ✅ Production Checklist

Before deploying:
- [ ] Update `.env.production` with correct URLs
- [ ] Replace placeholder images
- [ ] Update contact information
- [ ] Test all external links
- [ ] Verify mobile responsiveness
- [ ] Run `npm run build` successfully
- [ ] Test built files locally
- [ ] Setup analytics
- [ ] Configure SSL certificate
- [ ] Setup custom domain

## 📞 Support

For issues or questions, see main project documentation.

## 🎉 Ready to Deploy!

This app is completely standalone and production-ready!

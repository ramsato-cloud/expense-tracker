# Deployment Guide - Expense Tracker Mobile App

This guide will help you deploy your expense tracker app and test it on mobile devices, as well as update it with future changes.

## Table of Contents
1. [Deployment Options](#deployment-options)
2. [Deploying to GitHub Pages](#deploying-to-github-pages)
3. [Deploying to Netlify](#deploying-to-netlify)
4. [Deploying to Vercel](#deploying-to-vercel)
5. [Testing on Mobile Devices](#testing-on-mobile-devices)
6. [Updating Your App](#updating-your-app)
7. [PWA Installation](#pwa-installation)

---

## Deployment Options

### Option 1: GitHub Pages (Free, Easy)
- ✅ Free
- ✅ Easy to set up
- ✅ Automatic HTTPS
- ✅ Custom domain support
- ⚠️ Requires GitHub account

### Option 2: Netlify (Free, Recommended)
- ✅ Free tier available
- ✅ Very easy deployment
- ✅ Automatic HTTPS
- ✅ Continuous deployment from Git
- ✅ Custom domain support

### Option 3: Vercel (Free, Fast)
- ✅ Free tier available
- ✅ Fast global CDN
- ✅ Automatic HTTPS
- ✅ Easy Git integration

### Option 4: Firebase Hosting (Free)
- ✅ Free tier available
- ✅ Google infrastructure
- ✅ Easy setup
- ✅ Good for PWA

---

## Deploying to GitHub Pages

### Step 1: Create a GitHub Repository

1. Go to [GitHub](https://github.com) and sign in
2. Click the "+" icon → "New repository"
3. Name it: `expense-tracker-app`
4. Choose "Public" (required for free GitHub Pages)
5. Click "Create repository"

### Step 2: Upload Your Files

**Option A: Using GitHub Desktop**
1. Download [GitHub Desktop](https://desktop.github.com/)
2. Install and sign in
3. Click "File" → "Add Local Repository"
4. Navigate to your `MOBILE APP PROJECT` folder
5. Click "Publish repository"

**Option B: Using Git Command Line**
```bash
# Navigate to your project folder
cd "C:\Users\ramsa\OneDrive\Desktop\Ram Updated Resumes\MOBILE APP PROJECT"

# Initialize git (if not already done)
git init

# Add all files
git add .

# Commit files
git commit -m "Initial commit - Expense Tracker App"

# Add remote repository (replace YOUR_USERNAME with your GitHub username)
git remote add origin https://github.com/YOUR_USERNAME/expense-tracker-app.git

# Push to GitHub
git branch -M main
git push -u origin main
```

### Step 3: Enable GitHub Pages

1. Go to your repository on GitHub
2. Click "Settings" tab
3. Scroll down to "Pages" section
4. Under "Source", select "Deploy from a branch"
5. Select branch: `main`
6. Select folder: `/ (root)`
7. Click "Save"
8. Wait 1-2 minutes, then visit: `https://YOUR_USERNAME.github.io/expense-tracker-app/`

### Step 4: Update Base Path (Important!)

After deployment, you need to update the `manifest.json` and `service-worker.js`:

**Update `manifest.json`:**
```json
{
  "start_url": "./index.html",
  ...
}
```

**Update `service-worker.js`:**
Change the cache name to include version:
```javascript
const CACHE_NAME = 'expense-tracker-v2';
```

---

## Deploying to Netlify (Easiest Option)

### Step 1: Prepare Your Files

1. Make sure all your files are in the `MOBILE APP PROJECT` folder
2. Create a file named `netlify.toml` in the project root:

```toml
[build]
  publish = "."

[[redirects]]
  from = "/*"
  to = "/index.html"
  status = 200
```

### Step 2: Deploy via Drag & Drop

1. Go to [Netlify](https://www.netlify.com/)
2. Sign up for free account
3. Drag and drop your `MOBILE APP PROJECT` folder onto Netlify dashboard
4. Wait for deployment (takes ~30 seconds)
5. Your app is live! You'll get a URL like: `https://random-name-123.netlify.app`

### Step 3: Set Custom Domain (Optional)

1. In Netlify dashboard, go to "Domain settings"
2. Click "Add custom domain"
3. Enter your domain name
4. Follow DNS setup instructions

### Step 4: Enable Continuous Deployment

1. Connect your GitHub repository to Netlify
2. Go to "Site settings" → "Build & deploy"
3. Connect to Git provider
4. Select your repository
5. Now every time you push to GitHub, Netlify will auto-deploy!

---

## Deploying to Vercel

### Step 1: Install Vercel CLI

```bash
npm install -g vercel
```

### Step 2: Deploy

```bash
# Navigate to your project folder
cd "C:\Users\ramsa\OneDrive\Desktop\Ram Updated Resumes\MOBILE APP PROJECT"

# Deploy
vercel

# Follow the prompts:
# - Set up and deploy? Yes
# - Which scope? Your account
# - Link to existing project? No
# - Project name? expense-tracker-app
# - Directory? ./
# - Override settings? No
```

### Step 3: Access Your App

After deployment, you'll get a URL like: `https://expense-tracker-app.vercel.app`

---

## Testing on Mobile Devices

### Method 1: Direct URL Access

1. Deploy your app using one of the methods above
2. Get your live URL (e.g., `https://your-app.netlify.app`)
3. On your mobile device:
   - Open mobile browser (Chrome, Safari, etc.)
   - Type the URL
   - The app should load and work like a native app

### Method 2: QR Code

1. Generate a QR code for your app URL using:
   - [QR Code Generator](https://www.qr-code-generator.com/)
   - Or use Chrome DevTools (F12 → Device toolbar → Click QR icon)
2. Scan QR code with your phone
3. App opens in mobile browser

### Method 3: Testing Checklist

- [ ] App loads correctly
- [ ] All buttons are tappable
- [ ] Forms work properly
- [ ] Data saves to localStorage
- [ ] Filters work correctly
- [ ] Excel export works
- [ ] PWA installation prompt appears (if supported)

---

## PWA Installation

### On Android (Chrome)

1. Open your app URL in Chrome
2. Tap the menu (3 dots) → "Add to Home screen"
3. Confirm installation
4. App icon appears on home screen
5. Tap icon to open as standalone app

### On iOS (Safari)

1. Open your app URL in Safari
2. Tap the Share button (square with arrow)
3. Scroll down → "Add to Home Screen"
4. Tap "Add"
5. App icon appears on home screen

### Testing PWA Features

- [ ] App opens in standalone mode (no browser UI)
- [ ] Works offline (after first visit)
- [ ] Service worker is active
- [ ] App icon displays correctly
- [ ] Splash screen shows on launch

---

## Updating Your App

### Method 1: Manual Update (GitHub Pages)

1. **Make changes locally** to your files
2. **Commit changes:**
   ```bash
   git add .
   git commit -m "Update: Added new feature"
   git push origin main
   ```
3. **Wait 1-2 minutes** for GitHub Pages to rebuild
4. **Clear browser cache** on mobile:
   - Chrome: Settings → Privacy → Clear browsing data
   - Safari: Settings → Safari → Clear History and Website Data
5. **Refresh the app** on mobile device

### Method 2: Automatic Update (Netlify/Vercel with Git)

1. **Make changes locally**
2. **Commit and push:**
   ```bash
   git add .
   git commit -m "Update: Description of changes"
   git push origin main
   ```
3. **Netlify/Vercel automatically deploys** (usually takes 30-60 seconds)
4. **Update service worker version** in `service-worker.js`:
   ```javascript
   const CACHE_NAME = 'expense-tracker-v3'; // Increment version number
   ```
5. **Users will get update** on next visit (or force refresh)

### Method 3: Force Update for Users

To ensure users get the latest version immediately:

**Update `service-worker.js`:**
```javascript
// In activate event listener
self.addEventListener('activate', (event) => {
    event.waitUntil(
        caches.keys().then((cacheNames) => {
            return Promise.all(
                cacheNames.map((cacheName) => {
                    if (cacheName !== CACHE_NAME) {
                        console.log('Deleting old cache:', cacheName);
                        return caches.delete(cacheName);
                    }
                })
            );
        })
    );
    // Force update
    return self.clients.claim();
});
```

**Update `app.js` to check for updates:**
```javascript
// Add this in init() method
if ('serviceWorker' in navigator) {
    navigator.serviceWorker.getRegistration().then(registration => {
        if (registration) {
            registration.update(); // Check for updates
        }
    });
}
```

---

## Best Practices for Updates

### 1. Version Management

Always update the version in these files when making changes:

**`service-worker.js`:**
```javascript
const CACHE_NAME = 'expense-tracker-v2'; // Increment on each major update
```

**`manifest.json`:**
```json
{
  "name": "Daily Expense Tracker",
  "version": "2.0.0", // Add version field
  ...
}
```

### 2. Changelog

Create a `CHANGELOG.md` file to track updates:

```markdown
# Changelog

## [2.0.0] - 2025-01-XX
### Added
- Excel export feature
- Category summary dashboard
- Year filter starting from 2025

### Changed
- Home Expense now shows only checking account expenses
- Net balance calculation excludes credit card expenses

## [1.0.0] - 2025-01-XX
### Added
- Initial release
- Basic expense tracking
- Three main categories
```

### 3. Testing Before Deployment

Always test locally before deploying:

```bash
# Use a local server
python -m http.server 8000
# or
npx http-server -p 8000

# Test in browser
# Open http://localhost:8000
```

### 4. Backup Strategy

- Keep local copy of all files
- Use Git for version control
- Regular commits with descriptive messages
- Tag releases: `git tag v2.0.0`

---

## Troubleshooting

### App Not Updating?

1. **Clear browser cache** on mobile device
2. **Unregister service worker:**
   - Chrome: Settings → Privacy → Site Settings → Service Workers → Remove
   - Or use DevTools: Application → Service Workers → Unregister
3. **Hard refresh:** Ctrl+Shift+R (Windows) or Cmd+Shift+R (Mac)
4. **Check service worker version** matches latest

### Excel Export Not Working?

1. Check internet connection (needs CDN for XLSX library)
2. Verify XLSX library is loaded in browser console
3. Check browser allows downloads

### PWA Not Installing?

1. Ensure HTTPS is enabled (required for PWA)
2. Check `manifest.json` is valid
3. Verify service worker is registered
4. Check browser console for errors

### Data Not Persisting?

1. Check localStorage is enabled in browser
2. Verify no private/incognito mode
3. Check browser storage limits
4. Clear old data if needed

---

## Quick Reference

### Deployment URLs

- **GitHub Pages:** `https://YOUR_USERNAME.github.io/REPO_NAME/`
- **Netlify:** `https://YOUR_SITE.netlify.app`
- **Vercel:** `https://YOUR_SITE.vercel.app`

### Update Commands

```bash
# Make changes, then:
git add .
git commit -m "Update description"
git push origin main

# Wait for auto-deployment (Netlify/Vercel)
# Or wait 1-2 min for GitHub Pages
```

### Testing Commands

```bash
# Local server
python -m http.server 8000
# Visit: http://localhost:8000

# Check service worker
# Open DevTools → Application → Service Workers
```

---

## Need Help?

- **GitHub Issues:** Create an issue in your repository
- **Netlify Support:** [docs.netlify.com](https://docs.netlify.com)
- **Vercel Support:** [vercel.com/docs](https://vercel.com/docs)
- **PWA Guide:** [web.dev/progressive-web-apps](https://web.dev/progressive-web-apps)

---

**Last Updated:** January 2025
**App Version:** 2.0.0


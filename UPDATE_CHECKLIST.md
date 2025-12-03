# Update Checklist - Before Deploying Changes

Use this checklist every time you make updates to ensure smooth deployment.

## Pre-Deployment Checklist

### 1. Code Changes
- [ ] All changes tested locally
- [ ] No console errors
- [ ] All features working correctly
- [ ] Mobile responsive design verified

### 2. Version Updates
- [ ] Updated `service-worker.js` cache version:
  ```javascript
  const CACHE_NAME = 'expense-tracker-v3'; // Increment number
  ```
- [ ] Updated `manifest.json` version:
  ```json
  "version": "2.1.0" // Increment version
  ```

### 3. Files to Update
- [ ] `app.js` - Main application logic
- [ ] `index.html` - HTML structure
- [ ] `styles.css` - Styling
- [ ] `service-worker.js` - Cache version
- [ ] `manifest.json` - App metadata
- [ ] `DEPLOYMENT_GUIDE.md` - Documentation (if needed)

### 4. Testing
- [ ] Tested on desktop browser
- [ ] Tested on mobile browser
- [ ] Tested PWA installation
- [ ] Tested offline functionality
- [ ] Tested Excel export
- [ ] Verified data persistence

### 5. Documentation
- [ ] Updated `CHANGELOG.md` (if exists)
- [ ] Updated version numbers
- [ ] Documented new features/changes

## Deployment Steps

### For GitHub Pages:
```bash
git add .
git commit -m "Update: Description of changes"
git push origin main
# Wait 1-2 minutes for deployment
```

### For Netlify:
- Drag and drop updated folder, OR
- Push to connected Git repository (auto-deploys)

### For Vercel:
```bash
vercel --prod
```

## Post-Deployment Checklist

- [ ] Verify app loads correctly at live URL
- [ ] Test on mobile device
- [ ] Clear browser cache and test again
- [ ] Verify service worker updates
- [ ] Check console for errors
- [ ] Test all major features
- [ ] Verify Excel export works

## Force Update for Users

If users aren't seeing updates:

1. **Update service worker version** (already done above)
2. **Clear old cache** - Service worker will handle this automatically
3. **Users should:**
   - Close app completely
   - Clear browser cache
   - Reopen app

Or add this to `app.js` to force update check:
```javascript
// Already added - checks for updates every minute
```

## Version History Template

When updating, add to CHANGELOG.md:

```markdown
## [2.1.0] - 2025-01-XX
### Changed
- Updated service worker cache version
- Improved update checking

### Fixed
- Fixed issue with...
```

---

**Remember:** Always increment version numbers when deploying updates!


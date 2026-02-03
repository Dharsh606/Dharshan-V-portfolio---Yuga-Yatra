# 🚀 Portfolio Deployment Guide

## Option 1: Deploy to Vercel (Recommended - Easiest)

### Step 1: Prepare Your Code
1. Make sure your code is working locally:
   ```bash
   npm run build
   ```
   This should create a `dist` folder without errors.

### Step 2: Push to GitHub
1. **Initialize Git** (if not already done):
   ```bash
   git init
   ```

2. **Create a `.gitignore`** (if not exists):
   ```
   node_modules
   dist
   .env
   .DS_Store
   ```

3. **Add and commit your files**:
   ```bash
   git add .
   git commit -m "Initial portfolio setup"
   ```

4. **Create a GitHub repository**:
   - Go to https://github.com/new
   - Name it (e.g., `portfolio` or `dharshan-portfolio`)
   - Don't initialize with README
   - Click "Create repository"

5. **Push to GitHub**:
   ```bash
   git remote add origin https://github.com/YOUR_USERNAME/YOUR_REPO_NAME.git
   git branch -M main
   git push -u origin main
   ```
   Replace `YOUR_USERNAME` and `YOUR_REPO_NAME` with your actual GitHub username and repo name.

### Step 3: Deploy to Vercel
1. **Go to Vercel**: https://vercel.com
2. **Sign up/Login** with your GitHub account
3. **Click "Add New Project"**
4. **Import your GitHub repository** (select the portfolio repo)
5. **Configure project**:
   - Framework Preset: **Vite** (should auto-detect)
   - Root Directory: `./` (default)
   - Build Command: `npm run build` (default)
   - Output Directory: `dist` (default)
   - Install Command: `npm install` (default)
6. **Click "Deploy"**
7. **Wait 1-2 minutes** for deployment
8. **Your site is live!** You'll get a URL like: `https://your-portfolio.vercel.app`

### Step 4: Custom Domain (Optional)
1. In Vercel dashboard, go to your project → **Settings** → **Domains**
2. Add your custom domain (e.g., `dharshan.dev`)
3. Follow DNS instructions

---

## Option 2: Deploy to Netlify

### Step 1-2: Same as Vercel (GitHub setup)

### Step 3: Deploy to Netlify
1. **Go to Netlify**: https://netlify.com
2. **Sign up/Login** with GitHub
3. **Click "Add new site"** → **Import an existing project**
4. **Select GitHub** and choose your repository
5. **Configure build settings**:
   - Build command: `npm run build`
   - Publish directory: `dist`
6. **Click "Deploy site"**
7. **Your site is live!** URL: `https://random-name.netlify.app`

---

## Option 3: Deploy to GitHub Pages

### Step 1: Install gh-pages package
```bash
npm install --save-dev gh-pages
```

### Step 2: Update package.json
Add these scripts:
```json
"scripts": {
  "predeploy": "npm run build",
  "deploy": "gh-pages -d dist"
}
```

### Step 3: Update vite.config.ts
Add base path:
```typescript
export default defineConfig({
  plugins: [react()],
  base: '/YOUR_REPO_NAME/', // Replace with your repo name
})
```

### Step 4: Deploy
```bash
npm run deploy
```

Your site will be at: `https://YOUR_USERNAME.github.io/YOUR_REPO_NAME/`

---

## Quick Checklist Before Deploying

- [ ] Test build locally: `npm run build`
- [ ] Check `dist` folder is created
- [ ] Verify `/profile.png` exists in `public` folder
- [ ] Update project links in `portfolio.ts` (replace example URLs with real ones)
- [ ] Add your resume PDF to `public` folder as `DharshanV-Resume.pdf`
- [ ] Push code to GitHub

---

## Troubleshooting

**Build fails?**
- Check for TypeScript errors: `npm run build`
- Make sure all imports are correct
- Check console for missing dependencies

**Profile image not showing?**
- Ensure `/profile.png` is in the `public` folder
- Check image path in code is `/profile.png` (starts with `/`)

**404 errors?**
- Vercel/Netlify should handle routing automatically
- If issues, add `_redirects` file in `public` folder with: `/* /index.html 200`

---

## Recommended: Vercel
✅ Easiest setup
✅ Auto-deploys on git push
✅ Free SSL certificate
✅ Fast CDN
✅ Custom domains free

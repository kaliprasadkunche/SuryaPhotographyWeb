# 🚀 Deployment Guide - Photography Portfolio

Complete step-by-step guide to deploy the Photography Portfolio application with **free tier services**.

---

## 📋 Overview

| Component | Service | Cost | Setup Time |
|-----------|---------|------|-----------|
| Frontend | Vercel | Free | 5 mins |
| Backend | Render/Railway | Free | 10 mins |
| Database | MongoDB Atlas | Free (512MB) | 5 mins |
| Storage | Local/Cloudinary | Free | 5 mins |
| **Total** | - | **$0/month** | **~25 mins** |

---

## Step 1: MongoDB Atlas Setup (Database)

### Create Free MongoDB Cluster

1. Go to [mongodb.com/atlas](https://www.mongodb.com/atlas)
2. Sign up with your email (Gmail recommended)
3. Create a new project named "Photography Portfolio"
4. Click "Create Deployment" → Choose **M0 (Free)**
5. Select provider (AWS, Google Cloud, Azure) and region closest to you
6. Wait 5-10 minutes for cluster to initialize

### Get Connection String

1. Go to **Database** → **Connect**
2. Click "Drivers" tab
3. Copy the connection string:
   ```
   mongodb+srv://kunchekalivaraprasad_db_user:Vc9QjnNSmmRvQGhV@cluster0.yhzusvl.mongodb.net/?appName=Cluster0
   ```
4. **Save this string** - you'll need it for backend env variables

### Create Database User (if not done)

1. Go to **Database Access** in left menu
2. Click **Add New Database User**
3. Username: `kunchekalivaraprasad_db_user`
4. Password: `Vc9QjnNSmmRvQGhV`
5. Click **Add User**

---

## Step 2: Prepare Backend for Deployment

### Update Backend Files

1. **Backend is already configured** with MongoDB connection string
2. Verify `Procfile` exists in `/backend` folder:
   ```
   web: gunicorn app:app
   ```
3. Verify `requirements.txt` has `gunicorn` and `python-dotenv`

### Push to GitHub (if not done)

```bash
# In your project root
git init
git add .
git commit -m "Initial commit"
git branch -M main
git remote add origin https://github.com/YOUR_USERNAME/photography-portfolio.git
git push -u origin main
```

---

## Step 3: Deploy Backend to Render

### Create Render Account

1. Go to [render.com](https://render.com)
2. Sign up with GitHub account
3. Click **Connect GitHub account**
4. Allow Render to access your repository

### Deploy Service

1. Dashboard → **New +** → **Web Service**
2. Select your GitHub repo: `photography-portfolio`
3. Configure:
   - **Name**: `photography-portfolio-backend`
   - **Root Directory**: `backend`
   - **Runtime**: `Python 3`
   - **Build Command**: `pip install -r requirements.txt`
   - **Start Command**: `gunicorn app:app`

### Add Environment Variables

In Render dashboard for your service:

1. Go to **Environment** tab
2. Add these variables:

   ```
   MONGODB_URI=mongodb+srv://kunchekalivaraprasad_db_user:Vc9QjnNSmmRvQGhV@cluster0.yhzusvl.mongodb.net/?appName=Cluster0
   SECRET_KEY=your-super-secret-key-change-this-12345
   ADMIN_USERNAME=admin
   ADMIN_PASSWORD=your-secure-password-here
   FLASK_ENV=production
   ```

3. Click **Deploy** button
4. Wait 3-5 minutes for deployment
5. Your backend URL will be: `https://photography-portfolio-backend.onrender.com`
6. **Save this URL** - you'll need it for frontend

---

## Step 4: Update Frontend for Production

### Create .env.production

In `/frontend` folder, create `.env.production`:

```env
VITE_API_URL=https://photography-portfolio-backend.onrender.com
```

Replace the URL with your actual Render backend URL.

### Update Frontend Files (Already Done)

- Frontend now uses `getApiUrl()` from `utils/api.ts`
- All API calls automatically use the environment variable
- Fallback to `http://localhost:5000` for local development

### Test Locally

```bash
cd frontend
npm run build
npm run preview
```

---

## Step 5: Deploy Frontend to Vercel

### Create Vercel Account

1. Go to [vercel.com](https://vercel.com)
2. Sign up with GitHub account
3. Click **Connect GitHub account**

### Deploy

1. Dashboard → **Import Project**
2. Select your GitHub repo: `photography-portfolio`
3. Configure:
   - **Framework**: Vite
   - **Root Directory**: `frontend`
   - **Build Command**: `npm run build`
   - **Output Directory**: `dist`

### Add Environment Variables

1. In Vercel project settings → **Environment Variables**
2. Add:
   ```
   VITE_API_URL=https://photography-portfolio-backend.onrender.com
   ```
3. Apply to **Production** environment

### Deploy

1. Click **Deploy** button
2. Wait 2-3 minutes for deployment
3. Your frontend URL will be: `https://your-project.vercel.app`
4. Visit the URL to see your live portfolio!

---

## Step 6: Configure MongoDB Whitelist (Important!)

1. Go back to MongoDB Atlas → **Network Access**
2. Click **Add IP Address**
3. Enter: `0.0.0.0/0` (allows all IPs - for development/portfolio)
   - **Better**: Whitelist only Render IP (see Render dashboard for IP)
4. Click **Confirm**

---

## Step 7: Test Production Deployment

### Test Backend

Open in browser:
```
https://photography-portfolio-backend.onrender.com/
```

Should see: `Hello from Flask backend!`

### Test Admin Login

1. Visit frontend URL
2. Click **Admin** in navbar
3. Login with:
   - Username: `admin`
   - Password: (the password you set in Render env vars)

### Test Image Upload

1. Go to Admin Dashboard → **Upload Media**
2. Upload a test image
3. Verify it appears on Home page carousel

---

## 📝 Environment Variables Reference

### Backend (.env or Render dashboard)

```env
MONGODB_URI=your-connection-string
SECRET_KEY=change-this-to-something-random
ADMIN_USERNAME=admin
ADMIN_PASSWORD=your-password
FLASK_ENV=production
```

### Frontend (.env.production)

```env
VITE_API_URL=your-backend-url
```

---

## 🔧 Troubleshooting

### Backend won't start
- Check logs in Render dashboard
- Verify `Procfile` exists in root of backend folder
- Ensure `gunicorn` is in `requirements.txt`

### Frontend can't connect to backend
- Check `.env.production` has correct backend URL
- Run `npm run build` after changing env vars
- Check browser console for CORS errors
- Verify backend is running on Render

### MongoDB connection fails
- Verify connection string is correct
- Check IP whitelist in MongoDB Atlas
- Ensure database user exists with correct password

### Uploads not persisting
- Render uses ephemeral storage - files delete on redeploy
- **Recommendation**: Use Cloudinary free tier (25GB/month)
- [Setup Cloudinary](#optional-cloudinary-setup)

---

## Optional: Cloudinary Setup (Recommended)

For persistent image storage, use Cloudinary free tier:

1. Sign up at [cloudinary.com](https://cloudinary.com/users/register/free)
2. Copy your **Cloud Name** and **API Key**
3. Update Render env variables:
   ```
   CLOUDINARY_CLOUD_NAME=your-cloud-name
   CLOUDINARY_API_KEY=your-api-key
   CLOUDINARY_API_SECRET=your-api-secret
   ```
4. Modify backend `app.py` to use Cloudinary for uploads
   - Replace local file storage with Cloudinary SDK
   - Images upload to Cloudinary CDN instead

---

## 🌐 Optional: Custom Domain

### Add Custom Domain to Vercel

1. Vercel Project → **Settings** → **Domains**
2. Enter your domain (e.g., `yourportfolio.com`)
3. Add DNS records as shown by Vercel
4. Frontend is now accessible at `https://yourportfolio.com`

### Backend Custom Domain (Advanced)

- Render free tier doesn't support custom domains
- Keep backend on `photography-portfolio-backend.onrender.com`
- Update frontend env var if needed

---

## ⏰ Performance Tips

### Keep Backend Warm
- Render free tier sleeps after 15 min inactivity
- Use free service like [UptimeRobot](https://uptimerobot.com)
- Add monitor to ping backend every 5 minutes
- Keeps backend running all the time

### Optimize Frontend
- Vercel automatically optimizes on every deploy
- Images optimized by Vercel edge network
- No additional configuration needed

---

## 📊 Monitoring

### Vercel Analytics
- Built-in, no setup needed
- Dashboard shows page performance

### Render Logs
- Render dashboard shows backend logs
- Useful for debugging deployment issues

### MongoDB Atlas
- Dashboard shows database stats
- Storage usage visible in real-time

---

## 💾 Backups & Maintenance

### Database Backups
- MongoDB Atlas: Auto-backups with free plan (5 most recent)
- Manual backup: Export from MongoDB Atlas console

### Code Backups
- GitHub automatically backs up your code
- No additional action needed

---

## Next Steps

1. ✅ MongoDB Atlas ready
2. ✅ Backend deployed on Render
3. ✅ Frontend deployed on Vercel
4. 📸 Upload sample images via admin panel
5. 🌐 Share your portfolio with friends!

---

## Support & Debugging

### Common Issues

| Issue | Solution |
|-------|----------|
| 502 Bad Gateway | Restart service on Render |
| Images not loading | Check Cloudinary config or image URLs |
| Login not working | Verify `ADMIN_USERNAME` and `ADMIN_PASSWORD` |
| Build fails | Check `package.json` dependencies |
| Database won't connect | Whitelist IP in MongoDB Atlas |

### Get Help

- Render docs: [render.com/docs](https://render.com/docs)
- Vercel docs: [vercel.com/docs](https://vercel.com/docs)
- MongoDB docs: [docs.mongodb.com](https://docs.mongodb.com)

---

**Congratulations! Your Photography Portfolio is now live! 🎉**

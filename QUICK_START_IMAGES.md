## Quick Start Guide - Add Test Images

This guide shows you how to quickly populate your photography portfolio with test images.

### ⚡ Fastest Method: Manual Upload via Admin Dashboard

1. **Start both servers:**
   ```bash
   # Terminal 1
   cd frontend
   npm run dev
   
   # Terminal 2
   cd backend
   python app.py
   ```

2. **Open Admin Login:**
   - Go to `http://localhost:5174/admin/login`
   - Username: `admin`
   - Password: `admin123`

3. **Upload Test Images:**
   - Click "Upload Media"
   - For each image below, click "Select Files" or drag-drop
   - Fill in the metadata
   - Click "Upload Files"

4. **Use These Test Image URLs:**

   **Wedding Photos:**
   - Title: "Romantic Sunset Wedding"
     - URL: `https://images.unsplash.com/photo-1519741497674-611481863552?w=800&q=80`
   
   - Title: "Bride and Groom Exchange"
     - URL: `https://images.unsplash.com/photo-1519225421980-715cb0215aed?w=800&q=80`
   
   - Title: "Elegant Wedding Reception"
     - URL: `https://images.unsplash.com/photo-1511578314322-379afb476865?w=800&q=80`

   **Portrait Photos:**
   - Title: "Professional Headshot"
     - URL: `https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=800&q=80`
   
   - Title: "Candid Portrait in Nature"
     - URL: `https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=800&q=80`
   
   - Title: "Fashion Portrait"
     - URL: `https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=800&q=80`

   **Nature Photos:**
   - Title: "Mountain Peak Sunrise"
     - URL: `https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=800&q=80`
   
   - Title: "Ocean Waves at Sunset"
     - URL: `https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=800&q=80`
   
   - Title: "Forest Path Adventure"
     - URL: `https://images.unsplash.com/photo-1441974231531-c6227db76b6e?w=800&q=80`

   **Event Photos:**
   - Title: "Corporate Conference Event"
     - URL: `https://images.unsplash.com/photo-1552664730-d307ca884978?w=800&q=80`
   
   - Title: "Birthday Party Celebration"
     - URL: `https://images.unsplash.com/photo-1519671482749-fd09be7ccebf?w=800&q=80`
   
   - Title: "Music Festival Performance"
     - URL: `https://images.unsplash.com/photo-1533537411728-e983eb97cd4c?w=800&q=80`

   **Travel Photos:**
   - Title: "Ancient Temple Architecture"
     - URL: `https://images.unsplash.com/photo-1506202622220-37db792e947c?w=800&q=80`
   
   - Title: "Tropical Beach Paradise"
     - URL: `https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=800&q=80`
   
   - Title: "Urban City Streets"
     - URL: `https://images.unsplash.com/photo-1480714378408-67cf0d13bc1b?w=800&q=80`

   **Cinematic Photos:**
   - Title: "Dramatic Storm Clouds"
     - URL: `https://images.unsplash.com/photo-1418985991508-e47386611119?w=800&q=80`
   
   - Title: "Moody Film Noir Scene"
     - URL: `https://images.unsplash.com/photo-1459749411175-04bf5292ceea?w=800&q=80`
   
   - Title: "Golden Hour Silhouette"
     - URL: `https://images.unsplash.com/photo-1495616810223-4d98c6e9c869?w=800&q=80`

### ✅ After Adding Images:

1. **View Public Gallery:**
   - Go to `http://localhost:5174/portfolio`
   - Click category filters to see images by type
   - Click images to view in lightbox

2. **Manage Images:**
   - Go to `http://localhost:5174/admin/media`
   - View all uploaded images
   - Delete or edit as needed

3. **View Videos Tab:**
   - Go to `http://localhost:5174/videos`
   - (No test videos yet, but functionality is ready)

### 🎨 Test Different Features:

- **Search:** Use the search bar in portfolio to find images by title
- **Filter:** Click category buttons to filter by type
- **Responsive:** Resize browser to test mobile layouts
- **Admin Dashboard:** Go to `/admin` to see stats and controls
- **Contact Form:** Go to `/contact` to test contact functionality

### 📝 Notes:

- All test images are from Unsplash (free to use)
- Maximum image size: 5MB for web
- Supported formats: JPG, PNG, GIF
- Images are displayed with optimization
- Database is stored in MongoDB (local or cloud)

### 🐛 Troubleshooting:

**Images don't show after upload:**
- Ensure backend is running (`python app.py`)
- Check browser console for errors
- Verify MongoDB connection

**Can't login to admin:**
- Default credentials: `admin` / `admin123`
- Check backend is running
- Clear browser cookies if issues persist

**Upload button disabled:**
- Select at least one image first
- Check file size is reasonable
- Try refreshing page

---

Enjoy testing your photography portfolio! 📸

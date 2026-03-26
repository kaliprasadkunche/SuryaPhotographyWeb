# Test Images for Photography Portfolio

This document provides instructions on how to add test images to your portfolio for development and testing.

## Option 1: Using the Seed Script (Recommended)

If you have MongoDB configured locally, you can use the automated seed script:

```bash
cd backend
python seed_data.py
```

This will insert 18 test images with the following distribution:

- **Wedding** (3 images): Sunset ceremony, vows exchange, reception
- **Portrait** (3 images): Headshot, nature portrait, fashion portrait
- **Nature** (3 images): Mountain sunrise, ocean waves, forest path
- **Events** (3 images): Corporate conference, birthday party, music festival
- **Travel** (3 images): Ancient temple, tropical beach, urban city streets
- **Cinematic** (3 images): Storm clouds, film noir, golden hour silhouette

All images are sourced from Unsplash (free to use).

## Option 2: Manual Upload via Admin Dashboard

1. Start the development servers:
   ```bash
   # Terminal 1: Frontend
   cd frontend
   npm run dev
   
   # Terminal 2: Backend
   cd backend
   python app.py
   ```

2. Go to `http://localhost:5174/admin/login`

3. Login with credentials:
   - Username: `admin`
   - Password: `admin123`

4. Click "Upload Media" and use these image URLs:

### Wedding Photos
```
https://images.unsplash.com/photo-1519741497674-611481863552?w=800&q=80
https://images.unsplash.com/photo-1519225421980-715cb0215aed?w=800&q=80
https://images.unsplash.com/photo-1511578314322-379afb476865?w=800&q=80
```

### Portrait Photos
```
https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=800&q=80
https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=800&q=80
https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=800&q=80
```

### Nature Photos
```
https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=800&q=80
https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=800&q=80
https://images.unsplash.com/photo-1441974231531-c6227db76b6e?w=800&q=80
```

### Event Photos
```
https://images.unsplash.com/photo-1552664730-d307ca884978?w=800&q=80
https://images.unsplash.com/photo-1519671482749-fd09be7ccebf?w=800&q=80
https://images.unsplash.com/photo-1533537411728-e983eb97cd4c?w=800&q=80
```

### Travel Photos
```
https://images.unsplash.com/photo-1506202622220-37db792e947c?w=800&q=80
https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=800&q=80
https://images.unsplash.com/photo-1480714378408-67cf0d13bc1b?w=800&q=80
```

### Cinematic Photos
```
https://images.unsplash.com/photo-1418985991508-e47386611119?w=800&q=80
https://images.unsplash.com/photo-1459749411175-04bf5292ceea?w=800&q=80
https://images.unsplash.com/photo-1495616810223-4d98c6e9c869?w=800&q=80
```

## Option 3: Add to MongoDB Directly

If you have MongoDB Compass or similar tool installed:

1. Connect to your MongoDB instance
2. Navigate to `photography` database
3. Create or select `media` collection
4. Insert documents with the following structure:

```json
{
  "_id": ObjectId(),
  "title": "Image Title",
  "description": "Image description",
  "category": "Wedding|Portrait|Nature|Events|Travel|Cinematic",
  "type": "image",
  "url": "https://images.unsplash.com/...",
  "public_id": "unique_id",
  "tags": ["tag1", "tag2"],
  "createdAt": ISODate()
}
```

## Testing Features

Once you have test images loaded, you can:

1. **View Gallery**: Go to `/portfolio` to see all images
2. **Filter by Category**: Click category buttons to filter
3. **Search**: Use search bar to find images by title
4. **View Lightbox**: Click any image to open full-screen lightbox
5. **Manage Images**: Go to `/admin/media` to view, edit, or delete
6. **Upload Videos**: Test video functionality with video URLs

## Notes

- All Unsplash images are free to use under the Unsplash License
- Images will be displayed at 800px width for optimal performance
- The seed script uses random creation dates for realistic data
- To clear test data, run `seed_data.py` again (it clears before inserting)

## Troubleshooting

### If seed_data.py doesn't work:

1. Check MongoDB connection:
   ```bash
   python -c "from pymongo import MongoClient; print(MongoClient('mongodb://localhost:27017').admin.command('ping'))"
   ```

2. Ensure pymongo is installed:
   ```bash
   pip install pymongo
   ```

3. Manually insert using the upload interface instead

### If images don't load in the app:

1. Check that the URLs are accessible (copy to browser address bar)
2. Check browser console for CORS errors
3. Verify backend is running and API endpoint is accessible
4. Check media collection has documents: `db.media.count_documents({})`

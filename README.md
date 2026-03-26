# Photography Portfolio Website

A premium full-stack photography portfolio website with React frontend, Python Flask backend, MongoDB, and Cloudinary.

## Tech Stack

- **Frontend**: React.js (Vite), TypeScript, Tailwind CSS, Framer Motion, Lucide Icons
- **Backend**: Python Flask, JWT, bcrypt, MongoDB
- **Database**: MongoDB Atlas
- **Media Storage**: Cloudinary
- **UI Library**: yet-another-react-lightbox, react-dropzone, react-hook-form

## Features

### Public Pages
- **Home**: Hero section with animations, stats, featured galleries, testimonials
- **Portfolio**: Advanced gallery with search, filtering, category selection, lightbox viewer
- **Videos**: Video gallery with modal player and metadata
- **About**: Professional bio, achievements, skills, equipment showcase
- **Contact**: Responsive contact form with validation, contact info, FAQ section

### Admin Dashboard
- **Login**: Secure JWT authentication with demo credentials
- **Dashboard**: Quick stats, navigation cards, logout functionality
- **Upload**: Drag-and-drop file upload, metadata form, multiple file support
- **Media Manager**: Grid view with search, category filter, edit/delete actions

## Setup Instructions

### Frontend Setup

1. Navigate to `frontend/` directory
   ```bash
   cd frontend
   ```

2. Install dependencies
   ```bash
   npm install
   ```

3. Run development server
   ```bash
   npm run dev
   ```

4. Open [http://localhost:5174](http://localhost:5174)

5. Build for production
   ```bash
   npm run build
   ```

### Backend Setup

1. Navigate to `backend/` directory
   ```bash
   cd backend
   ```

2. Create virtual environment
   ```bash
   python -m venv venv
   ```

3. Activate virtual environment
   ```bash
   # Windows
   venv\Scripts\activate
   
   # macOS/Linux
   source venv/bin/activate
   ```

4. Install dependencies
   ```bash
   pip install -r requirements.txt
   ```

5. Run Flask server
   ```bash
   python app.py
   ```

### Testing with Sample Images

The project includes a test data seeding script with 18 sample photography images.

1. Make sure MongoDB is running and configured
2. Run the seed script
   ```bash
   python seed_data.py
   ```

3. The script will:
   - Clear existing media
   - Insert 18 test images with metadata
   - Display summary by category

4. Test images include:
   - **Wedding**: 3 images (sunset ceremony, vows, reception)
   - **Portrait**: 3 images (headshot, nature, fashion)
   - **Nature**: 3 images (mountain, ocean, forest)
   - **Events**: 3 images (conference, birthday, festival)
   - **Travel**: 3 images (temple, beach, city streets)
   - **Cinematic**: 3 images (storm, noir, golden hour)

5. All images are from Unsplash (free to use, no authentication needed)

## Admin Access

**Default Credentials** (defined in `backend/app.py`):
- Username: `admin`
- Password: `admin123`

Change these in production!

## Environment Variables

Create `.env` file in `backend/` directory:

```env
MONGODB_URI=mongodb+srv://username:password@cluster.mongodb.net/photography
CLOUDINARY_CLOUD_NAME=your_cloud_name
CLOUDINARY_API_KEY=your_api_key
CLOUDINARY_API_SECRET=your_api_secret
SECRET_KEY=your_secret_key_here
ADMIN_USERNAME=admin
ADMIN_PASSWORD=admin123
```

## API Endpoints

### Public Routes
- `GET /api/media` - Get all media with optional filters
  - Query params: `category`, `type`
- `GET /api/media/<id>` - Get single media item
- `POST /api/contact` - Submit contact form

### Admin Routes (Requires JWT Token)
- `POST /api/admin/login` - Admin login
- `POST /api/media` - Upload new media
- `PUT /api/media/<id>` - Update media metadata
- `DELETE /api/media/<id>` - Delete media

## Deployment

### Frontend (Vercel)
1. Connect GitHub repository to Vercel
2. Set build command: `npm run build`
3. Set output directory: `dist`
4. Deploy

### Backend (Render)
1. Create new Web Service on Render
2. Connect GitHub repository
3. Set build command: `pip install -r requirements.txt`
4. Set start command: `python app.py`
5. Add environment variables
6. Deploy

## Responsive Design

All pages are fully responsive with optimized layouts for:
- Mobile (320px+)
- Tablet (768px+)
- Desktop (1024px+)
- Large screens (1280px+)

## Premium UI Features

- **Glassmorphism**: Semi-transparent glass effect backgrounds
- **Gradient Text**: Modern gradient text effects throughout
- **Animations**: Smooth Framer Motion animations on scroll
- **Icons**: Lucide icons for visual elements
- **Forms**: Validated forms with error states
- **Loading States**: Spinners and loading indicators
- **Dark Theme**: Professional dark mode design

## File Structure

```
photography-portfolio/
├── frontend/
│   ├── src/
│   │   ├── components/
│   │   │   └── Navbar.tsx
│   │   ├── pages/
│   │   │   ├── Home.tsx
│   │   │   ├── Portfolio.tsx
│   │   │   ├── Videos.tsx
│   │   │   ├── About.tsx
│   │   │   ├── Contact.tsx
│   │   │   ├── AdminLogin.tsx
│   │   │   ├── AdminDashboard.tsx
│   │   │   ├── Upload.tsx
│   │   │   └── MediaManager.tsx
│   │   ├── App.tsx
│   │   ├── main.tsx
│   │   └── index.css
│   └── package.json
├── backend/
│   ├── app.py
│   ├── seed_data.py
│   └── requirements.txt
└── README.md
```

## License

MIT

## Support

For issues or questions, please refer to the documentation or contact support.
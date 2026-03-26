"""
Helper script to add test images via API calls
This is useful if you don't want to deal with MongoDB directly
"""

import requests
import json
from typing import List, Dict

# Configuration
BASE_URL = "http://localhost:5000"
ADMIN_USERNAME = "admin"
ADMIN_PASSWORD = "admin123"

# Test images data
TEST_IMAGES = [
    {
        "title": "Romantic Sunset Wedding",
        "description": "A beautiful sunset wedding ceremony with golden hour lighting",
        "category": "Wedding",
        "url": "https://images.unsplash.com/photo-1519741497674-611481863552?w=800&q=80",
        "tags": "wedding,sunset,romantic,couple"
    },
    {
        "title": "Bride and Groom Exchange",
        "description": "Emotional moment of bride and groom exchanging vows",
        "category": "Wedding",
        "url": "https://images.unsplash.com/photo-1519225421980-715cb0215aed?w=800&q=80",
        "tags": "wedding,ceremony,emotional,vows"
    },
    {
        "title": "Elegant Wedding Reception",
        "description": "Beautifully decorated wedding reception hall with elegant setup",
        "category": "Wedding",
        "url": "https://images.unsplash.com/photo-1511578314322-379afb476865?w=800&q=80",
        "tags": "wedding,reception,elegant,decoration"
    },
    {
        "title": "Professional Headshot",
        "description": "Professional studio portrait with perfect lighting",
        "category": "Portrait",
        "url": "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=800&q=80",
        "tags": "portrait,professional,headshot,studio"
    },
    {
        "title": "Candid Portrait in Nature",
        "description": "Natural portrait with outdoor background and soft lighting",
        "category": "Portrait",
        "url": "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=800&q=80",
        "tags": "portrait,outdoor,natural,candid"
    },
    {
        "title": "Fashion Portrait",
        "description": "High fashion portrait with stylish clothing and makeup",
        "category": "Portrait",
        "url": "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=800&q=80",
        "tags": "portrait,fashion,style,professional"
    },
    {
        "title": "Mountain Peak Sunrise",
        "description": "Majestic mountain landscape at golden sunrise",
        "category": "Nature",
        "url": "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=800&q=80",
        "tags": "landscape,mountains,sunrise,nature"
    },
    {
        "title": "Ocean Waves at Sunset",
        "description": "Beautiful coastal landscape with dramatic ocean waves",
        "category": "Nature",
        "url": "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=800&q=80",
        "tags": "landscape,ocean,sunset,coastal"
    },
    {
        "title": "Forest Path Adventure",
        "description": "Serene forest landscape with winding path",
        "category": "Nature",
        "url": "https://images.unsplash.com/photo-1441974231531-c6227db76b6e?w=800&q=80",
        "tags": "landscape,forest,nature,adventure"
    },
    {
        "title": "Corporate Conference Event",
        "description": "Professional coverage of corporate conference with attendees",
        "category": "Events",
        "url": "https://images.unsplash.com/photo-1552664730-d307ca884978?w=800&q=80",
        "tags": "event,corporate,conference,business"
    },
    {
        "title": "Birthday Party Celebration",
        "description": "Fun and vibrant birthday party with decorations",
        "category": "Events",
        "url": "https://images.unsplash.com/photo-1519671482749-fd09be7ccebf?w=800&q=80",
        "tags": "event,party,celebration,birthday"
    },
    {
        "title": "Music Festival Performance",
        "description": "Live music performance at festival with crowd",
        "category": "Events",
        "url": "https://images.unsplash.com/photo-1533537411728-e983eb97cd4c?w=800&q=80",
        "tags": "event,music,festival,live"
    },
    {
        "title": "Ancient Temple Architecture",
        "description": "Stunning ancient temple with intricate architectural details",
        "category": "Travel",
        "url": "https://images.unsplash.com/photo-1506202622220-37db792e947c?w=800&q=80",
        "tags": "travel,architecture,temple,cultural"
    },
    {
        "title": "Tropical Beach Paradise",
        "description": "Pristine tropical beach with crystal clear water",
        "category": "Travel",
        "url": "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=800&q=80",
        "tags": "travel,beach,tropical,vacation"
    },
    {
        "title": "Urban City Streets",
        "description": "Vibrant street photography in busy urban city",
        "category": "Travel",
        "url": "https://images.unsplash.com/photo-1480714378408-67cf0d13bc1b?w=800&q=80",
        "tags": "travel,urban,city,street"
    },
    {
        "title": "Dramatic Storm Clouds",
        "description": "Cinematic landscape with dramatic storm clouds",
        "category": "Cinematic",
        "url": "https://images.unsplash.com/photo-1418985991508-e47386611119?w=800&q=80",
        "tags": "cinematic,drama,landscape,weather"
    },
    {
        "title": "Moody Film Noir Scene",
        "description": "Dark cinematic scene with dramatic lighting",
        "category": "Cinematic",
        "url": "https://images.unsplash.com/photo-1459749411175-04bf5292ceea?w=800&q=80",
        "tags": "cinematic,moody,dramatic,dark"
    },
    {
        "title": "Golden Hour Silhouette",
        "description": "Cinematic silhouette with beautiful golden hour light",
        "category": "Cinematic",
        "url": "https://images.unsplash.com/photo-1495616810223-4d98c6e9c869?w=800&q=80",
        "tags": "cinematic,golden hour,silhouette,dramatic"
    },
]

def get_auth_token() -> str:
    """Login and get JWT token"""
    print("Authenticating...")
    response = requests.post(
        f"{BASE_URL}/api/admin/login",
        json={"username": ADMIN_USERNAME, "password": ADMIN_PASSWORD}
    )
    
    if response.status_code != 200:
        raise Exception(f"Login failed: {response.text}")
    
    token = response.json().get('token')
    print(f"✓ Authenticated successfully")
    return token

def add_image(token: str, image_data: Dict) -> bool:
    """Add a single image via API"""
    headers = {"Authorization": f"Bearer {token}"}
    
    # Create form data (since the API expects multipart/form-data)
    # But since we're using image URLs directly, we'll send as JSON
    
    payload = {
        "title": image_data.get("title"),
        "description": image_data.get("description"),
        "category": image_data.get("category"),
        "tags": image_data.get("tags"),
        "url": image_data.get("url")  # Direct URL
    }
    
    # Note: The current API expects multipart file upload
    # For direct URLs, you may need to modify the backend
    # This is a workaround for testing
    
    try:
        # For now, this would need the backend to support direct URL insertion
        # Or use the upload form in the admin dashboard
        print(f"Note: Use admin dashboard to upload or modify backend to support direct URLs")
        return False
    except Exception as e:
        print(f"✗ Failed to add {image_data['title']}: {e}")
        return False

def print_instructions():
    """Print instructions for manual upload"""
    print("\n" + "="*60)
    print("Test Images - Manual Setup Instructions")
    print("="*60)
    print("\n1. Make sure both frontend and backend are running:")
    print("   Terminal 1: cd frontend && npm run dev")
    print("   Terminal 2: cd backend && python app.py")
    print("\n2. Go to http://localhost:5174/admin/login")
    print("\n3. Login with credentials:")
    print("   Username: admin")
    print("   Password: admin123")
    print("\n4. Click 'Upload Media' from dashboard")
    print("\n5. For each image, use these details:")
    print("-" * 60)
    
    categories = {}
    for img in TEST_IMAGES:
        cat = img['category']
        if cat not in categories:
            categories[cat] = []
        categories[cat].append(img)
    
    for category in sorted(categories.keys()):
        print(f"\n{category}:")
        for img in categories[category]:
            print(f"\n  Title: {img['title']}")
            print(f"  Description: {img['description']}")
            print(f"  Category: {img['category']}")
            print(f"  Tags: {img['tags']}")
            print(f"  Image URL: {img['url']}")
    
    print("\n" + "="*60)
    print("Or use one of these alternatives:")
    print("="*60)
    print("\nOption A: Database Seed Script")
    print("  cd backend && python seed_data.py")
    print("\nOption B: Direct URL Method")
    print("  You can paste image URLs directly in the upload form")
    print("  Instead of uploading files")
    print("\n" + "="*60 + "\n")

if __name__ == '__main__':
    try:
        print("\nTest Images Setup Tool")
        print("="*60)
        print("\nThis tool helps you add test images to your portfolio.\n")
        
        print_instructions()
        
        print("\nTo add test images:")
        print("1. Visit http://localhost:5174/admin/login")
        print("2. Login with admin/admin123")
        print("3. Click 'Upload Media'")
        print("4. Copy image URLs from above")
        print("5. Fill in the form and upload\n")
        
    except Exception as e:
        print(f"Error: {e}")
        import traceback
        traceback.print_exc()

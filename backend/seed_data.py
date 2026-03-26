"""
Seed database with test images for the photography portfolio
Run with: python seed_data.py
"""

import os
from pymongo import MongoClient
from datetime import datetime, timedelta
import random

# MongoDB connection
MONGODB_URI = os.environ.get('MONGODB_URI', 'mongodb://localhost:27017/photography')
client = MongoClient(MONGODB_URI)
db = client.get_database()

# Test data with images from Unsplash (free to use)
test_media = [
    # Wedding Photos
    {
        'title': 'Romantic Sunset Wedding',
        'description': 'A beautiful sunset wedding ceremony with golden hour lighting',
        'category': 'Wedding',
        'type': 'image',
        'url': 'https://images.unsplash.com/photo-1519741497674-611481863552?w=800&q=80',
        'public_id': 'wedding_sunset_001',
        'tags': ['wedding', 'sunset', 'romantic', 'couple'],
        'createdAt': datetime.utcnow() - timedelta(days=random.randint(1, 30))
    },
    {
        'title': 'Bride and Groom Exchange',
        'description': 'Emotional moment of bride and groom exchanging vows',
        'category': 'Wedding',
        'type': 'image',
        'url': 'https://images.unsplash.com/photo-1519225421980-715cb0215aed?w=800&q=80',
        'public_id': 'wedding_vows_001',
        'tags': ['wedding', 'ceremony', 'emotional', 'vows'],
        'createdAt': datetime.utcnow() - timedelta(days=random.randint(1, 30))
    },
    {
        'title': 'Elegant Wedding Reception',
        'description': 'Beautifully decorated wedding reception hall with elegant setup',
        'category': 'Wedding',
        'type': 'image',
        'url': 'https://images.unsplash.com/photo-1511578314322-379afb476865?w=800&q=80',
        'public_id': 'wedding_reception_001',
        'tags': ['wedding', 'reception', 'elegant', 'decoration'],
        'createdAt': datetime.utcnow() - timedelta(days=random.randint(1, 30))
    },

    # Portrait Photos
    {
        'title': 'Professional Headshot',
        'description': 'Professional studio portrait with perfect lighting',
        'category': 'Portrait',
        'type': 'image',
        'url': 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=800&q=80',
        'public_id': 'portrait_headshot_001',
        'tags': ['portrait', 'professional', 'headshot', 'studio'],
        'createdAt': datetime.utcnow() - timedelta(days=random.randint(1, 30))
    },
    {
        'title': 'Candid Portrait in Nature',
        'description': 'Natural portrait with outdoor background and soft lighting',
        'category': 'Portrait',
        'type': 'image',
        'url': 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=800&q=80',
        'public_id': 'portrait_nature_001',
        'tags': ['portrait', 'outdoor', 'natural', 'candid'],
        'createdAt': datetime.utcnow() - timedelta(days=random.randint(1, 30))
    },
    {
        'title': 'Fashion Portrait',
        'description': 'High fashion portrait with stylish clothing and makeup',
        'category': 'Portrait',
        'type': 'image',
        'url': 'https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=800&q=80',
        'public_id': 'portrait_fashion_001',
        'tags': ['portrait', 'fashion', 'style', 'professional'],
        'createdAt': datetime.utcnow() - timedelta(days=random.randint(1, 30))
    },

    # Nature/Landscape Photos
    {
        'title': 'Mountain Peak Sunrise',
        'description': 'Majestic mountain landscape at golden sunrise',
        'category': 'Nature',
        'type': 'image',
        'url': 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=800&q=80',
        'public_id': 'nature_mountain_001',
        'tags': ['landscape', 'mountains', 'sunrise', 'nature'],
        'createdAt': datetime.utcnow() - timedelta(days=random.randint(1, 30))
    },
    {
        'title': 'Ocean Waves at Sunset',
        'description': 'Beautiful coastal landscape with dramatic ocean waves',
        'category': 'Nature',
        'type': 'image',
        'url': 'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=800&q=80',
        'public_id': 'nature_ocean_001',
        'tags': ['landscape', 'ocean', 'sunset', 'coastal'],
        'createdAt': datetime.utcnow() - timedelta(days=random.randint(1, 30))
    },
    {
        'title': 'Forest Path Adventure',
        'description': 'Serene forest landscape with winding path',
        'category': 'Nature',
        'type': 'image',
        'url': 'https://images.unsplash.com/photo-1441974231531-c6227db76b6e?w=800&q=80',
        'public_id': 'nature_forest_001',
        'tags': ['landscape', 'forest', 'nature', 'adventure'],
        'createdAt': datetime.utcnow() - timedelta(days=random.randint(1, 30))
    },

    # Event Photos
    {
        'title': 'Corporate Conference Event',
        'description': 'Professional coverage of corporate conference with attendees',
        'category': 'Events',
        'type': 'image',
        'url': 'https://images.unsplash.com/photo-1552664730-d307ca884978?w=800&q=80',
        'public_id': 'events_conference_001',
        'tags': ['event', 'corporate', 'conference', 'business'],
        'createdAt': datetime.utcnow() - timedelta(days=random.randint(1, 30))
    },
    {
        'title': 'Birthday Party Celebration',
        'description': 'Fun and vibrant birthday party with decorations',
        'category': 'Events',
        'type': 'image',
        'url': 'https://images.unsplash.com/photo-1519671482749-fd09be7ccebf?w=800&q=80',
        'public_id': 'events_birthday_001',
        'tags': ['event', 'party', 'celebration', 'birthday'],
        'createdAt': datetime.utcnow() - timedelta(days=random.randint(1, 30))
    },
    {
        'title': 'Music Festival Performance',
        'description': 'Live music performance at festival with crowd',
        'category': 'Events',
        'type': 'image',
        'url': 'https://images.unsplash.com/photo-1533537411728-e983eb97cd4c?w=800&q=80',
        'public_id': 'events_festival_001',
        'tags': ['event', 'music', 'festival', 'live'],
        'createdAt': datetime.utcnow() - timedelta(days=random.randint(1, 30))
    },

    # Travel Photos
    {
        'title': 'Ancient Temple Architecture',
        'description': 'Stunning ancient temple with intricate architectural details',
        'category': 'Travel',
        'type': 'image',
        'url': 'https://images.unsplash.com/photo-1506202622220-37db792e947c?w=800&q=80',
        'public_id': 'travel_temple_001',
        'tags': ['travel', 'architecture', 'temple', 'cultural'],
        'createdAt': datetime.utcnow() - timedelta(days=random.randint(1, 30))
    },
    {
        'title': 'Tropical Beach Paradise',
        'description': 'Pristine tropical beach with crystal clear water',
        'category': 'Travel',
        'type': 'image',
        'url': 'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=800&q=80',
        'public_id': 'travel_beach_001',
        'tags': ['travel', 'beach', 'tropical', 'vacation'],
        'createdAt': datetime.utcnow() - timedelta(days=random.randint(1, 30))
    },
    {
        'title': 'Urban City Streets',
        'description': 'Vibrant street photography in busy urban city',
        'category': 'Travel',
        'type': 'image',
        'url': 'https://images.unsplash.com/photo-1480714378408-67cf0d13bc1b?w=800&q=80',
        'public_id': 'travel_city_001',
        'tags': ['travel', 'urban', 'city', 'street'],
        'createdAt': datetime.utcnow() - timedelta(days=random.randint(1, 30))
    },

    # Cinematic Photos
    {
        'title': 'Dramatic Storm Clouds',
        'description': 'Cinematic landscape with dramatic storm clouds',
        'category': 'Cinematic',
        'type': 'image',
        'url': 'https://images.unsplash.com/photo-1418985991508-e47386611119?w=800&q=80',
        'public_id': 'cinematic_storm_001',
        'tags': ['cinematic', 'drama', 'landscape', 'weather'],
        'createdAt': datetime.utcnow() - timedelta(days=random.randint(1, 30))
    },
    {
        'title': 'Moody Film Noir Scene',
        'description': 'Dark cinematic scene with dramatic lighting',
        'category': 'Cinematic',
        'type': 'image',
        'url': 'https://images.unsplash.com/photo-1459749411175-04bf5292ceea?w=800&q=80',
        'public_id': 'cinematic_noir_001',
        'tags': ['cinematic', 'moody', 'dramatic', 'dark'],
        'createdAt': datetime.utcnow() - timedelta(days=random.randint(1, 30))
    },
    {
        'title': 'Golden Hour Silhouette',
        'description': 'Cinematic silhouette with beautiful golden hour light',
        'category': 'Cinematic',
        'type': 'image',
        'url': 'https://images.unsplash.com/photo-1495616810223-4d98c6e9c869?w=800&q=80',
        'public_id': 'cinematic_golden_001',
        'tags': ['cinematic', 'golden hour', 'silhouette', 'dramatic'],
        'createdAt': datetime.utcnow() - timedelta(days=random.randint(1, 30))
    },
]

def clear_media():
    """Clear existing media collection"""
    db.media.delete_many({})
    print("✓ Cleared existing media")

def seed_media():
    """Insert test media into database"""
    result = db.media.insert_many(test_media)
    print(f"✓ Inserted {len(result.inserted_ids)} test images")
    return len(result.inserted_ids)

def display_summary():
    """Display summary of seeded data"""
    print("\n" + "="*60)
    print("Test Images Summary")
    print("="*60)
    
    categories = {}
    for item in db.media.find():
        cat = item.get('category', 'Unknown')
        categories[cat] = categories.get(cat, 0) + 1
    
    print(f"\nTotal Images: {db.media.count_documents({})}")
    print("\nBy Category:")
    for cat in sorted(categories.keys()):
        print(f"  • {cat}: {categories[cat]} images")
    
    print("\n" + "="*60)
    print("✓ Database seeding complete!")
    print("="*60 + "\n")

if __name__ == '__main__':
    try:
        print("\nSeeding test images into database...\n")
        clear_media()
        count = seed_media()
        display_summary()
        
    except Exception as e:
        print(f"Error during seeding: {e}")
        import traceback
        traceback.print_exc()
    finally:
        client.close()

from flask import Flask, request, jsonify, send_from_directory
from flask_cors import CORS
from pymongo import MongoClient
from bson.objectid import ObjectId
import cloudinary
import cloudinary.uploader
import jwt
import bcrypt
from datetime import datetime, timedelta
import os
import uuid
from werkzeug.utils import secure_filename
from pathlib import Path

app = Flask(__name__)
CORS(app)

# Setup upload folder for local storage
UPLOAD_FOLDER = Path(__file__).parent / 'uploads'
UPLOAD_FOLDER.mkdir(exist_ok=True)
app.config['UPLOAD_FOLDER'] = str(UPLOAD_FOLDER)
app.config['MAX_CONTENT_LENGTH'] = 50 * 1024 * 1024  # 50MB max

app.config['SECRET_KEY'] = os.environ.get('SECRET_KEY', 'super-secret-key')
MONGODB_URI = os.environ.get('MONGODB_URI', 'mongodb+srv://kunchekalivaraprasad_db_user:Vc9QjnNSmmRvQGhV@cluster0.yhzusvl.mongodb.net/photography_portfolio?retryWrites=true&w=majority&tlsAllowInvalidCertificates=true')

# Cloudinary config
cloudinary.config(
    cloud_name=os.environ.get('CLOUDINARY_CLOUD_NAME', 'your_cloud_name'),
    api_key=os.environ.get('CLOUDINARY_API_KEY', 'your_api_key'),
    api_secret=os.environ.get('CLOUDINARY_API_SECRET', 'your_api_secret')
)

client = MongoClient(MONGODB_URI)
db = client['photography_portfolio']

# Setup default admin user if not exists
ADMIN_USERNAME = os.environ.get('ADMIN_USERNAME', 'admin')
ADMIN_PASSWORD = os.environ.get('ADMIN_PASSWORD', 'admin123')

if db.users.count_documents({'username': ADMIN_USERNAME}) == 0:
    hashed = bcrypt.hashpw(ADMIN_PASSWORD.encode('utf-8'), bcrypt.gensalt())
    db.users.insert_one({
        'username': ADMIN_USERNAME,
        'password': hashed,
        'name': 'Photographer',
        'email': 'photo@example.com',
        'phone': '+1 (555) 000-0000',
        'description': 'Professional Photographer',
        'instagramId': '@photographer',
        'location': 'Your City',
        'aboutMe': '',
        'myStory': '',
        'skills': '',
        'equipment': '',
        'logo': ''
    })


def verify_jwt(token):
    try:
        data = jwt.decode(token, app.config['SECRET_KEY'], algorithms=['HS256'])
        return data
    except Exception:
        return None


@app.route('/uploads/<filename>')
def serve_upload(filename):
    try:
        return send_from_directory(app.config['UPLOAD_FOLDER'], filename)
    except FileNotFoundError:
        return jsonify({'error': 'File not found'}), 404


@app.route('/')
def hello():
    return 'Hello from Flask backend!'


@app.route('/api/admin/login', methods=['POST'])
def login():
    payload = request.json
    username = payload.get('username')
    password = payload.get('password')

    if not username or not password:
        return jsonify({'error': 'Missing fields'}), 400

    user = db.users.find_one({'username': username})
    if not user:
        return jsonify({'error': 'Invalid credentials'}), 401

    if not bcrypt.checkpw(password.encode('utf-8'), user['password']):
        return jsonify({'error': 'Invalid credentials'}), 401

    token = jwt.encode(
        {'user_id': str(user['_id']), 'exp': datetime.utcnow() + timedelta(hours=6)},
        app.config['SECRET_KEY'],
        algorithm='HS256'
    )

    return jsonify({'token': token})


@app.route('/api/admin/profile', methods=['GET', 'PUT'])
def admin_profile():
    token_header = request.headers.get('Authorization', '')
    if not token_header.startswith('Bearer '):
        return jsonify({'error': 'Unauthorized'}), 401

    token = token_header.replace('Bearer ', '')
    decoded = verify_jwt(token)
    if not decoded:
        return jsonify({'error': 'Invalid token'}), 401

    user_id = decoded.get('user_id')
    user = db.users.find_one({'_id': ObjectId(user_id)})
    if not user:
        return jsonify({'error': 'User not found'}), 404

    if request.method == 'GET':
        return jsonify({
            '_id': str(user['_id']),
            'username': user.get('username'),
            'name': user.get('name', ''),
            'email': user.get('email', ''),
            'phone': user.get('phone', ''),
            'description': user.get('description', ''),
            'instagramId': user.get('instagramId', ''),
            'location': user.get('location', ''),
            'aboutMe': user.get('aboutMe', ''),
            'myStory': user.get('myStory', ''),
            'skills': user.get('skills', ''),
            'equipment': user.get('equipment', ''),
            'logo': user.get('logo', '')
        })

    # PUT - Update profile
    payload = request.json
    update_data = {}
    
    allowed_fields = ['name', 'email', 'phone', 'description', 'instagramId', 'location', 'aboutMe', 'myStory', 'skills', 'equipment', 'logo']
    for field in allowed_fields:
        if payload.get(field) is not None:
            update_data[field] = payload[field]

    if update_data:
        db.users.update_one({'_id': ObjectId(user_id)}, {'$set': update_data})

    updated_user = db.users.find_one({'_id': ObjectId(user_id)})
    return jsonify({
        '_id': str(updated_user['_id']),
        'username': updated_user.get('username'),
        'name': updated_user.get('name', ''),
        'email': updated_user.get('email', ''),
        'phone': updated_user.get('phone', ''),
        'description': updated_user.get('description', ''),
        'instagramId': updated_user.get('instagramId', ''),
        'location': updated_user.get('location', ''),
        'aboutMe': updated_user.get('aboutMe', ''),
        'myStory': updated_user.get('myStory', ''),
        'skills': updated_user.get('skills', ''),
        'equipment': updated_user.get('equipment', ''),
        'logo': updated_user.get('logo', '')
    })


@app.route('/api/upload-logo', methods=['POST'])
def upload_logo():
    token_header = request.headers.get('Authorization', '')
    if not token_header.startswith('Bearer '):
        return jsonify({'error': 'Unauthorized'}), 401

    token = token_header.replace('Bearer ', '')
    if not verify_jwt(token):
        return jsonify({'error': 'Invalid token'}), 401

    file = request.files.get('file')
    if not file:
        return jsonify({'error': 'No file provided'}), 400

    # Save file locally
    filename = secure_filename(f"logo_{uuid.uuid4()}_{file.filename}")
    filepath = os.path.join(app.config['UPLOAD_FOLDER'], filename)
    file.save(filepath)
    
    # Create secure URL for serving the file
    file_url = f"/uploads/{filename}"

    return jsonify({
        'url': file_url,
        'filename': filename,
        'message': 'Logo uploaded successfully'
    }), 201


@app.route('/api/media', methods=['GET', 'POST'])
def media_collection():
    if request.method == 'GET':
        category = request.args.get('category')
        media_type = request.args.get('type')

        query = {}
        if category and category != 'All':
            query['category'] = category
        if media_type:
            query['type'] = media_type

        items = list(db.media.find(query).sort('createdAt', -1))
        for item in items:
            item['_id'] = str(item['_id'])
        return jsonify(items)

    # POST
    token_header = request.headers.get('Authorization', '')
    if not token_header.startswith('Bearer '):
        return jsonify({'error': 'Unauthorized'}), 401

    token = token_header.replace('Bearer ', '')
    if not verify_jwt(token):
        return jsonify({'error': 'Invalid token'}), 401

    file = request.files.get('file')
    title = request.form.get('title')
    description = request.form.get('description')
    category = request.form.get('category', 'General')
    tags = [tag.strip() for tag in request.form.get('tags', '').split(',') if tag.strip()]

    if not file or not title:
        return jsonify({'error': 'Missing fields'}), 400

    # Save file locally
    filename = secure_filename(f"{uuid.uuid4()}_{file.filename}")
    filepath = os.path.join(app.config['UPLOAD_FOLDER'], filename)
    file.save(filepath)
    
    # Determine file type
    file_ext = os.path.splitext(file.filename)[1].lower()
    is_video = file_ext in ['.mp4', '.mov', '.avi', '.mkv', '.webm']
    
    # Create secure URL for serving the file
    file_url = f"/uploads/{filename}"

    item = {
        'title': title,
        'description': description,
        'category': category,
        'tags': tags,
        'url': file_url,
        'filename': filename,
        'type': 'video' if is_video else 'image',
        'createdAt': datetime.utcnow()
    }
    result = db.media.insert_one(item)
    item['_id'] = str(result.inserted_id)
    return jsonify(item), 201


@app.route('/api/media/<id>', methods=['GET', 'PUT', 'DELETE'])
def media_item(id):
    if request.method == 'GET':
        item = db.media.find_one({'_id': ObjectId(id)})
        if not item:
            return jsonify({'error': 'Not found'}), 404
        item['_id'] = str(item['_id'])
        return jsonify(item)

    token_header = request.headers.get('Authorization', '')
    if not token_header.startswith('Bearer '):
        return jsonify({'error': 'Unauthorized'}), 401

    token = token_header.replace('Bearer ', '')
    if not verify_jwt(token):
        return jsonify({'error': 'Invalid token'}), 401

    item = db.media.find_one({'_id': ObjectId(id)})
    if not item:
        return jsonify({'error': 'Not found'}), 404

    if request.method == 'DELETE':
        # Delete local file if it exists
        if 'filename' in item:
            filepath = os.path.join(app.config['UPLOAD_FOLDER'], item['filename'])
            if os.path.exists(filepath):
                os.remove(filepath)
        db.media.delete_one({'_id': ObjectId(id)})
        return jsonify({'message': 'Deleted'})

    # PUT
    payload = request.json
    update_data = {}
    for field in ['title', 'description', 'category', 'tags']:
        if payload.get(field) is not None:
            update_data[field] = payload[field]

    if update_data:
        db.media.update_one({'_id': ObjectId(id)}, {'$set': update_data})

    item = db.media.find_one({'_id': ObjectId(id)})
    item['_id'] = str(item['_id'])
    return jsonify(item)


@app.route('/api/contact', methods=['POST'])
def contact():
    payload = request.json
    if not payload:
        return jsonify({'error': 'Missing data'}), 400

    contact_data = {
        'name': payload.get('name'),
        'email': payload.get('email'),
        'message': payload.get('message'),
        'createdAt': datetime.utcnow()
    }
    db.contacts.insert_one(contact_data)
    return jsonify({'message': 'Message received'})


if __name__ == '__main__':
    app.run(debug=True, host='0.0.0.0')
import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowLeft, Save, Mail, Phone, MapPin, Instagram, User, Upload as UploadIcon } from 'lucide-react';
import axios from 'axios';

const AdminProfile = () => {
  const navigate = useNavigate();
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');
  const [logoPreview, setLogoPreview] = useState<string>('');
  const [logoFile, setLogoFile] = useState<File | null>(null);

  const [profile, setProfile] = useState({
    name: '',
    email: '',
    phone: '',
    description: '',
    instagramId: '',
    location: '',
    aboutMe: '',
    myStory: '',
    skills: '',
    equipment: '',
    logo: ''
  });

  // Fetch admin profile
  useEffect(() => {
    const fetchProfile = async () => {
      try {
        const token = localStorage.getItem('token');
        if (!token) {
          navigate('/admin/login');
          return;
        }

        const response = await axios.get('http://localhost:5000/api/admin/profile', {
          headers: { Authorization: `Bearer ${token}` }
        });

        setProfile(response.data);
        if (response.data.logo) {
          setLogoPreview(response.data.logo);
        }
      } catch (err) {
        console.error('Failed to fetch profile:', err);
        setError('Failed to load profile');
      } finally {
        setLoading(false);
      }
    };

    fetchProfile();
  }, [navigate]);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setProfile(prev => ({
      ...prev,
      [name]: value
    }));
    setError('');
  };

  const handleLogoChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      setLogoFile(file);
      const reader = new FileReader();
      reader.onloadend = () => {
        setLogoPreview(reader.result as string);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
    setMessage('');
    setError('');

    try {
      const token = localStorage.getItem('token');
      if (!token) {
        navigate('/admin/login');
        return;
      }

      let logoPath = profile.logo;

      // Upload logo if a new file is selected
      if (logoFile) {
        const formData = new FormData();
        formData.append('file', logoFile);
        formData.append('type', 'logo');

        try {
          const logoResponse = await axios.post('http://localhost:5000/api/upload-logo', formData, {
            headers: { 
              'Content-Type': 'multipart/form-data',
              Authorization: `Bearer ${token}`
            }
          });
          logoPath = logoResponse.data.url;
        } catch (logoErr) {
          console.error('Failed to upload logo:', logoErr);
          setError('Failed to upload logo. Please try again.');
          setSaving(false);
          return;
        }
      }

      await axios.put('http://localhost:5000/api/admin/profile', {
        ...profile,
        logo: logoPath
      }, {
        headers: { Authorization: `Bearer ${token}` }
      });

      setMessage('Profile updated successfully!');
      setLogoFile(null);
      setTimeout(() => setMessage(''), 3000);
    } catch (err) {
      console.error('Failed to update profile:', err);
      setError('Failed to save profile. Please try again.');
    } finally {
      setSaving(false);
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-black via-gray-900 to-purple-900/20 text-white flex items-center justify-center pt-20">
        <div className="text-2xl font-light">Loading profile...</div>
      </div>
    );
  }

  const fadeInUp = {
    initial: { opacity: 0, y: 30 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: 0.6 }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-black via-gray-900 to-purple-900/20 text-white pt-20 pb-12">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div
          initial="initial"
          animate="animate"
          variants={fadeInUp}
          className="flex items-center gap-4 mb-12"
        >
          <button
            onClick={() => navigate('/admin')}
            className="p-2 hover:bg-white/10 rounded-lg transition-colors"
          >
            <ArrowLeft className="w-6 h-6" />
          </button>
          <div>
            <h1 className="text-4xl sm:text-5xl font-bold">Admin Profile</h1>
            <p className="text-gray-400 mt-2">Update your personal and professional details</p>
          </div>
        </motion.div>

        {/* Messages */}
        {message && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            className="mb-6 p-4 bg-green-500/20 border border-green-500/50 rounded-lg text-green-400"
          >
            ✓ {message}
          </motion.div>
        )}

        {error && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            className="mb-6 p-4 bg-red-500/20 border border-red-500/50 rounded-lg text-red-400"
          >
            ✕ {error}
          </motion.div>
        )}

        {/* Profile Form */}
        <motion.form
          initial="initial"
          animate="animate"
          variants={fadeInUp}
          onSubmit={handleSave}
          className="space-y-8"
        >
          {/* Section 1: Contact Information */}
          <div className="border-t border-white/10 pt-8">
            <h2 className="text-2xl font-bold mb-6">Contact Information</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {/* Full Name */}
              <div>
                <label className="block text-sm font-medium text-gray-300 mb-2">
                  <div className="flex items-center gap-2 mb-1">
                    <User className="w-4 h-4" />
                    Full Name
                  </div>
                </label>
                <input
                  type="text"
                  name="name"
                  value={profile.name}
                  onChange={handleChange}
                  placeholder="Your full name"
                  className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-lg text-white placeholder-gray-500 focus:border-white/30 focus:outline-none transition-colors"
                />
              </div>

              {/* Email */}
              <div>
                <label className="block text-sm font-medium text-gray-300 mb-2">
                  <div className="flex items-center gap-2 mb-1">
                    <Mail className="w-4 h-4" />
                    Email Address
                  </div>
                </label>
                <input
                  type="email"
                  name="email"
                  value={profile.email}
                  onChange={handleChange}
                  placeholder="your.email@example.com"
                  className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-lg text-white placeholder-gray-500 focus:border-white/30 focus:outline-none transition-colors"
                />
              </div>

              {/* Phone */}
              <div>
                <label className="block text-sm font-medium text-gray-300 mb-2">
                  <div className="flex items-center gap-2 mb-1">
                    <Phone className="w-4 h-4" />
                    Phone Number
                  </div>
                </label>
                <input
                  type="tel"
                  name="phone"
                  value={profile.phone}
                  onChange={handleChange}
                  placeholder="+1 (555) 000-0000"
                  className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-lg text-white placeholder-gray-500 focus:border-white/30 focus:outline-none transition-colors"
                />
              </div>

              {/* Location */}
              <div>
                <label className="block text-sm font-medium text-gray-300 mb-2">
                  <div className="flex items-center gap-2 mb-1">
                    <MapPin className="w-4 h-4" />
                    Location
                  </div>
                </label>
                <input
                  type="text"
                  name="location"
                  value={profile.location}
                  onChange={handleChange}
                  placeholder="City, Country"
                  className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-lg text-white placeholder-gray-500 focus:border-white/30 focus:outline-none transition-colors"
                />
              </div>

              {/* Instagram ID */}
              <div>
                <label className="block text-sm font-medium text-gray-300 mb-2">
                  <div className="flex items-center gap-2 mb-1">
                    <Instagram className="w-4 h-4" />
                    Instagram ID
                  </div>
                </label>
                <input
                  type="text"
                  name="instagramId"
                  value={profile.instagramId}
                  onChange={handleChange}
                  placeholder="@yourinstagram"
                  className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-lg text-white placeholder-gray-500 focus:border-white/30 focus:outline-none transition-colors"
                />
              </div>

              {/* Logo Upload */}
              <div className="md:col-span-2">
                <label className="block text-sm font-medium text-gray-300 mb-2">
                  <div className="flex items-center gap-2 mb-1">
                    <UploadIcon className="w-4 h-4" />
                    Logo Upload
                  </div>
                </label>
                <div className="border-2 border-dashed border-white/20 rounded-lg p-6 text-center hover:border-white/40 transition-colors cursor-pointer group">
                  <input
                    type="file"
                    accept="image/*"
                    onChange={handleLogoChange}
                    className="hidden"
                    id="logo-upload"
                  />
                  <label htmlFor="logo-upload" className="cursor-pointer block">
                    {logoPreview ? (
                      <div className="flex flex-col items-center">
                        <div className="mb-4 p-2 bg-white/10 rounded-lg inline-block">
                          <img 
                            src={logoPreview} 
                            alt="Logo preview" 
                            className="h-24 w-24 object-contain"
                          />
                        </div>
                        <p className="text-sm text-gray-300 mb-1">Logo uploaded</p>
                        <p className="text-xs text-gray-400">Click to change</p>
                      </div>
                    ) : (
                      <div>
                        <UploadIcon className="w-8 h-8 mx-auto mb-2 text-gray-400 group-hover:text-white transition-colors" />
                        <p className="text-sm text-gray-300">Click to upload your logo</p>
                        <p className="text-xs text-gray-400 mt-1">PNG, JPG, or SVG (Max 5MB)</p>
                      </div>
                    )}
                  </label>
                </div>
              </div>
            </div>

            {/* Professional Description */}
            <div className="mt-6">
              <label className="block text-sm font-medium text-gray-300 mb-2">
                Professional Summary
              </label>
              <textarea
                name="description"
                value={profile.description}
                onChange={handleChange}
                placeholder="Write a brief professional summary..."
                rows={3}
                className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-lg text-white placeholder-gray-500 focus:border-white/30 focus:outline-none transition-colors resize-none"
              />
            </div>
          </div>

          {/* Section 2: About & Story */}
          <div className="border-t border-white/10 pt-8">
            <h2 className="text-2xl font-bold mb-6">About You</h2>
            <div className="space-y-6">
              {/* About Me */}
              <div>
                <label className="block text-sm font-medium text-gray-300 mb-2">
                  About Me
                </label>
                <textarea
                  name="aboutMe"
                  value={profile.aboutMe}
                  onChange={handleChange}
                  placeholder="Tell visitors about yourself, your background, and your passion for photography..."
                  rows={4}
                  className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-lg text-white placeholder-gray-500 focus:border-white/30 focus:outline-none transition-colors resize-none"
                />
              </div>

              {/* My Story */}
              <div>
                <label className="block text-sm font-medium text-gray-300 mb-2">
                  My Story
                </label>
                <textarea
                  name="myStory"
                  value={profile.myStory}
                  onChange={handleChange}
                  placeholder="Share your photography journey, how you got started, and what drives your work..."
                  rows={4}
                  className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-lg text-white placeholder-gray-500 focus:border-white/30 focus:outline-none transition-colors resize-none"
                />
              </div>
            </div>
          </div>

          {/* Section 3: Skills & Equipment */}
          <div className="border-t border-white/10 pt-8">
            <h2 className="text-2xl font-bold mb-6">Expertise & Equipment</h2>
            <div className="space-y-6">
              {/* Skills & Expertise */}
              <div>
                <label className="block text-sm font-medium text-gray-300 mb-2">
                  Skills & Expertise
                </label>
                <textarea
                  name="skills"
                  value={profile.skills}
                  onChange={handleChange}
                  placeholder="List your skills and expertise. Example: Portrait Photography, Wedding Photography, Editing, Lighting, Composition, Color Grading, etc."
                  rows={4}
                  className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-lg text-white placeholder-gray-500 focus:border-white/30 focus:outline-none transition-colors resize-none"
                />
              </div>

              {/* Professional Equipment */}
              <div>
                <label className="block text-sm font-medium text-gray-300 mb-2">
                  Professional Equipment
                </label>
                <textarea
                  name="equipment"
                  value={profile.equipment}
                  onChange={handleChange}
                  placeholder="List your professional equipment. Example: Canon EOS R5, Sony A7R IV, Nikon Z9, Various lenses, Lighting gear, etc."
                  rows={4}
                  className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-lg text-white placeholder-gray-500 focus:border-white/30 focus:outline-none transition-colors resize-none"
                />
              </div>
            </div>
          </div>

          {/* Save Button */}
          <motion.div
            className="flex gap-4 pt-8 border-t border-white/10"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.3 }}
          >
            <button
              type="button"
              onClick={() => navigate('/admin')}
              className="flex-1 px-6 py-3 border border-white/20 text-white hover:bg-white/5 rounded-lg transition-colors font-medium"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={saving}
              className="flex-1 flex items-center justify-center gap-2 px-6 py-3 bg-gradient-to-r from-purple-600 to-pink-600 text-white rounded-lg hover:from-purple-700 hover:to-pink-700 transition-all font-medium disabled:opacity-50 disabled:cursor-not-allowed"
            >
              <Save className="w-5 h-5" />
              {saving ? 'Saving...' : 'Save All Changes'}
            </button>
          </motion.div>
        </motion.form>

        {/* Info Card */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
          className="mt-12 p-6 bg-blue-500/10 border border-blue-500/30 rounded-lg"
        >
          <h3 className="text-lg font-medium text-blue-300 mb-2">💡 Tip</h3>
          <p className="text-gray-300 text-sm">
            Your profile information will be displayed on your portfolio website. Keep it professional and up-to-date to make the best impression on potential clients.
          </p>
        </motion.div>
      </div>
    </div>
  );
};

export default AdminProfile;

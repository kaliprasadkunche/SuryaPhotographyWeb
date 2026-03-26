import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import axios from 'axios';
import { Edit2, Trash2, Loader, Grid, AlertCircle } from 'lucide-react';

const MediaManager = () => {
  const [media, setMedia] = useState<any[]>([]);
  const [filteredMedia, setFilteredMedia] = useState<any[]>([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [loading, setLoading] = useState(true);
  const [deleting, setDeleting] = useState<string | null>(null);
  const [selectedCategory, setSelectedCategory] = useState('All');

  const categories = ['All', 'Wedding', 'Portrait', 'Nature', 'Events', 'Travel', 'Cinematic', 'General'];

  const fetchMedia = async () => {
    try {
      setLoading(true);
      const res = await axios.get('http://localhost:5000/api/media');
      setMedia(res.data);
      setFilteredMedia(res.data);
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchMedia();
  }, []);

  useEffect(() => {
    let filtered = media;

    // Filter by category
    if (selectedCategory !== 'All') {
      filtered = filtered.filter((item) => item.category === selectedCategory);
    }

    // Filter by search term
    if (searchTerm) {
      filtered = filtered.filter((item) =>
        item.title?.toLowerCase().includes(searchTerm.toLowerCase()) ||
        item.description?.toLowerCase().includes(searchTerm.toLowerCase())
      );
    }

    setFilteredMedia(filtered);
  }, [media, searchTerm, selectedCategory]);

  const handleDelete = async (id: string) => {
    const token = localStorage.getItem('token');
    if (!token || !window.confirm('Are you sure you want to delete this item?')) return;

    setDeleting(id);
    try {
      await axios.delete(`http://localhost:5000/api/media/${id}`, {
        headers: { Authorization: `Bearer ${token}` },
      });
      fetchMedia();
    } catch (error) {
      console.error(error);
    } finally {
      setDeleting(null);
    }
  };

  const fadeInUp = {
    initial: { opacity: 0, y: 60 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: 0.8 }
  };

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1
      }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, scale: 0.8 },
    visible: { opacity: 1, scale: 1 }
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-black via-gray-900 to-purple-900/20 flex items-center justify-center pt-20">
        <div className="text-center">
          <Loader className="h-12 w-12 text-gradient animate-spin mx-auto mb-4" />
          <p className="text-gray-400">Loading media...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-black via-gray-900 to-purple-900/20 text-white pt-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* Header */}
        <motion.div
          initial="initial"
          whileInView="animate"
          viewport={{ once: true }}
          variants={{
            animate: {
              transition: {
                staggerChildren: 0.2
              }
            }
          }}
          className="mb-12"
        >
          <motion.div variants={fadeInUp} className="text-center mb-8">
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold mb-2">
              Manage <span className="text-gradient">Media</span>
            </h1>
            <p className="text-gray-300">Organize and delete your portfolio items</p>
          </motion.div>

          {/* Filters */}
          <motion.div
            variants={fadeInUp}
            className="flex flex-col sm:flex-row gap-4 justify-center"
          >
            <input
              type="text"
              placeholder="Search media..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="px-4 py-2 bg-gray-900/50 border border-gray-700/50 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500/50 text-white placeholder-gray-400"
            />
            <div className="flex flex-wrap gap-2 justify-center">
              {categories.map((cat) => (
                <button
                  key={cat}
                  onClick={() => setSelectedCategory(cat)}
                  className={`px-4 py-2 rounded-lg transition-all ${
                    selectedCategory === cat
                      ? 'bg-gradient-to-r from-purple-600 to-blue-600 text-white'
                      : 'bg-gray-800/50 text-gray-300 hover:bg-gray-700/50'
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>
          </motion.div>
        </motion.div>

        {/* Results Count */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="text-center mb-8"
        >
          <p className="text-gray-400">
            {filteredMedia.length} {filteredMedia.length === 1 ? 'item' : 'items'} found
          </p>
        </motion.div>

        {/* Media Grid */}
        <AnimatePresence mode="wait">
          {filteredMedia.length > 0 ? (
            <motion.div
              variants={containerVariants}
              initial="hidden"
              animate="visible"
              className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6"
            >
              {filteredMedia.map((item) => (
                <motion.div
                  key={item._id}
                  variants={itemVariants}
                  whileHover={{ y: -5 }}
                  className="group"
                >
                  <div className="card-premium overflow-hidden h-full flex flex-col">
                    {/* Image */}
                    <div className="relative aspect-square overflow-hidden rounded-lg mb-4">
                      <img
                        src={item.url}
                        alt={item.title}
                        className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-110"
                      />
                      <div className="absolute inset-0 bg-black/40 group-hover:bg-black/20 transition-colors"></div>

                      {/* Type Badge */}
                      <div className="absolute top-2 right-2 bg-black/60 px-2 py-1 rounded text-xs font-semibold">
                        {item.type === 'video' ? '🎬 Video' : '📷 Photo'}
                      </div>
                    </div>

                    {/* Content */}
                    <h3 className="font-semibold text-lg mb-1 line-clamp-1">{item.title}</h3>
                    <p className="text-gray-400 text-sm mb-2 line-clamp-2">{item.description || 'No description'}</p>
                    <div className="flex items-center justify-between mb-4 mt-auto">
                      <span className="text-xs text-gradient uppercase tracking-wider">{item.category}</span>
                      <span className="text-xs text-gray-500">{new Date(item.createdAt).toLocaleDateString()}</span>
                    </div>

                    {/* Actions */}
                    <div className="flex gap-2">
                      <button
                        className="flex-1 flex items-center justify-center space-x-2 px-4 py-2 bg-blue-600/20 border border-blue-600/50 rounded-lg hover:bg-blue-600/30 transition-colors"
                        title="Edit"
                      >
                        <Edit2 className="h-4 w-4" />
                        <span className="text-sm">Edit</span>
                      </button>
                      <button
                        onClick={() => handleDelete(item._id)}
                        disabled={deleting === item._id}
                        className="flex-1 flex items-center justify-center space-x-2 px-4 py-2 bg-red-600/20 border border-red-600/50 rounded-lg hover:bg-red-600/30 transition-colors disabled:opacity-50"
                      >
                        {deleting === item._id ? (
                          <>
                            <Loader className="h-4 w-4 animate-spin" />
                            <span className="text-sm">Deleting...</span>
                          </>
                        ) : (
                          <>
                            <Trash2 className="h-4 w-4" />
                            <span className="text-sm">Delete</span>
                          </>
                        )}
                      </button>
                    </div>
                  </div>
                </motion.div>
              ))}
            </motion.div>
          ) : (
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              className="text-center py-20"
            >
              <Grid className="h-16 w-16 text-gray-600 mx-auto mb-4" />
              <h3 className="text-2xl font-bold mb-4">No media found</h3>
              <p className="text-gray-400 mb-6">Try adjusting your filters or upload new media</p>
              <a href="/admin/upload" className="btn-premium inline-block">
                Upload New Media
              </a>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
};

export default MediaManager;
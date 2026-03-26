import { useState } from 'react';
import { motion } from 'framer-motion';
import { useDropzone } from 'react-dropzone';
import axios from 'axios';
import { Cloud, File, Loader, CheckCircle, AlertCircle, X, Upload as UploadIcon } from 'lucide-react';

const Upload = () => {
  const [files, setFiles] = useState<File[]>([]);
  const [status, setStatus] = useState<'idle' | 'uploading' | 'success' | 'error'>('idle');
  const [errorMsg, setErrorMsg] = useState('');
  const [metadata, setMetadata] = useState({
    title: '',
    description: '',
    category: 'General',
    tags: ''
  });

  const { getRootProps, getInputProps, isDragActive } = useDropzone({
    onDrop: (acceptedFiles) => {
      setFiles(prev => [...prev, ...acceptedFiles]);
    },
  });

  const handleRemoveFile = (index: number) => {
    setFiles(prev => prev.filter((_, i) => i !== index));
  };

  const handleUpload = async () => {
    const token = localStorage.getItem('token');
    if (!token) {
      setErrorMsg('Not authenticated. Please login first.');
      setStatus('error');
      return;
    }

    if (files.length === 0) {
      setErrorMsg('Please select at least one file');
      setStatus('error');
      return;
    }

    setStatus('uploading');
    setErrorMsg('');

    try {
      let successCount = 0;
      let failureCount = 0;

      for (const file of files) {
        const formData = new FormData();
        formData.append('file', file);
        formData.append('title', metadata.title || file.name);
        formData.append('description', metadata.description);
        formData.append('category', metadata.category);
        formData.append('tags', metadata.tags);

        try {
          await axios.post('http://localhost:5000/api/media', formData, {
            headers: {
              'Content-Type': 'multipart/form-data',
              Authorization: `Bearer ${token}`,
            },
          });
          successCount++;
        } catch (error: any) {
          console.error(`Failed to upload ${file.name}:`, error.response?.data || error.message);
          failureCount++;
        }
      }

      if (failureCount === 0) {
        setStatus('success');
        setFiles([]);
        setMetadata({ title: '', description: '', category: 'General', tags: '' });
      } else if (successCount > 0) {
        setErrorMsg(`Uploaded ${successCount} file(s), ${failureCount} failed.`);
        setStatus('error');
      } else {
        setErrorMsg('Failed to upload files. Make sure backend is running on port 5000.');
        setStatus('error');
      }
    } catch (error: any) {
      console.error('Upload error:', error);
      setErrorMsg('Failed to upload files. Please try again.');
      setStatus('error');
    }
  };

  const fadeInUp = {
    initial: { opacity: 0, y: 60 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: 0.8 }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-black via-gray-900 to-purple-900/20 text-white pt-20">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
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
          className="text-center mb-12"
        >
          <motion.h1
            variants={fadeInUp}
            className="text-4xl sm:text-5xl lg:text-6xl font-bold mb-6"
          >
            Upload <span className="text-gradient">Media</span>
          </motion.h1>
          <motion.p
            variants={fadeInUp}
            className="text-lg text-gray-300"
          >
            Add new photos and videos to your portfolio
          </motion.p>
        </motion.div>

        <div className="grid lg:grid-cols-3 gap-8">
          {/* Upload Zone */}
          <motion.div
            initial="initial"
            whileInView="animate"
            viewport={{ once: true }}
            variants={fadeInUp}
            className="lg:col-span-2"
          >
            <div
              {...getRootProps()}
              className={`border-2 border-dashed rounded-2xl p-12 text-center cursor-pointer transition-all duration-300 ${
                isDragActive
                  ? 'border-purple-500 bg-purple-500/10'
                  : 'border-gray-700/50 hover:border-purple-500/50'
              }`}
            >
              <input {...getInputProps()} />
              <motion.div
                animate={isDragActive ? { scale: 1.1 } : { scale: 1 }}
                transition={{ duration: 0.3 }}
              >
                <Cloud className="h-16 w-16 text-gradient mx-auto mb-4" />
              </motion.div>
              <h3 className="text-xl font-semibold mb-2">
                {isDragActive ? 'Drop files here' : 'Drag & drop files here'}
              </h3>
              <p className="text-gray-400 mb-4">or click to select files from your computer</p>
              <p className="text-sm text-gray-500">Supports images (JPG, PNG) and videos (MP4, MOV)</p>
            </div>

            {/* File List */}
            {files.length > 0 && (
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                className="mt-8"
              >
                <h3 className="text-lg font-semibold mb-4">
                  Selected Files ({files.length})
                </h3>
                <div className="space-y-3">
                  {files.map((file, index) => (
                    <motion.div
                      key={index}
                      initial={{ opacity: 0, x: -20 }}
                      animate={{ opacity: 1, x: 0 }}
                      className="card-premium flex items-center justify-between"
                    >
                      <div className="flex items-center space-x-3 flex-1">
                        <File className="h-5 w-5 text-gradient flex-shrink-0" />
                        <div className="flex-1 min-w-0">
                          <p className="font-medium truncate">{file.name}</p>
                          <p className="text-sm text-gray-400">{(file.size / (1024 * 1024)).toFixed(2)} MB</p>
                        </div>
                      </div>
                      <button
                        onClick={() => handleRemoveFile(index)}
                        className="p-2 hover:bg-red-900/20 rounded-lg transition-colors"
                      >
                        <X className="h-5 w-5 text-red-400" />
                      </button>
                    </motion.div>
                  ))}
                </div>
              </motion.div>
            )}
          </motion.div>

          {/* Metadata Form */}
          <motion.div
            initial="initial"
            whileInView="animate"
            viewport={{ once: true }}
            variants={fadeInUp}
          >
            <div className="card-premium sticky top-24">
              <h3 className="text-lg font-semibold mb-6">Media Details</h3>

              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-gray-300 mb-2">
                    Title
                  </label>
                  <input
                    type="text"
                    value={metadata.title}
                    onChange={(e) => setMetadata(prev => ({ ...prev, title: e.target.value }))}
                    placeholder="Photo title"
                    className="w-full px-4 py-2 bg-gray-900/50 border border-gray-700/50 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500/50 text-white placeholder-gray-400"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-300 mb-2">
                    Description
                  </label>
                  <textarea
                    value={metadata.description}
                    onChange={(e) => setMetadata(prev => ({ ...prev, description: e.target.value }))}
                    placeholder="Add description..."
                    rows={3}
                    className="w-full px-4 py-2 bg-gray-900/50 border border-gray-700/50 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500/50 text-white placeholder-gray-400 resize-none"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-300 mb-2">
                    Category
                  </label>
                  <select
                    value={metadata.category}
                    onChange={(e) => setMetadata(prev => ({ ...prev, category: e.target.value }))}
                    className="w-full px-4 py-2 bg-gray-900/50 border border-gray-700/50 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500/50 text-white"
                  >
                    <option>General</option>
                    <option>Wedding</option>
                    <option>Portrait</option>
                    <option>Nature</option>
                    <option>Events</option>
                    <option>Travel</option>
                    <option>Cinematic</option>
                  </select>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-300 mb-2">
                    Tags
                  </label>
                  <input
                    type="text"
                    value={metadata.tags}
                    onChange={(e) => setMetadata(prev => ({ ...prev, tags: e.target.value }))}
                    placeholder="photo, nature, landscape"
                    className="w-full px-4 py-2 bg-gray-900/50 border border-gray-700/50 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500/50 text-white placeholder-gray-400 text-sm"
                  />
                </div>
              </div>

              {/* Status Messages */}
              {status === 'success' && (
                <motion.div
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="mt-6 flex items-center space-x-2 text-green-400 bg-green-900/20 border border-green-700/50 rounded-lg p-4"
                >
                  <CheckCircle className="h-5 w-5" />
                  <span className="text-sm font-medium">Files uploaded successfully!</span>
                </motion.div>
              )}

              {status === 'error' && (
                <motion.div
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="mt-6 flex items-center space-x-2 text-red-400 bg-red-900/20 border border-red-700/50 rounded-lg p-4"
                >
                  <AlertCircle className="h-5 w-5" />
                  <span className="text-sm font-medium">{errorMsg}</span>
                </motion.div>
              )}

              {/* Upload Button */}
              <button
                onClick={handleUpload}
                disabled={status === 'uploading' || files.length === 0}
                className="w-full mt-6 btn-premium disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center space-x-2"
              >
                {status === 'uploading' ? (
                  <>
                    <Loader className="h-5 w-5 animate-spin" />
                    <span>Uploading...</span>
                  </>
                ) : (
                  <>
                    <UploadIcon className="h-5 w-5" />
                    <span>Upload Files</span>
                  </>
                )}
              </button>
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  );
};

export default Upload;
import { Link, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Upload, FileText, LogOut, Settings, BarChart3 } from 'lucide-react';
import { useEffect } from 'react';

const AdminDashboard = () => {
  const navigate = useNavigate();

  useEffect(() => {
    const token = localStorage.getItem('token');
    if (!token) {
      navigate('/admin/login');
    }
  }, [navigate]);

  const handleLogout = () => {
    localStorage.removeItem('token');
    navigate('/admin/login');
  };

  const fadeInUp = {
    initial: { opacity: 0, y: 60 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: 0.8 }
  };

  const stagger = {
    animate: {
      transition: {
        staggerChildren: 0.2
      }
    }
  };

  const dashboardCards = [
    {
      icon: Upload,
      title: 'Upload Media',
      description: 'Add new photos and videos to your portfolio',
      link: '/admin/upload',
      color: 'from-blue-500 to-cyan-500'
    },
    {
      icon: FileText,
      title: 'Manage Media',
      description: 'Edit, organize, and delete your media files',
      link: '/admin/media',
      color: 'from-purple-500 to-pink-500'
    },
    {
      icon: BarChart3,
      title: 'Statistics',
      description: 'View portfolio analytics and insights',
      link: '#',
      color: 'from-green-500 to-emerald-500'
    },
    {
      icon: Settings,
      title: 'Admin Profile',
      description: 'Update your name, email, phone, and social media',
      link: '/admin/profile',
      color: 'from-orange-500 to-red-500'
    }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-black via-gray-900 to-purple-900/20 text-white pt-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* Header */}
        <motion.div
          initial="initial"
          whileInView="animate"
          viewport={{ once: true }}
          variants={stagger}
          className="flex items-center justify-between mb-12"
        >
          <motion.div variants={fadeInUp}>
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold mb-2">
              Dashboard <span className="text-gradient">Control</span>
            </h1>
            <p className="text-gray-300">Manage your portfolio and media files</p>
          </motion.div>
          <motion.button
            variants={fadeInUp}
            onClick={handleLogout}
            className="flex items-center space-x-2 px-6 py-3 bg-red-600/20 border border-red-600/50 rounded-xl hover:bg-red-600/30 transition-colors"
          >
            <LogOut className="h-5 w-5" />
            <span>Logout</span>
          </motion.button>
        </motion.div>

        {/* Quick Stats */}
        <motion.div
          initial="initial"
          whileInView="animate"
          viewport={{ once: true }}
          variants={stagger}
          className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-12"
        >
          {[
            { label: 'Total Media', value: '24' },
            { label: 'Photos', value: '18' },
            { label: 'Videos', value: '6' },
            { label: 'Portfolio Views', value: '2.3K' }
          ].map((stat, index) => (
            <motion.div
              key={index}
              variants={fadeInUp}
              className="card-premium text-center"
            >
              <p className="text-gray-400 text-sm mb-2">{stat.label}</p>
              <p className="text-3xl font-bold text-gradient">{stat.value}</p>
            </motion.div>
          ))}
        </motion.div>

        {/* Main Cards */}
        <motion.div
          initial="initial"
          whileInView="animate"
          viewport={{ once: true }}
          variants={stagger}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6"
        >
          {dashboardCards.map((card, index) => {
            const CardIcon = card.icon;
            return (
              <motion.div
                key={index}
                variants={fadeInUp}
                whileHover={{ y: -10 }}
                transition={{ duration: 0.3 }}
              >
                <Link to={card.link} className="block h-full">
                  <div className="card-premium h-full flex flex-col group">
                    <div className={`inline-flex p-3 rounded-xl bg-gradient-to-br ${card.color} w-fit mb-4 group-hover:scale-110 transition-transform`}>
                      <CardIcon className="h-6 w-6 text-white" />
                    </div>
                    <h2 className="text-xl font-bold mb-2 group-hover:text-gradient transition-colors">
                      {card.title}
                    </h2>
                    <p className="text-gray-400 text-sm flex-grow">{card.description}</p>
                    <div className="mt-4 text-gradient font-medium text-sm group-hover:text-white transition-colors">
                      {card.link !== '#' ? 'Go to →' : 'Coming Soon'}
                    </div>
                  </div>
                </Link>
              </motion.div>
            );
          })}
        </motion.div>
      </div>
    </div>
  );
};

export default AdminDashboard;

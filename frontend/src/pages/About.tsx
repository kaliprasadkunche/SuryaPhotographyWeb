import { motion } from 'framer-motion';
import { Award, Camera, Heart, Users, MapPin, Calendar, Star } from 'lucide-react';

const About = () => {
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

  const achievements = [
    {
      icon: Award,
      title: 'Award Winner',
      description: 'Multiple international photography awards and recognitions',
      color: 'from-yellow-400 to-orange-500'
    },
    {
      icon: Users,
      title: '500+ Happy Clients',
      description: 'Trusted by couples, families, and businesses worldwide',
      color: 'from-blue-400 to-cyan-500'
    },
    {
      icon: Camera,
      title: '10,000+ Photos',
      description: 'Moments captured and memories preserved forever',
      color: 'from-purple-400 to-pink-500'
    },
    {
      icon: Heart,
      title: 'Passionate Storyteller',
      description: 'Every photo tells a unique and emotional story',
      color: 'from-red-400 to-rose-500'
    }
  ];

  const skills = [
    { name: 'Wedding Photography', level: 95 },
    { name: 'Portrait Photography', level: 90 },
    { name: 'Cinematic Lighting', level: 85 },
    { name: 'Photo Editing', level: 88 },
    { name: 'Event Coverage', level: 92 },
    { name: 'Commercial Photography', level: 80 }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-black via-gray-900 to-purple-900/20 text-white pt-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* Hero Section */}
        <motion.div
          initial="initial"
          whileInView="animate"
          viewport={{ once: true }}
          variants={stagger}
          className="text-center mb-20"
        >
          <motion.h1
            variants={fadeInUp}
            className="text-4xl sm:text-5xl lg:text-6xl font-bold mb-6"
          >
            About <span className="text-gradient">Me</span>
          </motion.h1>
          <motion.p
            variants={fadeInUp}
            className="text-lg sm:text-xl text-gray-300 max-w-3xl mx-auto leading-relaxed"
          >
            Passionate photographer dedicated to capturing life's most precious moments
            with creativity, professionalism, and an artistic eye for detail.
          </motion.p>
        </motion.div>

        {/* Main Content */}
        <div className="grid lg:grid-cols-2 gap-16 items-center mb-20">
          {/* Left Column - Story */}
          <motion.div
            initial="initial"
            whileInView="animate"
            viewport={{ once: true }}
            variants={stagger}
          >
            <motion.h2
              variants={fadeInUp}
              className="text-3xl lg:text-4xl font-bold mb-8"
            >
              My <span className="text-gradient">Story</span>
            </motion.h2>

            <motion.div variants={fadeInUp} className="space-y-6 text-gray-300 leading-relaxed">
              <p className="text-lg">
                My journey into photography began over a decade ago when I picked up my first camera
                during a family vacation. What started as a hobby quickly became my passion as I
                discovered the power of capturing genuine emotions and telling stories through images.
              </p>

              <p>
                Today, I specialize in wedding, portrait, and cinematic photography, working with
                clients from all walks of life. My approach combines technical expertise with artistic
                vision, ensuring every photograph not only looks beautiful but also tells a meaningful story.
              </p>

              <p>
                When I'm not behind the camera, you can find me exploring new locations, experimenting
                with lighting techniques, or mentoring aspiring photographers. I believe that great
                photography is about connection – between the photographer, the subject, and the moment.
              </p>
            </motion.div>

            {/* Quick Facts */}
            <motion.div variants={fadeInUp} className="mt-8 grid grid-cols-2 gap-4">
              <div className="flex items-center space-x-3">
                <MapPin className="h-5 w-5 text-gradient" />
                <span className="text-sm">Based in New York</span>
              </div>
              <div className="flex items-center space-x-3">
                <Calendar className="h-5 w-5 text-gradient" />
                <span className="text-sm">10+ Years Experience</span>
              </div>
            </motion.div>
          </motion.div>

          {/* Right Column - Image Placeholder */}
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="relative"
          >
            <div className="aspect-square bg-gradient-to-br from-purple-600/20 to-blue-600/20 rounded-2xl p-8 flex items-center justify-center">
              <Camera className="h-48 w-48 text-gradient" />
            </div>
            <div className="absolute -top-4 -right-4 w-24 h-24 bg-gradient-to-br from-purple-400 to-blue-400 rounded-full opacity-20 blur-xl"></div>
            <div className="absolute -bottom-4 -left-4 w-32 h-32 bg-gradient-to-br from-blue-400 to-cyan-400 rounded-full opacity-20 blur-xl"></div>
          </motion.div>
        </div>

        {/* Achievements */}
        <motion.div
          initial="initial"
          whileInView="animate"
          viewport={{ once: true }}
          variants={stagger}
          className="mb-20"
        >
          <motion.h2
            variants={fadeInUp}
            className="text-3xl lg:text-4xl font-bold text-center mb-12"
          >
            Achievements & <span className="text-gradient">Recognition</span>
          </motion.h2>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {achievements.map((achievement, index) => (
              <motion.div
                key={index}
                variants={fadeInUp}
                whileHover={{ y: -10 }}
                transition={{ duration: 0.3 }}
                className="card-premium text-center group"
              >
                <div className={`inline-flex p-4 rounded-full bg-gradient-to-br ${achievement.color} mb-6 group-hover:scale-110 transition-transform`}>
                  <achievement.icon className="h-8 w-8 text-white" />
                </div>
                <h3 className="text-xl font-bold mb-3">{achievement.title}</h3>
                <p className="text-gray-400 text-sm leading-relaxed">{achievement.description}</p>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Skills */}
        <motion.div
          initial="initial"
          whileInView="animate"
          viewport={{ once: true }}
          variants={stagger}
          className="mb-20"
        >
          <motion.h2
            variants={fadeInUp}
            className="text-3xl lg:text-4xl font-bold text-center mb-12"
          >
            Skills & <span className="text-gradient">Expertise</span>
          </motion.h2>

          <div className="max-w-4xl mx-auto space-y-6">
            {skills.map((skill, index) => (
              <motion.div
                key={index}
                variants={fadeInUp}
                className="card-premium"
              >
                <div className="flex justify-between items-center mb-3">
                  <span className="font-medium">{skill.name}</span>
                  <span className="text-gradient font-semibold">{skill.level}%</span>
                </div>
                <div className="w-full bg-gray-700/50 rounded-full h-2">
                  <motion.div
                    initial={{ width: 0 }}
                    whileInView={{ width: `${skill.level}%` }}
                    viewport={{ once: true }}
                    transition={{ duration: 1, delay: 0.2 }}
                    className="h-2 bg-gradient-to-r from-purple-500 to-blue-500 rounded-full"
                  />
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Equipment */}
        <motion.div
          initial="initial"
          whileInView="animate"
          viewport={{ once: true }}
          variants={stagger}
          className="mb-20"
        >
          <motion.h2
            variants={fadeInUp}
            className="text-3xl lg:text-4xl font-bold text-center mb-12"
          >
            Professional <span className="text-gradient">Equipment</span>
          </motion.h2>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              {
                category: 'Cameras',
                items: ['Canon EOS R5', 'Sony A7S III', 'Canon EOS 5D Mark IV']
              },
              {
                category: 'Lenses',
                items: ['24-70mm f/2.8', '85mm f/1.4', '70-200mm f/2.8', '16-35mm f/2.8']
              },
              {
                category: 'Lighting',
                items: ['Profoto B10', 'Godox AD600', 'LED Panels', 'Softboxes & Modifiers']
              }
            ].map((equipment, index) => (
              <motion.div
                key={index}
                variants={fadeInUp}
                className="card-premium"
              >
                <h3 className="text-xl font-bold mb-4 text-gradient">{equipment.category}</h3>
                <ul className="space-y-2">
                  {equipment.items.map((item, itemIndex) => (
                    <li key={itemIndex} className="flex items-center space-x-2">
                      <Star className="h-4 w-4 text-gradient flex-shrink-0" />
                      <span className="text-gray-300 text-sm">{item}</span>
                    </li>
                  ))}
                </ul>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* CTA */}
        <motion.div
          initial="initial"
          whileInView="animate"
          viewport={{ once: true }}
          variants={fadeInUp}
          className="text-center"
        >
          <div className="card-premium max-w-2xl mx-auto">
            <h2 className="text-2xl lg:text-3xl font-bold mb-4">
              Ready to Work Together?
            </h2>
            <p className="text-gray-300 mb-8">
              Let's create something beautiful together. Get in touch to discuss your photography needs.
            </p>
            <a
              href="/contact"
              className="btn-premium inline-block"
            >
              Get In Touch
            </a>
          </div>
        </motion.div>
      </div>
    </div>
  );
};

export default About;

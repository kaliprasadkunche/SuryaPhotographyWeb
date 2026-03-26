import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Link } from 'react-router-dom';
import { ChevronLeft, ChevronRight, ChevronDown } from 'lucide-react';
import axios from 'axios';
import { getApiUrl } from '../utils/api';

const Home = () => {
  const [allImages, setAllImages] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [heroIndex, setHeroIndex] = useState(0);
  const [carousels, setCarousels] = useState<any>({});

  // Fetch images from backend
  useEffect(() => {
    const fetchImages = async () => {
      try {
        const response = await axios.get(`${getApiUrl()}/api/media`);
        setAllImages(response.data);
        
        // Organize images by category
        const organized = {
          all: response.data,
          wedding: response.data.filter((img: any) => img.category === 'Wedding'),
          portrait: response.data.filter((img: any) => img.category === 'Portrait'),
          nature: response.data.filter((img: any) => img.category === 'Nature'),
          travel: response.data.filter((img: any) => img.category === 'Travel'),
          events: response.data.filter((img: any) => img.category === 'Events'),
          cinematic: response.data.filter((img: any) => img.category === 'Cinematic'),
        };
        setCarousels(organized);
      } catch (error) {
        console.error('Failed to fetch images:', error);
      } finally {
        setLoading(false);
      }
    };
    fetchImages();
  }, []);

  // Auto-advance hero carousel
  useEffect(() => {
    if (allImages.length === 0) return;
    const timer = setInterval(() => {
      setHeroIndex((prev) => (prev + 1) % allImages.length);
    }, 5000);
    return () => clearInterval(timer);
  }, [allImages]);

  const getCarouselImages = (category: string, count: number) => {
    const images = carousels[category] || [];
    return images.slice(0, count);
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-black flex items-center justify-center">
        <div className="text-white text-2xl font-light">Loading gallery...</div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-black text-white overflow-x-hidden">
      
      {/* ===== 1. CINEMATIC HERO CAROUSEL ===== */}
      <section className="relative w-full overflow-hidden flex items-center justify-center sm:h-screen h-96">
        <AnimatePresence mode="wait">
          {allImages.length > 0 && (
            <motion.div
              key={heroIndex}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 2 }}
              className="absolute inset-0"
              style={{
                backgroundImage: `url(${allImages[heroIndex]?.url})`,
                backgroundSize: 'cover',
                backgroundPosition: 'center',
              }}
            />
          )}
        </AnimatePresence>

        <div className="absolute inset-0 bg-black/50"></div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.2 }}
          className="relative z-10 text-center max-w-4xl mx-auto px-4"
        >
          <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-8xl font-light mb-4 sm:mb-6 tracking-wider">
            PORTFOLIO
          </h1>
          <p className="text-sm sm:text-base md:text-lg text-gray-200 mb-6 sm:mb-12 font-light tracking-wide">
            Exploring the World Through Light and Emotion
          </p>
          <div className="flex gap-3 sm:gap-6 justify-center flex-wrap">
            <Link
              to="/portfolio"
              className="px-4 sm:px-8 py-2 sm:py-3 text-xs sm:text-base border border-white/50 text-white hover:bg-white/10 transition-all duration-300 font-light tracking-wide"
            >
              EXPLORE PORTFOLIO
            </Link>
          </div>
        </motion.div>

        {/* Slide indicators */}
        <motion.div
          className="absolute bottom-4 sm:bottom-8 left-1/2 transform -translate-x-1/2 z-10 flex gap-2"
        >
          {allImages.slice(0, 5).map((_, idx) => (
            <motion.button
              key={idx}
              onClick={() => setHeroIndex(idx)}
              className={`transition-all ${
                idx === heroIndex ? 'bg-white w-8 h-2' : 'bg-white/40 w-2 h-2'
              } rounded-full`}
              whileHover={{ scale: 1.2 }}
            />
          ))}
        </motion.div>

        <motion.div
          animate={{ y: [0, 15, 0] }}
          transition={{ duration: 2.5, repeat: Infinity }}
          className="absolute bottom-10 sm:bottom-20 left-1/2 transform -translate-x-1/2 z-10"
        >
          <ChevronDown className="w-4 h-4 sm:w-6 sm:h-6 text-white/60" />
        </motion.div>
      </section>

      {/* ===== 2. HORIZONTAL SCROLL CAROUSEL ===== */}
      <section className="py-16 sm:py-24 md:py-32 px-4 sm:px-6 lg:px-8 bg-black">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="max-w-7xl mx-auto"
        >
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-light mb-2 sm:mb-4 tracking-wide">LATEST CAPTURES</h2>
          <div className="w-12 sm:w-16 h-1 bg-white/30 mb-8 sm:mb-16"></div>

          <div className="overflow-x-auto pb-4 scrollbar-hide">
            <div className="flex gap-3 sm:gap-4 md:gap-6 min-w-max">
              {allImages.slice(0, 8).map((image, idx) => (
                <motion.div
                  key={idx}
                  initial={{ opacity: 0, x: 20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: idx * 0.1 }}
                  className="flex-shrink-0 w-56 h-40 sm:w-72 sm:h-52 md:w-96 md:h-64 rounded-lg overflow-hidden group cursor-pointer relative"
                >
                  <motion.img
                    src={image.url}
                    alt={image.title}
                    className="w-full h-full object-cover"
                    whileHover={{ scale: 1.05 }}
                    transition={{ duration: 0.6 }}
                  />
                  <div className="absolute inset-0 bg-black/0 group-hover:bg-black/40 transition-all flex items-end p-4">
                    <motion.div
                      initial={{ opacity: 0, y: 10 }}
                      whileHover={{ opacity: 1, y: 0 }}
                      className="text-white"
                    >
                      <p className="font-light text-sm">{image.title}</p>
                    </motion.div>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </motion.div>
      </section>

      {/* ===== 3. MASONRY CAROUSEL GALLERY ===== */}
      <section className="py-16 sm:py-24 md:py-32 px-4 sm:px-6 lg:px-8 bg-gray-950">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="max-w-7xl mx-auto"
        >
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-light mb-2 sm:mb-4 tracking-wide">GALLERY COLLECTION</h2>
          <div className="w-12 sm:w-16 h-1 bg-white/30 mb-8 sm:mb-16"></div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6 auto-rows-[150px] sm:auto-rows-[200px] md:auto-rows-[250px]">
            {allImages.slice(0, 12).map((image, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.05 }}
                className={`group relative overflow-hidden rounded-lg cursor-pointer ${
                  idx % 5 === 0 ? 'md:col-span-2 md:row-span-2' : ''
                }`}
              >
                <motion.img
                  src={image.url}
                  alt={image.title}
                  className="w-full h-full object-cover"
                  whileHover={{ scale: 1.1 }}
                  transition={{ duration: 0.6 }}
                />
                <div className="absolute inset-0 bg-black/0 group-hover:bg-black/50 transition-all flex items-center justify-center">
                  <motion.div
                    initial={{ opacity: 0, scale: 0.8 }}
                    whileHover={{ opacity: 1, scale: 1 }}
                    className="text-center text-white"
                  >
                    <p className="font-light text-sm">{image.title}</p>
                    <p className="text-xs text-gray-300 mt-1">{image.category}</p>
                  </motion.div>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </section>

      {/* ===== 4. FILM STRIP CAROUSEL ===== */}
      <section className="py-16 sm:py-24 md:py-32 px-4 sm:px-6 lg:px-8 bg-black">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="max-w-7xl mx-auto"
        >
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-light mb-2 sm:mb-4 tracking-wide">CINEMATIC FRAMES</h2>
          <div className="w-12 sm:w-16 h-1 bg-white/30 mb-8 sm:mb-16"></div>

          <div className="bg-black p-3 sm:p-4 rounded-lg">
            <div className="overflow-x-auto pb-4 scrollbar-hide">
              <div className="flex gap-2 sm:gap-3 min-w-max">
                {allImages.slice(0, 10).map((image, idx) => (
                  <motion.div
                    key={idx}
                    initial={{ opacity: 0 }}
                    whileInView={{ opacity: 1 }}
                    viewport={{ once: true }}
                    transition={{ delay: idx * 0.05 }}
                    className="flex-shrink-0 w-28 h-40 sm:w-36 sm:h-48 md:w-40 md:h-56 border-4 border-white/40 rounded-sm overflow-hidden group cursor-pointer hover:border-white/70 transition-all relative"
                  >
                    <motion.img
                      src={image.url}
                      alt={image.title}
                      className="w-full h-full object-cover"
                      whileHover={{ scale: 1.08 }}
                      transition={{ duration: 0.6 }}
                    />
                    <div className="absolute inset-0 bg-black/40 group-hover:bg-black/60 transition-all flex items-end p-2">
                      <motion.p
                        initial={{ opacity: 0 }}
                        whileHover={{ opacity: 1 }}
                        className="text-white text-xs font-light"
                      >
                        {image.title}
                      </motion.p>
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>
          </div>
        </motion.div>
      </section>

      {/* ===== 5. FLOATING CARD CAROUSEL ===== */}
      <section className="py-16 sm:py-24 md:py-32 px-4 sm:px-6 lg:px-8 bg-gray-950">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="max-w-6xl mx-auto"
        >
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-light mb-2 sm:mb-4 tracking-wide">FEATURED MOMENTS</h2>
          <div className="w-12 sm:w-16 h-1 bg-white/30 mb-8 sm:mb-16"></div>

          <div className="flex justify-center items-center gap-3 sm:gap-4 md:gap-6 overflow-x-auto py-8 sm:py-12 scrollbar-hide">
            {allImages.slice(0, 5).map((image, idx) => {
              const isCenter = idx === 2;
              return (
                <motion.div
                  key={idx}
                  initial={{ opacity: 0, scale: 0.8 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: idx * 0.1 }}
                  className={`rounded-2xl overflow-hidden shadow-2xl transition-all cursor-pointer flex-shrink-0 ${
                    isCenter ? 'w-64 h-64 sm:w-72 sm:h-72 md:w-96 md:h-96 z-10' : 'w-40 h-40 sm:w-56 sm:h-56 md:w-72 md:h-72 opacity-70'
                  }`}
                >
                  <motion.img
                    src={image.url}
                    alt={image.title}
                    className="w-full h-full object-cover"
                    whileHover={{ scale: 1.08 }}
                  />
                </motion.div>
              );
            })}
          </div>
        </motion.div>
      </section>

      {/* ===== 6. CATEGORY CAROUSELS ===== */}
      {['wedding', 'portrait', 'nature'].map((category) => {
        const categoryImages = getCarouselImages(category, 6);
        if (categoryImages.length === 0) return null;

        return (
          <section
            key={category}
            className={`py-16 sm:py-24 md:py-32 px-4 sm:px-6 lg:px-8 ${
              category === 'wedding' ? 'bg-black' : category === 'portrait' ? 'bg-gray-950' : 'bg-black'
            }`}
          >
            <motion.div
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="max-w-7xl mx-auto"
            >
              <h2 className="text-3xl sm:text-4xl md:text-5xl font-light mb-2 sm:mb-4 tracking-wide capitalize">
                {category} PHOTOGRAPHY
              </h2>
              <div className="w-12 sm:w-16 h-1 bg-white/30 mb-8 sm:mb-16"></div>

              <div className="overflow-x-auto pb-4 scrollbar-hide">
                <div className="flex gap-3 sm:gap-4 md:gap-6 min-w-max">
                  {categoryImages.map((image: any, idx: number) => (
                    <motion.div
                      key={idx}
                      initial={{ opacity: 0, x: 20 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      viewport={{ once: true }}
                      transition={{ delay: idx * 0.1 }}
                      className="flex-shrink-0 w-56 h-48 sm:w-72 sm:h-56 md:w-80 md:h-72 rounded-lg overflow-hidden group cursor-pointer relative"
                    >
                      <motion.img
                        src={image.url}
                        alt={image.title}
                        className="w-full h-full object-cover"
                        whileHover={{ scale: 1.05 }}
                      />
                      <div className="absolute inset-0 bg-black/0 group-hover:bg-black/40 transition-all flex items-center justify-center">
                        <motion.p
                          initial={{ opacity: 0 }}
                          whileHover={{ opacity: 1 }}
                          className="text-white font-light text-sm text-center px-4"
                        >
                          {image.title}
                        </motion.p>
                      </div>
                    </motion.div>
                  ))}
                </div>
              </div>
            </motion.div>
          </section>
        );
      })}

      {/* ===== 7. INSTAGRAM STYLE CAROUSEL ===== */}
      <section className="py-16 sm:py-24 md:py-32 px-4 sm:px-6 lg:px-8 bg-gray-950">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="max-w-7xl mx-auto"
        >
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-light mb-2 sm:mb-4 tracking-wide">VISUAL DIARY</h2>
          <div className="w-12 sm:w-16 h-1 bg-white/30 mb-8 sm:mb-16"></div>

          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-2 sm:gap-3 md:gap-4">
            {allImages.slice(0, 16).map((image, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.05 }}
                className="aspect-square rounded-lg overflow-hidden group cursor-pointer hover:shadow-2xl transition-all relative"
              >
                <motion.img
                  src={image.url}
                  alt={image.title}
                  className="w-full h-full object-cover"
                  whileHover={{ scale: 1.08 }}
                  transition={{ duration: 0.6 }}
                />
                <div className="absolute inset-0 bg-black/0 group-hover:bg-white/10 transition-all border border-white/0 group-hover:border-white/30 rounded-lg"></div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </section>

      {/* ===== 8. CINEMATIC SHOWCASE ===== */}
      <section className="relative h-96 sm:h-screen w-full flex items-center justify-center overflow-hidden py-16 sm:py-32">
        {allImages.length > 0 && (
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 1.5 }}
            className="absolute inset-0"
            style={{
              backgroundImage: `url(${allImages[Math.floor(allImages.length / 2)]?.url})`,
              backgroundSize: 'cover',
              backgroundPosition: 'center',
            }}
          />
        )}
        <div className="absolute inset-0 bg-black/60"></div>
        <div className="relative z-10 text-center max-w-3xl mx-auto px-4">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-light mb-4 sm:mb-6 tracking-wide"
          >
            THE COLLECTION
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="text-sm sm:text-base md:text-lg text-gray-200 font-light mb-6 sm:mb-12"
          >
            Every photograph tells a story. Explore our complete collection of carefully curated moments.
          </motion.p>
          <Link
            to="/portfolio"
            className="inline-block px-6 sm:px-10 py-2 sm:py-4 border border-white/70 text-white hover:bg-white hover:text-black transition-all duration-300 font-light tracking-wide text-sm sm:text-base"
          >
            VIEW FULL PORTFOLIO
          </Link>
        </div>
      </section>

      {/* ===== 9. INFINITE CAROUSEL ===== */}
      <section className="py-16 sm:py-24 md:py-32 px-4 sm:px-6 lg:px-8 bg-black">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="max-w-7xl mx-auto"
        >
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-light mb-2 sm:mb-4 tracking-wide">EXPLORE ALL</h2>
          <div className="w-12 sm:w-16 h-1 bg-white/30 mb-8 sm:mb-16"></div>

          <div className="relative overflow-hidden">
            <motion.div
              animate={{ x: [0, -2000] }}
              transition={{
                duration: 30,
                repeat: Infinity,
                ease: 'linear',
              }}
              className="flex gap-3 sm:gap-4 md:gap-6"
            >
              {[...allImages, ...allImages].map((image, idx) => (
                <motion.div
                  key={idx}
                  className="flex-shrink-0 w-56 h-40 sm:w-72 sm:h-52 md:w-96 md:h-64 rounded-lg overflow-hidden group cursor-pointer relative"
                >
                  <motion.img
                    src={image.url}
                    alt={image.title}
                    className="w-full h-full object-cover"
                    whileHover={{ scale: 1.05 }}
                  />
                  <div className="absolute inset-0 bg-black/0 group-hover:bg-black/40 transition-all flex items-end p-4">
                    <p className="text-white text-sm font-light">{image.title}</p>
                  </div>
                </motion.div>
              ))}
            </motion.div>
          </div>
        </motion.div>
      </section>

      {/* ===== 10. FINAL HERO IMAGE ===== */}
      <section className="relative h-96 sm:h-screen w-full flex items-center justify-center overflow-hidden">
        {allImages.length > 0 && (
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 1.5 }}
            className="absolute inset-0"
            style={{
              backgroundImage: `url(${allImages[allImages.length - 1]?.url})`,
              backgroundSize: 'cover',
              backgroundPosition: 'center',
            }}
          />
        )}
        <div className="absolute inset-0 bg-black/50"></div>

        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="relative z-10 text-center max-w-3xl mx-auto px-4"
        >
          <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-7xl font-light mb-4 sm:mb-8 tracking-wider">
            LET'S CREATE
          </h2>
          <p className="text-sm sm:text-base md:text-lg text-gray-200 mb-6 sm:mb-12 font-light">
            Ready to capture your story? Let's work together to create something beautiful.
          </p>
          <div className="flex flex-col sm:flex-row gap-3 sm:gap-6 justify-center">
            <Link
              to="/portfolio"
              className="px-4 sm:px-10 py-2 sm:py-4 border border-white/70 text-white hover:bg-white hover:text-black transition-all duration-300 font-light tracking-wide text-sm sm:text-base"
            >
              PORTFOLIO
            </Link>
            <Link
              to="/contact"
              className="px-4 sm:px-10 py-2 sm:py-4 bg-white text-black hover:bg-gray-200 transition-all duration-300 font-light tracking-wide text-sm sm:text-base"
            >
              BOOK NOW
            </Link>
          </div>
        </motion.div>
      </section>
    </div>
  );
};

export default Home;
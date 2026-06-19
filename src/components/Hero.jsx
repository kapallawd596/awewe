import React from 'react'
import { motion } from 'framer-motion'
import { FaUsers, FaImages } from 'react-icons/fa'

const Hero = () => {
  return (
    <section className="relative h-screen flex items-center justify-center overflow-hidden">
      {/* Background Image with Parallax */}
      <div
        className="absolute inset-0 bg-cover bg-center bg-fixed"
        style={{
          backgroundImage: 'url("https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=1920&h=1080&fit=crop")',
        }}
      >
        <div className="absolute inset-0 bg-dark-900/70 backdrop-blur-sm" />
      </div>

      {/* Content */}
      <div className="relative z-10 text-center px-4">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          <h1 className="text-5xl md:text-7xl font-bold mb-4">
            <span className="gradient-text">KELOMPOK KKN SQL</span>
          </h1>
          <h2 className="text-3xl md:text-5xl font-semibold text-text-light mb-6">
            Desa Jamus 2026
          </h2>
        </motion.div>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.3 }}
          className="text-xl md:text-2xl text-text-light/80 mb-8 max-w-2xl mx-auto"
        >
          "Berkolaborasi, Mengabdi, dan Menginspirasi"
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.6 }}
          className="flex flex-col sm:flex-row gap-4 justify-center"
        >
          <motion.a
            href="#members"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="px-8 py-3 bg-accent-blue hover:bg-accent-blue/80 text-dark-900 font-semibold rounded-lg transition-colors duration-300 flex items-center justify-center gap-2"
          >
            <FaUsers />
            Lihat Anggota
          </motion.a>
          <motion.a
            href="#gallery"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="px-8 py-3 border-2 border-accent-green text-accent-green hover:bg-accent-green hover:text-dark-900 font-semibold rounded-lg transition-all duration-300 flex items-center justify-center gap-2"
          >
            <FaImages />
            Galeri Kegiatan
          </motion.a>
        </motion.div>
      </div>

      {/* Scroll Indicator */}
      <motion.div
        animate={{ y: [0, 10, 0] }}
        transition={{ duration: 2, repeat: Infinity }}
        className="absolute bottom-8 left-1/2 transform -translate-x-1/2"
      >
        <div className="w-6 h-10 border-2 border-text-light/50 rounded-full flex justify-center">
          <div className="w-1 h-3 bg-text-light rounded-full mt-2 animate-bounce" />
        </div>
      </motion.div>
    </section>
  )
}

export default Hero
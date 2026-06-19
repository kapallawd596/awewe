import React from 'react'
import { motion } from 'framer-motion'
import { FaInstagram, FaEnvelope, FaHeart } from 'react-icons/fa'

const Footer = () => {
  return (
    <footer className="py-12 px-4 border-t border-dark-700">
      <div className="container mx-auto max-w-4xl text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <h3 className="text-2xl font-bold gradient-text mb-2">KKN SQL</h3>
          <p className="text-text-light/70 mb-6">Desa Jamus 2026</p>
          
          <div className="flex justify-center space-x-6 mb-8">
            <motion.a
              href="#"
              whileHover={{ scale: 1.2 }}
              className="text-text-light/60 hover:text-accent-blue transition-colors duration-300"
            >
              <FaInstagram size={24} />
            </motion.a>
            <motion.a
              href="mailto:kknsql@example.com"
              whileHover={{ scale: 1.2 }}
              className="text-text-light/60 hover:text-accent-blue transition-colors duration-300"
            >
              <FaEnvelope size={24} />
            </motion.a>
          </div>

          <p className="text-text-light/40 text-sm flex items-center justify-center gap-2">
            Dibuat dengan <FaHeart className="text-red-500" /> oleh Kelompok KKN SQL © 2026
          </p>
        </motion.div>
      </div>
    </footer>
  )
}

export default Footer
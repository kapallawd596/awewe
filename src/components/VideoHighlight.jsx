import React from 'react'
import { motion } from 'framer-motion'
import { FaPlay, FaYoutube } from 'react-icons/fa'

const VideoHighlight = () => {
  // GANTI dengan ID video YouTube KKN kalian
  const videoId = "dQw4w9WgXcQ" // ini Rickroll, ganti ya!
  
  return (
    <section id="video" className="py-20 px-4">
      <div className="container mx-auto max-w-7xl">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="text-4xl font-bold text-center mb-4 gradient-text">
            Video Highlight
          </h2>
          <p className="text-text-light/60 text-center mb-12">
            Momen terbaik selama pengabdian di Desa Jamus
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="relative max-w-5xl mx-auto"
        >
          <div className="glass-card rounded-2xl overflow-hidden shadow-2xl">
            <div className="relative aspect-video bg-dark-800">
              <iframe
                className="absolute inset-0 w-full h-full"
                src={`https://www.youtube.com/embed/${videoId}`}
                title="Video Highlight KKN"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
              />
            </div>
          </div>

          <div className="mt-6 flex items-center justify-center gap-4 text-text-light/60">
            <FaYoutube className="text-red-500 text-xl" />
            <span className="text-sm">Tonton juga di YouTube</span>
            <motion.a
              href={`https://youtube.com/watch?v=${videoId}`}
              target="_blank"
              rel="noopener noreferrer"
              whileHover={{ scale: 1.05 }}
              className="text-accent-blue hover:underline text-sm font-semibold"
            >
              Buka di YouTube →
            </motion.a>
          </div>
        </motion.div>
      </div>
    </section>
  )
}

export default VideoHighlight
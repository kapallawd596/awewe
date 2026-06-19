import React, { useState } from 'react'
import { motion } from 'framer-motion'
import Lightbox from 'yet-another-react-lightbox'
import 'yet-another-react-lightbox/styles.css'
import { galleryPhotos } from '../data/gallery'

const Gallery = () => {
  const [open, setOpen] = useState(false)
  const [photoIndex, setPhotoIndex] = useState(0)
  const [filter, setFilter] = useState('Semua')

  const categories = ['Semua', 'Pembukaan', 'Mengajar', 'Kerja Bakti', 'Sosialisasi', 'Pelatihan', 'Penutupan']

  const filteredPhotos = filter === 'Semua' 
    ? galleryPhotos 
    : galleryPhotos.filter(photo => photo.category === filter)

  const slides = filteredPhotos.map(photo => ({
    src: photo.src,
    title: photo.caption,
  }))

  return (
    <section id="gallery" className="py-20 px-4">
      <div className="container mx-auto max-w-7xl">
        <motion.h2
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-4xl font-bold text-center mb-4 gradient-text"
        >
          Galeri Kegiatan
        </motion.h2>
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="text-text-light/60 text-center mb-8"
        >
          Dokumentasi pengabdian kami di Desa Jamus
        </motion.p>

        {/* Filter */}
        <div className="flex flex-wrap justify-center gap-2 mb-8">
          {categories.map((category) => (
            <motion.button
              key={category}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => setFilter(category)}
              className={`px-4 py-2 rounded-lg text-sm transition-all duration-300 ${
                filter === category
                  ? 'bg-accent-blue text-dark-900'
                  : 'glass-card text-text-light hover:text-accent-blue'
              }`}
            >
              {category}
            </motion.button>
          ))}
        </div>

        {/* Masonry Grid */}
        <div className="columns-1 md:columns-2 lg:columns-3 gap-4 space-y-4">
          {filteredPhotos.map((photo, index) => (
            <motion.div
              key={photo.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              whileHover={{ scale: 1.02 }}
              className="break-inside-avoid cursor-pointer"
              onClick={() => {
                setPhotoIndex(index)
                setOpen(true)
              }}
            >
              <div className="glass-card rounded-lg overflow-hidden group">
                <img 
                  src={photo.src} 
                  alt={photo.caption}
                  className="w-full h-auto object-cover transition-transform duration-300 group-hover:scale-110"
                />
                <div className="p-3">
                  <p className="text-text-light text-sm">{photo.caption}</p>
                  <p className="text-xs text-accent-blue mt-1">{photo.category}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        <Lightbox
          open={open}
          close={() => setOpen(false)}
          index={photoIndex}
          slides={slides}
        />
      </div>
    </section>
  )
}

export default Gallery
import React from 'react'
import { motion } from 'framer-motion'
import { FaUsers, FaMapMarkerAlt, FaCalendarAlt } from 'react-icons/fa'

const About = () => {
  const aboutData = [
    { icon: FaUsers, label: 'Nama Kelompok', value: 'SQL' },
    { icon: FaMapMarkerAlt, label: 'Lokasi', value: 'Desa Jamus' },
    { icon: FaCalendarAlt, label: 'Periode', value: '2026' },
    { icon: FaUsers, label: 'Anggota', value: '10 Mahasiswa' },
  ]

  return (
    <section id="about" className="py-20 px-4">
      <div className="container mx-auto max-w-4xl">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="glass-card rounded-2xl p-8 md:p-12"
        >
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-4xl font-bold text-center mb-8 gradient-text"
          >
            Tentang Kelompok
          </motion.h2>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-8">
            {aboutData.map((item, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, scale: 0.8 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="text-center"
              >
                <item.icon className="text-3xl text-accent-blue mx-auto mb-2" />
                <p className="text-sm text-text-light/60">{item.label}</p>
                <p className="text-lg font-bold text-text-light">{item.value}</p>
              </motion.div>
            ))}
          </div>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.6 }}
            className="text-text-light/80 text-center leading-relaxed"
          >
            Kelompok KKN SQL merupakan bagian dari program Kuliah Kerja Nyata tahun 2026 yang bertugas di Desa Jamus. 
            Kami terdiri dari 10 mahasiswa multidisiplin yang berkomitmen untuk memberikan kontribusi nyata melalui 
            berbagai program pengabdian masyarakat. Dengan semangat kolaborasi dan inovasi, kami siap mengabdi 
            untuk kemajuan Desa Jamus.
          </motion.p>
        </motion.div>
      </div>
    </section>
  )
}

export default About
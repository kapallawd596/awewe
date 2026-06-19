import React from 'react'
import { motion } from 'framer-motion'
import { 
  FaBook, FaLaptop, FaStore, FaTree, 
  FaHandsHelping, FaCamera 
} from 'react-icons/fa'

const Programs = () => {
  const programs = [
    {
      icon: FaBook,
      title: 'Pendidikan',
      description: 'Program belajar mengajar untuk meningkatkan literasi dan pengetahuan anak-anak Desa Jamus.'
    },
    {
      icon: FaLaptop,
      title: 'Teknologi',
      description: 'Pelatihan penggunaan teknologi digital untuk mendukung aktivitas masyarakat desa.'
    },
    {
      icon: FaStore,
      title: 'UMKM',
      description: 'Pengembangan usaha mikro kecil menengah melalui branding dan pemasaran digital.'
    },
    {
      icon: FaTree,
      title: 'Lingkungan',
      description: 'Program penghijauan dan pengelolaan lingkungan berkelanjutan di Desa Jamus.'
    },
    {
      icon: FaHandsHelping,
      title: 'Sosial',
      description: 'Kegiatan sosial kemasyarakatan untuk memperkuat hubungan antar warga.'
    },
    {
      icon: FaCamera,
      title: 'Dokumentasi',
      description: 'Pendokumentasian seluruh kegiatan KKN sebagai laporan dan kenangan.'
    }
  ]

  return (
    <section id="programs" className="py-20 px-4">
      <div className="container mx-auto max-w-7xl">
        <motion.h2
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-4xl font-bold text-center mb-4 gradient-text"
        >
          Program Kerja
        </motion.h2>
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="text-text-light/60 text-center mb-12"
        >
          Berbagai program unggulan untuk kemajuan Desa Jamus
        </motion.p>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {programs.map((program, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              whileHover={{ scale: 1.05, y: -5 }}
              className="glass-card rounded-xl p-6 cursor-pointer group"
            >
              <program.icon className="text-4xl text-accent-blue mb-4 group-hover:scale-110 transition-transform duration-300" />
              <h3 className="text-xl font-bold text-text-light mb-3">{program.title}</h3>
              <p className="text-text-light/70">{program.description}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Programs
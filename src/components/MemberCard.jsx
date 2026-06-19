import React, { useState } from 'react'
import { motion } from 'framer-motion'

const MemberCard = ({ member, index }) => {
  const [isFlipped, setIsFlipped] = useState(false)

  const swingAnimations = [
    'animate-swing-1', 'animate-swing-2', 'animate-swing-3', 
    'animate-swing-4', 'animate-swing-5', 'animate-swing-6', 
    'animate-swing-7', 'animate-swing-8', 'animate-swing-9', 'animate-swing-10'
  ]

  return (
    <motion.div
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      className="relative"
    >
      {/* Hanging String */}
      <div className="absolute -top-8 left-1/2 transform -translate-x-1/2 w-0.5 h-8 bg-gradient-to-b from-dark-700 to-transparent" />
      <div className="absolute -top-8 left-1/2 transform -translate-x-1/2 w-3 h-3 bg-dark-700 rounded-full border border-text-light/20" />
      
      {/* Card Container */}
      <div 
        className={`perspective-1000 cursor-pointer ${swingAnimations[index % 10]}`}
        onClick={() => setIsFlipped(!isFlipped)}
        style={{ perspective: '1000px' }}
      >
        <motion.div
          animate={{ rotateY: isFlipped ? 180 : 0 }}
          transition={{ duration: 0.6 }}
          className="relative w-full"
          style={{ 
            transformStyle: 'preserve-3d',
            minHeight: '320px'
          }}
        >
          {/* Front Side */}
          <div 
            className="absolute inset-0 rounded-xl overflow-hidden shadow-2xl"
            style={{ backfaceVisibility: 'hidden' }}
          >
            <div className="w-full h-full bg-dark-800">
              <img 
                src={member.foto} 
                alt={member.nama}
                className="w-full h-full object-cover"
              />
              <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-dark-900 to-transparent p-4">
                <p className="text-text-light font-semibold text-sm">{member.nama}</p>
              </div>
            </div>
          </div>

          {/* Back Side */}
          <div 
            className="absolute inset-0 rounded-xl overflow-hidden shadow-2xl"
            style={{ 
              backfaceVisibility: 'hidden',
              transform: 'rotateY(180deg)'
            }}
          >
            <div className="w-full h-full bg-dark-700 p-6 flex flex-col justify-center items-center text-center">
              <h3 className="text-xl font-bold text-accent-blue mb-4">{member.nama}</h3>
              <p className="text-text-light/80 mb-2">
                <span className="text-sm text-accent-green">NIM</span><br />
                {member.nim}
              </p>
              <p className="text-text-light/80 mb-2">
                <span className="text-sm text-accent-green">Program Studi</span><br />
                {member.prodi}
              </p>
              <p className="text-text-light/80">
                <span className="text-sm text-accent-green">Fakultas</span><br />
                {member.fakultas}
              </p>
             
            </div>
          </div>
        </motion.div>
      </div>
    </motion.div>
  )
}

export default MemberCard
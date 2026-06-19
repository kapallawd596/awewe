import React, { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import { useInView } from 'react-intersection-observer'

const Statistics = () => {
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.2
  })

  const stats = [
    { label: 'Anggota', value: 10, suffix: '' },
    { label: 'Kegiatan', value: 20, suffix: '+' },
    { label: 'Hari Pengabdian', value: 30, suffix: '' },
    { label: 'Desa Binaan', value: 1, suffix: '' },
  ]

  const Counter = ({ value, suffix }) => {
    const [count, setCount] = useState(0)

    useEffect(() => {
      if (inView) {
        let start = 0
        const end = parseInt(value)
        const duration = 2000
        const increment = end / (duration / 16)

        const timer = setInterval(() => {
          start += increment
          if (start >= end) {
            setCount(end)
            clearInterval(timer)
          } else {
            setCount(Math.floor(start))
          }
        }, 16)

        return () => clearInterval(timer)
      }
    }, [inView, value])

    return (
      <span>
        {count}{suffix}
      </span>
    )
  }

  return (
    <section id="statistics" className="py-20 px-4">
      <div className="container mx-auto max-w-4xl" ref={ref}>
        <div className="glass-card rounded-2xl p-8 md:p-12">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {stats.map((stat, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, scale: 0.5 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="text-center"
              >
                <div className="text-4xl md:text-5xl font-bold gradient-text mb-2">
                  <Counter value={stat.value} suffix={stat.suffix} />
                </div>
                <div className="text-text-light/70 text-sm md:text-base">{stat.label}</div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

export default Statistics
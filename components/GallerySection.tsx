'use client'

import { useRef } from 'react'
import { motion, useScroll, useTransform } from 'framer-motion'
import ScrollAnimation from './ScrollAnimation'

const galleryImages = [
  { id: 1, src: 'gallery-1.jpg', alt: '完全個室の施術室' },
  { id: 2, src: 'gallery-2.jpg', alt: '清潔感のある院内' },
  { id: 3, src: 'gallery-3.jpg', alt: 'リハビリ風景' },
  { id: 4, src: 'gallery-4.jpg', alt: '待合スペース' },
  { id: 5, src: 'gallery-5.jpg', alt: '施設外観' },
  { id: 6, src: 'gallery-6.jpg', alt: '駐車場' },
]

export default function GallerySection() {
  const containerRef = useRef<HTMLDivElement>(null)
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start end', 'end start'],
  })

  const x = useTransform(scrollYProgress, [0, 1], ['0%', '-20%'])

  return (
    <section id="gallery" className="py-32 md:py-40 overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 md:px-8">
        <ScrollAnimation className="text-center mb-16">
          <span className="section-title">GALLERY</span>
          <h2 className="section-heading text-white">ギャラリー</h2>
        </ScrollAnimation>
      </div>

      {/* Horizontal Scroll Gallery */}
      <div ref={containerRef} className="relative">
        <motion.div style={{ x }} className="flex gap-4 md:gap-6 px-6 md:px-8">
          {galleryImages.map((image, index) => (
            <motion.div
              key={image.id}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              viewport={{ once: true }}
              className="shrink-0"
            >
              <div className="w-72 md:w-96 aspect-[4/3] placeholder-image rounded-lg overflow-hidden hover:scale-105 transition-transform duration-500">
                <span className="text-sm">{image.src}</span>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>

      {/* Grid Gallery (Alternative) */}
      <div className="max-w-7xl mx-auto px-6 md:px-8 mt-16">
        <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
          {galleryImages.slice(0, 6).map((image, index) => (
            <ScrollAnimation
              key={`grid-${image.id}`}
              delay={index * 0.1}
              className="group"
            >
              <div className="aspect-square placeholder-image rounded-lg overflow-hidden relative">
                <span className="text-xs">{image.src}</span>
                <div className="absolute inset-0 bg-primary-900/0 group-hover:bg-primary-900/30 transition-colors duration-300" />
              </div>
            </ScrollAnimation>
          ))}
        </div>
      </div>
    </section>
  )
}

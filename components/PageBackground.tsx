'use client'

import { useEffect, useState, useRef } from 'react'
import { motion } from 'framer-motion'

// hero-video.mp4: 内装動画AI（院内風景）
// hero-video-2.mp4: 施術手AI（施術シーン）
// hero-video-3.mp4: せせらぎAI（自然映像）
const backgrounds = [
  { id: 'hero', type: 'video', src: '/images/hero-video.mp4' },      // 内装 - トップ
  { id: 'concept', type: 'video', src: '/images/hero-video-3.mp4' }, // せせらぎ - コンセプト
  { id: 'features', type: 'video', src: '/images/hero-video.mp4' },  // 内装 - 選ばれる理由
  { id: 'menu', type: 'video', src: '/images/hero-video-2.mp4' },    // 施術手 - サービス
  { id: 'staff', type: 'video', src: '/images/hero-video-3.mp4' },   // せせらぎ - スタッフ
  { id: 'salon', type: 'video', src: '/images/hero-video.mp4' },     // 内装 - アクセス
]

export default function PageBackground() {
  const [activeIndex, setActiveIndex] = useState(0)
  const videoRefs = useRef<(HTMLVideoElement | null)[]>([])

  useEffect(() => {
    const sections = backgrounds.map(bg => bg.id)

    const handleScroll = () => {
      const scrollY = window.scrollY
      const windowHeight = window.innerHeight

      for (let i = sections.length - 1; i >= 0; i--) {
        const section = document.getElementById(sections[i])
        if (section) {
          const rect = section.getBoundingClientRect()
          const sectionTop = rect.top + scrollY

          if (scrollY >= sectionTop - windowHeight * 0.5) {
            if (activeIndex !== i) {
              setActiveIndex(i)
            }
            break
          }
        }
      }
    }

    window.addEventListener('scroll', handleScroll, { passive: true })
    handleScroll()

    return () => window.removeEventListener('scroll', handleScroll)
  }, [activeIndex])

  useEffect(() => {
    videoRefs.current.forEach((video, index) => {
      if (video) {
        if (index === activeIndex) {
          video.play().catch(() => {})
        }
      }
    })
  }, [activeIndex])

  return (
    <div className="fixed inset-0 z-0 overflow-hidden">
      {backgrounds.map((bg, index) => (
        <motion.div
          key={bg.id}
          initial={{ opacity: 0 }}
          animate={{
            opacity: index === activeIndex ? 1 : 0,
          }}
          transition={{
            duration: 1.2,
            ease: [0.4, 0, 0.2, 1]
          }}
          className="absolute inset-0"
        >
          {bg.type === 'video' && (
            <video
              ref={(el) => { videoRefs.current[index] = el }}
              muted
              loop
              playsInline
              autoPlay
              className="absolute inset-0 w-full h-full object-cover"
            >
              <source src={bg.src} type="video/mp4" />
            </video>
          )}
        </motion.div>
      ))}

      {/* オーバーレイ */}
      <div className="absolute inset-0 bg-gradient-to-b from-primary-900/40 via-primary-800/50 to-primary-900/60" />
    </div>
  )
}

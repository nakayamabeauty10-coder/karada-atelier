'use client'

import { motion } from 'framer-motion'

export default function HeroSection() {
  return (
    <section id="hero" className="relative h-screen w-full overflow-hidden">
      {/* Content */}
      <div className="relative z-10 h-full flex flex-col items-center justify-center px-4">
        {/* Main Catchcopy */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1.5, delay: 0.5 }}
          className="text-center"
        >
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.5 }}
            className="text-accent-gold text-sm md:text-base tracking-[0.3em] mb-6"
          >
            PHYSICAL THERAPY IN HAMAMATSU
          </motion.p>
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.8 }}
            className="text-white font-serif"
          >
            <span className="hidden md:block text-4xl lg:text-5xl tracking-[0.15em] leading-relaxed">
              あなたの<span className="text-accent-gold">"からだ"</span>と<br />
              向き合う場所
            </span>
            <span className="md:hidden text-2xl sm:text-3xl tracking-wider leading-relaxed">
              あなたの<span className="text-accent-gold">"からだ"</span>と<br />
              向き合う場所
            </span>
          </motion.h1>
        </motion.div>

        {/* Subtitle */}
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 1.5 }}
          className="mt-8 md:mt-12 text-white/80 text-sm md:text-base tracking-wide text-center leading-relaxed"
        >
          保険の制限なく、納得いくまで。<br />
          <span className="text-accent-gold">浜松市中央区</span>の理学療法士による自費リハビリテーション
        </motion.p>

        {/* CTA Buttons */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 2 }}
          className="mt-12 flex flex-col sm:flex-row gap-4"
        >
          <a
            href="#salon"
            className="px-8 py-4 bg-accent-gold text-white text-sm tracking-wider hover:bg-accent-bronze transition-colors rounded-sm"
          >
            無料相談・ご予約
          </a>
          <a
            href="#menu"
            className="px-8 py-4 border border-white/50 text-white text-sm tracking-wider hover:bg-white/10 transition-colors rounded-sm"
          >
            サービスを見る
          </a>
        </motion.div>
      </div>

      {/* Scroll Down Indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1, delay: 2.5 }}
        className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center z-10"
      >
        <span className="text-white/70 text-xs tracking-[0.3em] mb-4">
          SCROLL
        </span>
        <motion.div
          animate={{ y: [0, 10, 0] }}
          transition={{ duration: 1.5, repeat: Infinity, ease: 'easeInOut' }}
          className="w-px h-12 bg-gradient-to-b from-white/60 to-transparent"
        />
      </motion.div>
    </section>
  )
}

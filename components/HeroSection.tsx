'use client'

import { motion } from 'framer-motion'
import { useEffect, useState } from 'react'
import Lottie from 'lottie-react'
import Image from 'next/image'

// You'll need to add your confetti animation JSON file to public/animations/
// For now, we'll create a fallback confetti effect
const ConfettiFallback = () => {
  const [confetti, setConfetti] = useState<Array<{ id: number; left: number; delay: number; color: string }>>([])

  useEffect(() => {
    const colors = ['#FF69B4', '#FFB6C1', '#FFC0CB', '#FF1493', '#DC143C']
    const newConfetti = Array.from({ length: 50 }, (_, i) => ({
      id: i,
      left: Math.random() * 100,
      delay: Math.random() * 5,
      color: colors[Math.floor(Math.random() * colors.length)]
    }))
    setConfetti(newConfetti)
  }, [])

  return (
    <div className="absolute inset-0 pointer-events-none overflow-hidden">
      {confetti.map((piece) => (
        <motion.div
          key={piece.id}
          className="absolute w-2 h-2 rounded-full"
          style={{
            backgroundColor: piece.color,
            left: `${piece.left}%`,
          }}
          initial={{ y: -20, opacity: 0, rotate: 0 }}
          animate={{
            y: window.innerHeight + 20,
            opacity: [0, 1, 1, 0],
            rotate: 360,
          }}
          transition={{
            duration: 4,
            delay: piece.delay,
            repeat: Infinity,
            ease: "linear",
          }}
        />
      ))}
    </div>
  )
}

interface HeroSectionProps {
  name?: string
  photoUrl?: string
}

export default function HeroSection({ name = "Beautiful", photoUrl }: HeroSectionProps) {
  const [confettiData, setConfettiData] = useState(null)

  useEffect(() => {
    // Try to load confetti animation
    fetch('/animations/confetti.json')
      .then(response => response.json())
      .then(data => setConfettiData(data))
      .catch(() => {
        console.log('Using fallback confetti animation')
      })
  }, [])

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Animated Background */}
      <div className="absolute inset-0 romantic-gradient" />

      {/* Floating Hearts Background */}
      <div className="floating-hearts" />

      {/* Confetti Animation */}
      {confettiData ? (
        <div className="absolute inset-0 pointer-events-none">
          <Lottie
            animationData={confettiData}
            loop={true}
            className="w-full h-full"
          />
        </div>
      ) : (
        <ConfettiFallback />
      )}

      {/* Main Content */}
      <div className="relative z-10 text-center px-4 sm:px-6 lg:px-8">
        {/* Main Title */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.5 }}
          className="mb-8"
        >
          <h1 className="text-4xl sm:text-6xl lg:text-8xl font-dancing font-bold text-white mb-4">
            Happy Birthday
          </h1>
          <motion.h2
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 1.2 }}
            className="text-3xl sm:text-5xl lg:text-7xl font-dancing font-bold text-romantic-crimson mb-4"
          >
            {name}
          </motion.h2>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.5, delay: 1.8 }}
            className="text-6xl sm:text-8xl heart-pulse"
          >
            ❤️
          </motion.div>
        </motion.div>

        {/* Photo Container */}
        {photoUrl && (
          <motion.div
            initial={{ opacity: 0, scale: 0.5 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1, delay: 2 }}
            className="relative mx-auto mb-8"
          >
            <div className="relative w-64 h-64 sm:w-80 sm:h-80 lg:w-96 lg:h-96 mx-auto">
              {/* Decorative Border */}
              <motion.div
                className="absolute inset-0 rounded-full bg-gradient-to-r from-romantic-rose to-romantic-crimson p-2"
                animate={{ rotate: 360 }}
                transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
              >
                <div className="w-full h-full rounded-full bg-white p-2">
                  <div className="relative w-full h-full rounded-full overflow-hidden">
                    <Image
                      src={photoUrl}
                      alt={`${name}'s photo`}
                      fill
                      className="object-cover"
                      priority
                    />
                  </div>
                </div>
              </motion.div>

              {/* Sparkle Effects */}
              {Array.from({ length: 8 }).map((_, i) => (
                <motion.div
                  key={i}
                  className="absolute sparkle"
                  style={{
                    top: `${20 + Math.random() * 60}%`,
                    left: `${20 + Math.random() * 60}%`,
                  }}
                  animate={{
                    scale: [0, 1, 0],
                    opacity: [0, 1, 0],
                  }}
                  transition={{
                    duration: 2,
                    delay: i * 0.3,
                    repeat: Infinity,
                  }}
                />
              ))}
            </div>
          </motion.div>
        )}

        {/* Subtitle */}
        <motion.p
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 2.5 }}
          className="text-xl sm:text-2xl text-white font-light mb-8"
        >
          Today is all about celebrating you! ✨
        </motion.p>

        {/* Scroll Indicator */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.5, delay: 3 }}
          className="absolute bottom-8 left-1/2 transform -translate-x-1/2"
        >
          <motion.div
            animate={{ y: [0, 10, 0] }}
            transition={{ duration: 2, repeat: Infinity }}
            className="text-white text-2xl"
          >
            ↓
          </motion.div>
        </motion.div>
      </div>

      {/* Additional floating elements */}
      <motion.div
        className="absolute top-20 left-10 text-4xl"
        animate={{
          y: [0, -20, 0],
          rotate: [0, 10, -10, 0],
        }}
        transition={{
          duration: 4,
          repeat: Infinity,
          ease: "easeInOut",
        }}
      >
        🎂
      </motion.div>

      <motion.div
        className="absolute top-40 right-16 text-3xl"
        animate={{
          y: [0, -15, 0],
          rotate: [0, -10, 10, 0],
        }}
        transition={{
          duration: 3,
          repeat: Infinity,
          ease: "easeInOut",
          delay: 1,
        }}
      >
        🎉
      </motion.div>

      <motion.div
        className="absolute bottom-40 left-20 text-3xl"
        animate={{
          y: [0, -10, 0],
          x: [0, 10, 0],
        }}
        transition={{
          duration: 5,
          repeat: Infinity,
          ease: "easeInOut",
          delay: 2,
        }}
      >
        🌹
      </motion.div>
    </section>
  )
}

'use client'

import { motion } from 'framer-motion'
import { useEffect, useState } from 'react'
import { useInView } from 'react-intersection-observer'

interface ClosingSectionProps {
  message?: string
  name?: string
}

export default function ClosingSection({
  message = "I love you forever",
  name = "Beautiful"
}: ClosingSectionProps) {
  const [displayedText, setDisplayedText] = useState('')
  const [showCursor, setShowCursor] = useState(true)
  const [animationComplete, setAnimationComplete] = useState(false)
  const [ref, inView] = useInView({
    threshold: 0.5,
    triggerOnce: true
  })

  const fullMessage = `${message} ❤️`

  useEffect(() => {
    if (!inView) return

    let index = 0
    const timer = setInterval(() => {
      if (index <= fullMessage.length) {
        setDisplayedText(fullMessage.slice(0, index))
        index++
      } else {
        clearInterval(timer)
        setAnimationComplete(true)
        // Stop cursor blinking after animation
        setTimeout(() => setShowCursor(false), 2000)
      }
    }, 150)

    return () => clearInterval(timer)
  }, [inView, fullMessage])

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden bg-gradient-to-br from-romantic-lavender/20 via-romantic-blush/30 to-romantic-peach/20">
      {/* Animated Background */}
      <div className="absolute inset-0">
        <div className="romantic-gradient opacity-30" />
      </div>

      {/* Floating Hearts Background */}
      <div className="absolute inset-0 pointer-events-none">
        {Array.from({ length: 25 }).map((_, i) => (
          <motion.div
            key={i}
            className="absolute text-romantic-rose"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
              fontSize: `${16 + Math.random() * 24}px`,
            }}
            animate={{
              y: [0, -40, 0],
              x: [0, Math.random() * 30 - 15, 0],
              opacity: [0.3, 0.8, 0.3],
              rotate: [0, 360],
            }}
            transition={{
              duration: 6 + Math.random() * 4,
              repeat: Infinity,
              delay: Math.random() * 5,
              ease: "easeInOut",
            }}
          >
            {i % 4 === 0 ? '💕' : i % 4 === 1 ? '💖' : i % 4 === 2 ? '💗' : '💝'}
          </motion.div>
        ))}
      </div>

      {/* Fireworks Effect */}
      {animationComplete && (
        <div className="absolute inset-0 pointer-events-none">
          {Array.from({ length: 8 }).map((_, i) => (
            <motion.div
              key={i}
              className="absolute"
              style={{
                left: `${20 + (i * 10)}%`,
                top: `${30 + Math.random() * 40}%`,
              }}
              initial={{ scale: 0, opacity: 0 }}
              animate={{
                scale: [0, 1.5, 0],
                opacity: [0, 1, 0],
              }}
              transition={{
                duration: 2,
                delay: i * 0.3,
                repeat: Infinity,
                repeatDelay: 4,
              }}
            >
              <div className="relative">
                <span className="text-4xl">🎆</span>
                {/* Sparkle particles */}
                {Array.from({ length: 6 }).map((_, j) => (
                  <motion.div
                    key={j}
                    className="absolute top-1/2 left-1/2"
                    animate={{
                      x: [0, Math.cos(j * 60 * Math.PI / 180) * 30],
                      y: [0, Math.sin(j * 60 * Math.PI / 180) * 30],
                      opacity: [1, 0],
                    }}
                    transition={{
                      duration: 1.5,
                      delay: i * 0.3 + 0.5,
                      repeat: Infinity,
                      repeatDelay: 4,
                    }}
                  >
                    <span className="text-yellow-300">✨</span>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      )}

      {/* Main Content */}
      <div className="relative z-10 text-center px-4 sm:px-6 lg:px-8 max-w-4xl mx-auto">
        {/* Pre-typewriter message */}
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="mb-12"
        >
          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-dancing text-romantic-crimson mb-6">
            Before I end this special message...
          </h2>
          <p className="text-lg sm:text-xl text-gray-600 font-light">
            I want you to know something from the bottom of my heart 💗
          </p>
        </motion.div>

        {/* Typewriter Text */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={inView ? { opacity: 1 } : {}}
          transition={{ duration: 0.5, delay: 1 }}
          className="mb-12"
        >
          <div className="relative inline-block">
            <h1 className="text-4xl sm:text-6xl lg:text-8xl font-dancing font-bold text-transparent bg-clip-text bg-gradient-to-r from-romantic-rose via-romantic-crimson to-romantic-burgundy">
              {displayedText}
              {showCursor && (
                <motion.span
                  animate={{ opacity: [1, 0] }}
                  transition={{ duration: 0.8, repeat: Infinity }}
                  className="text-romantic-rose"
                >
                  |
                </motion.span>
              )}
            </h1>

            {/* Text glow effect */}
            <div className="absolute inset-0 text-4xl sm:text-6xl lg:text-8xl font-dancing font-bold text-romantic-rose opacity-20 blur-sm">
              {displayedText}
            </div>
          </div>
        </motion.div>

        {/* Post-typewriter content */}
        {animationComplete && (
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.5 }}
          >
            <div className="mb-8">
              <motion.div
                animate={{
                  scale: [1, 1.1, 1],
                  rotate: [0, 5, -5, 0]
                }}
                transition={{
                  duration: 2,
                  repeat: Infinity,
                  ease: "easeInOut"
                }}
                className="text-6xl sm:text-8xl mb-6"
              >
                💖
              </motion.div>

              <p className="text-xl sm:text-2xl text-gray-700 font-light leading-relaxed max-w-2xl mx-auto">
                Thank you for being the most wonderful person in my life, {name}.
                Every day with you is a blessing! 🌟
              </p>
            </div>

            {/* Birthday wishes */}
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.8, delay: 1 }}
              className="memory-card p-8 rounded-2xl max-w-2xl mx-auto"
            >
              <div className="text-5xl mb-4">🎂</div>
              <h3 className="text-2xl sm:text-3xl font-dancing text-romantic-crimson mb-4">
                Happy Birthday!
              </h3>
              <p className="text-lg text-gray-600">
                May this new year of your life be filled with joy, love, laughter,
                and all the wonderful things you deserve. Here's to making more
                beautiful memories together! 🥳
              </p>
            </motion.div>

            {/* Final flourish */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 1, delay: 2 }}
              className="mt-12"
            >
              <div className="flex justify-center items-center gap-4 text-4xl">
                <motion.span
                  animate={{ rotate: [0, 15, -15, 0] }}
                  transition={{ duration: 2, repeat: Infinity, delay: 0 }}
                >
                  🌹
                </motion.span>
                <motion.span
                  animate={{ scale: [1, 1.2, 1] }}
                  transition={{ duration: 1.5, repeat: Infinity, delay: 0.5 }}
                >
                  💕
                </motion.span>
                <motion.span
                  animate={{ rotate: [0, -15, 15, 0] }}
                  transition={{ duration: 2, repeat: Infinity, delay: 1 }}
                >
                  🌹
                </motion.span>
              </div>
            </motion.div>
          </motion.div>
        )}
      </div>

      {/* Corner decorations */}
      <motion.div
        className="absolute top-10 left-10 text-6xl opacity-30"
        animate={{
          rotate: [0, 10, -10, 0],
          scale: [1, 1.1, 1],
        }}
        transition={{ duration: 4, repeat: Infinity }}
      >
        🎈
      </motion.div>

      <motion.div
        className="absolute top-10 right-10 text-6xl opacity-30"
        animate={{
          rotate: [0, -10, 10, 0],
          scale: [1, 1.1, 1],
        }}
        transition={{ duration: 4, repeat: Infinity, delay: 2 }}
      >
        🎈
      </motion.div>

      <motion.div
        className="absolute bottom-10 left-10 text-5xl opacity-30"
        animate={{
          y: [0, -10, 0],
          rotate: [0, 5, -5, 0],
        }}
        transition={{ duration: 3, repeat: Infinity, delay: 1 }}
      >
        🌟
      </motion.div>

      <motion.div
        className="absolute bottom-10 right-10 text-5xl opacity-30"
        animate={{
          y: [0, -10, 0],
          rotate: [0, -5, 5, 0],
        }}
        transition={{ duration: 3, repeat: Infinity, delay: 1.5 }}
      >
        🌟
      </motion.div>
    </section>
  )
}

'use client'

import { motion, AnimatePresence } from 'framer-motion'
import { useState } from 'react'
import { useInView } from 'react-intersection-observer'

interface GiftRevealSectionProps {
  giftMessage?: string
  giftImageUrl?: string
}

export default function GiftRevealSection({
  giftMessage = "You are the most amazing person in my life! Every day with you is a gift. I love your smile, your laugh, your kind heart, and the way you make everything better just by being you. Happy Birthday, my love! 💕",
  giftImageUrl
}: GiftRevealSectionProps) {
  const [isOpened, setIsOpened] = useState(false)
  const [showContent, setShowContent] = useState(false)
  const [ref, inView] = useInView({
    threshold: 0.3,
    triggerOnce: true
  })

  const handleGiftClick = () => {
    if (!isOpened) {
      setIsOpened(true)
      setTimeout(() => setShowContent(true), 800)
    }
  }

  return (
    <section className="relative py-20 bg-gradient-to-br from-romantic-lavender/30 to-romantic-blush/30 overflow-hidden">
      {/* Background decorations */}
      <div className="absolute inset-0 pointer-events-none">
        {Array.from({ length: 15 }).map((_, i) => (
          <motion.div
            key={i}
            className="absolute"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
            }}
            animate={{
              y: [0, -30, 0],
              x: [0, Math.random() * 20 - 10, 0],
              opacity: [0.2, 0.5, 0.2],
            }}
            transition={{
              duration: 8 + Math.random() * 4,
              repeat: Infinity,
              delay: Math.random() * 5,
            }}
          >
            <span className="text-2xl">✨</span>
          </motion.div>
        ))}
      </div>

      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Title */}
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 50 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center mb-12"
        >
          <h2 className="text-4xl sm:text-5xl lg:text-6xl font-dancing font-bold text-romantic-crimson mb-4">
            I Have Something For You
          </h2>
          <p className="text-xl text-gray-600 mb-8">
            Click the gift box to reveal your surprise! 🎁
          </p>
        </motion.div>

        {/* Gift Box Container */}
        <div className="flex justify-center items-center min-h-[500px]">
          <AnimatePresence mode="wait">
            {!isOpened ? (
              // Closed Gift Box
              <motion.div
                key="closed-gift"
                initial={{ opacity: 0, scale: 0.5 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.8 }}
                transition={{ duration: 0.5 }}
                className="relative cursor-pointer"
                onClick={handleGiftClick}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                {/* Gift Box Base */}
                <div className="relative">
                  <motion.div
                    className="w-48 h-48 sm:w-64 sm:h-64 bg-gradient-to-br from-romantic-rose to-romantic-crimson rounded-lg shadow-2xl"
                    animate={{
                      boxShadow: [
                        "0 25px 50px -12px rgba(220, 20, 60, 0.25)",
                        "0 25px 50px -12px rgba(220, 20, 60, 0.4)",
                        "0 25px 50px -12px rgba(220, 20, 60, 0.25)"
                      ]
                    }}
                    transition={{ duration: 2, repeat: Infinity }}
                  >
                    {/* Gift Box Lid */}
                    <motion.div
                      className="absolute -top-4 -left-4 -right-4 h-8 bg-gradient-to-br from-romantic-burgundy to-romantic-crimson rounded-lg shadow-lg"
                      animate={{ y: [0, -2, 0] }}
                      transition={{ duration: 2, repeat: Infinity }}
                    />

                    {/* Ribbon Vertical */}
                    <div className="absolute inset-x-0 top-0 bottom-0 w-8 bg-gradient-to-b from-yellow-300 to-yellow-400 left-1/2 transform -translate-x-1/2 shadow-md" />

                    {/* Ribbon Horizontal */}
                    <div className="absolute inset-y-0 left-0 right-0 h-8 bg-gradient-to-r from-yellow-300 to-yellow-400 top-1/2 transform -translate-y-1/2 shadow-md" />

                    {/* Bow */}
                    <motion.div
                      className="absolute -top-6 left-1/2 transform -translate-x-1/2"
                      animate={{ rotate: [0, 5, -5, 0] }}
                      transition={{ duration: 3, repeat: Infinity }}
                    >
                      <div className="text-6xl">🎀</div>
                    </motion.div>

                    {/* Sparkle effects around the box */}
                    {Array.from({ length: 8 }).map((_, i) => (
                      <motion.div
                        key={i}
                        className="absolute text-yellow-300"
                        style={{
                          top: `${Math.random() * 100}%`,
                          left: `${Math.random() * 100}%`,
                        }}
                        animate={{
                          scale: [0, 1, 0],
                          rotate: [0, 180, 360],
                          opacity: [0, 1, 0],
                        }}
                        transition={{
                          duration: 2,
                          delay: i * 0.3,
                          repeat: Infinity,
                        }}
                      >
                        ✨
                      </motion.div>
                    ))}
                  </motion.div>

                  {/* Click instruction */}
                  <motion.p
                    className="text-center mt-6 text-romantic-crimson font-medium"
                    animate={{ opacity: [0.5, 1, 0.5] }}
                    transition={{ duration: 2, repeat: Infinity }}
                  >
                    Click to open! 👆
                  </motion.p>
                </div>
              </motion.div>
            ) : (
              // Opened Gift Box with Content
              <motion.div
                key="opened-gift"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.8 }}
                className="text-center max-w-4xl mx-auto"
              >
                {/* Opening Animation */}
                <motion.div
                  initial={{ scale: 0, rotate: -180 }}
                  animate={{ scale: 1, rotate: 0 }}
                  transition={{ duration: 0.8, type: "spring" }}
                  className="mb-8"
                >
                  <div className="text-8xl mb-4">🎉</div>
                  <h3 className="text-3xl sm:text-4xl font-dancing text-romantic-crimson mb-6">
                    Surprise!
                  </h3>
                </motion.div>

                {/* Gift Content */}
                <AnimatePresence>
                  {showContent && (
                    <motion.div
                      initial={{ opacity: 0, y: 50 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.8 }}
                    >
                      {/* Gift Image (if provided) */}
                      {giftImageUrl && (
                        <motion.div
                          initial={{ scale: 0 }}
                          animate={{ scale: 1 }}
                          transition={{ duration: 0.6, delay: 0.2 }}
                          className="mb-8"
                        >
                          <div className="relative w-64 h-64 mx-auto rounded-2xl overflow-hidden shadow-2xl">
                            <img
                              src={giftImageUrl}
                              alt="Special gift"
                              className="w-full h-full object-cover"
                            />
                          </div>
                        </motion.div>
                      )}

                      {/* Gift Message */}
                      <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ duration: 1, delay: 0.4 }}
                        className="memory-card p-8 rounded-2xl max-w-2xl mx-auto"
                      >
                        <div className="text-4xl mb-4">💝</div>
                        <p className="text-lg sm:text-xl text-gray-700 leading-relaxed font-light">
                          {giftMessage}
                        </p>
                      </motion.div>

                      {/* Floating hearts after reveal */}
                      {Array.from({ length: 12 }).map((_, i) => (
                        <motion.div
                          key={i}
                          className="absolute text-romantic-rose pointer-events-none"
                          style={{
                            left: `${20 + Math.random() * 60}%`,
                            top: `${30 + Math.random() * 40}%`,
                          }}
                          initial={{ opacity: 0, scale: 0 }}
                          animate={{
                            opacity: [0, 1, 0],
                            scale: [0, 1, 0],
                            y: [0, -100],
                            x: [0, Math.random() * 60 - 30],
                          }}
                          transition={{
                            duration: 3,
                            delay: 0.6 + i * 0.1,
                            ease: "easeOut",
                          }}
                        >
                          💕
                        </motion.div>
                      ))}
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* Reset button (for demo purposes) */}
        {isOpened && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 2 }}
            className="text-center mt-8"
          >
            <button
              onClick={() => {
                setIsOpened(false)
                setShowContent(false)
              }}
              className="px-6 py-3 bg-romantic-rose text-white rounded-full hover:bg-romantic-crimson transition-colors duration-300 font-medium"
            >
              Open Again? 🎁
            </button>
          </motion.div>
        )}
      </div>
    </section>
  )
}

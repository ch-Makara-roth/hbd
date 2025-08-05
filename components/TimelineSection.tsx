'use client'

import { motion } from 'framer-motion'
import { useInView } from 'react-intersection-observer'
import Image from 'next/image'
import { useState } from 'react'

interface Memory {
  id: number
  title: string
  date: string
  description: string
  imageUrl: string
  emoji: string
}

interface TimelineSectionProps {
  memories?: Memory[]
}

const defaultMemories: Memory[] = [
  {
    id: 1,
    title: "First Meeting",
    date: "A magical day",
    description: "The moment I knew you were special ✨",
    imageUrl: "/images/memory1.jpg",
    emoji: "💫"
  },
  {
    id: 2,
    title: "Our First Date",
    date: "Unforgettable evening",
    description: "Dinner, laughter, and endless conversations 🥰",
    imageUrl: "/images/memory2.jpg",
    emoji: "🌹"
  },
  {
    id: 3,
    title: "Beach Adventure",
    date: "Summer vibes",
    description: "Sand between our toes and love in the air 🏖️",
    imageUrl: "/images/memory3.jpg",
    emoji: "🌊"
  },
  {
    id: 4,
    title: "Cozy Movie Night",
    date: "Perfect evening",
    description: "Cuddled up watching our favorite movies 🎬",
    imageUrl: "/images/memory4.jpg",
    emoji: "🍿"
  },
  {
    id: 5,
    title: "Adventure Together",
    date: "Exploring the world",
    description: "Every journey is better with you by my side 🗺️",
    imageUrl: "/images/memory5.jpg",
    emoji: "✈️"
  }
]

const TimelineItem = ({ memory, index, isLast }: { memory: Memory; index: number; isLast: boolean }) => {
  const [ref, inView] = useInView({
    threshold: 0.3,
    triggerOnce: true
  })

  const [imageError, setImageError] = useState(false)
  const isLeft = index % 2 === 0

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, x: isLeft ? -100 : 100 }}
      animate={inView ? { opacity: 1, x: 0 } : {}}
      transition={{ duration: 0.8, delay: index * 0.2 }}
      className="relative flex items-center justify-center mb-16"
    >
      {/* Timeline line */}
      {!isLast && (
        <div className="absolute top-full left-1/2 transform -translate-x-1/2 w-1 h-16 bg-gradient-to-b from-romantic-rose to-romantic-pink opacity-50" />
      )}

      {/* Timeline dot */}
      <motion.div
        initial={{ scale: 0 }}
        animate={inView ? { scale: 1 } : {}}
        transition={{ duration: 0.5, delay: index * 0.2 + 0.3 }}
        className="absolute left-1/2 transform -translate-x-1/2 w-6 h-6 bg-romantic-rose rounded-full border-4 border-white shadow-lg z-10"
      />

      {/* Content */}
      <div className={`w-full max-w-6xl flex items-center ${isLeft ? 'flex-row' : 'flex-row-reverse'} gap-8`}>
        {/* Text Content */}
        <div className="flex-1 px-4">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: index * 0.2 + 0.4 }}
            className={`memory-card p-6 rounded-2xl ${isLeft ? 'text-right' : 'text-left'}`}
          >
            <div className="flex items-center gap-2 mb-2 justify-center sm:justify-start">
              <span className="text-3xl">{memory.emoji}</span>
              <h3 className="text-2xl sm:text-3xl font-dancing font-bold text-romantic-crimson">
                {memory.title}
              </h3>
            </div>

            <p className="text-romantic-rose font-medium mb-3 text-sm sm:text-base">
              {memory.date}
            </p>

            <p className="text-gray-700 text-base sm:text-lg leading-relaxed">
              {memory.description}
            </p>
          </motion.div>
        </div>

        {/* Image */}
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={inView ? { opacity: 1, scale: 1 } : {}}
          transition={{ duration: 0.6, delay: index * 0.2 + 0.5 }}
          className="flex-1 px-4"
        >
          <div className="relative group">
            <div className="relative w-full h-64 sm:h-80 rounded-2xl overflow-hidden shadow-xl">
              {!imageError ? (
                <Image
                  src={memory.imageUrl}
                  alt={memory.title}
                  fill
                  className="object-cover transition-transform duration-500 group-hover:scale-110"
                  onError={() => setImageError(true)}
                />
              ) : (
                <div className="w-full h-full bg-gradient-to-br from-romantic-pink to-romantic-rose flex items-center justify-center">
                  <div className="text-center text-white">
                    <div className="text-6xl mb-4">{memory.emoji}</div>
                    <p className="text-xl font-dancing">{memory.title}</p>
                    <p className="text-sm opacity-80 mt-2">Add your photo here!</p>
                  </div>
                </div>
              )}

              {/* Overlay on hover */}
              <div className="absolute inset-0 bg-gradient-to-t from-romantic-crimson/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
            </div>

            {/* Decorative border */}
            <div className="absolute -inset-2 bg-gradient-to-r from-romantic-rose to-romantic-pink rounded-2xl opacity-20 -z-10" />

            {/* Heart decorations */}
            <motion.div
              animate={{
                scale: [1, 1.2, 1],
                rotate: [0, 10, -10, 0]
              }}
              transition={{
                duration: 3,
                repeat: Infinity,
                delay: index * 0.5
              }}
              className="absolute -top-4 -right-4 text-2xl"
            >
              💖
            </motion.div>
          </div>
        </motion.div>
      </div>
    </motion.div>
  )
}

export default function TimelineSection({ memories = defaultMemories }: TimelineSectionProps) {
  const [titleRef, titleInView] = useInView({
    threshold: 0.5,
    triggerOnce: true
  })

  return (
    <section className="relative py-20 bg-gradient-to-b from-white to-romantic-peach/20 overflow-hidden">
      {/* Background decorations */}
      <div className="absolute inset-0 pointer-events-none">
        {Array.from({ length: 20 }).map((_, i) => (
          <motion.div
            key={i}
            className="absolute text-romantic-pink/10"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
              fontSize: `${20 + Math.random() * 40}px`,
            }}
            animate={{
              y: [0, -20, 0],
              rotate: [0, 360],
              opacity: [0.1, 0.3, 0.1],
            }}
            transition={{
              duration: 10 + Math.random() * 10,
              repeat: Infinity,
              delay: Math.random() * 5,
            }}
          >
            ❤️
          </motion.div>
        ))}
      </div>

      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Title */}
        <motion.div
          ref={titleRef}
          initial={{ opacity: 0, y: 50 }}
          animate={titleInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center mb-20"
        >
          <h2 className="text-4xl sm:text-5xl lg:text-6xl font-dancing font-bold text-romantic-crimson mb-4">
            Our Beautiful Journey
          </h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Every moment with you is a treasure I hold close to my heart 💕
          </p>

          {/* Decorative line */}
          <motion.div
            initial={{ width: 0 }}
            animate={titleInView ? { width: '100px' } : {}}
            transition={{ duration: 1, delay: 0.5 }}
            className="h-1 bg-gradient-to-r from-romantic-rose to-romantic-pink mx-auto mt-6 rounded-full"
          />
        </motion.div>

        {/* Timeline */}
        <div className="relative">
          {/* Main timeline line */}
          <div className="absolute left-1/2 transform -translate-x-1/2 w-1 h-full bg-gradient-to-b from-romantic-rose to-romantic-pink opacity-30" />

          {memories.map((memory, index) => (
            <TimelineItem
              key={memory.id}
              memory={memory}
              index={index}
              isLast={index === memories.length - 1}
            />
          ))}
        </div>

        {/* Bottom decoration */}
        <motion.div
          initial={{ opacity: 0, scale: 0 }}
          whileInView={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8 }}
          className="text-center mt-16"
        >
          <div className="text-6xl mb-4">💝</div>
          <p className="text-xl font-dancing text-romantic-crimson">
            And many more memories to come...
          </p>
        </motion.div>
      </div>
    </section>
  )
}

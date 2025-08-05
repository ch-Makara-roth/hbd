"use client";

import { motion } from "framer-motion";
import { useEffect, useState } from "react";
import HeroSection from "@/components/HeroSection";
import TimelineSection from "@/components/TimelineSection";
import GiftRevealSection from "@/components/GiftRevealSection";
import ClosingSection from "@/components/ClosingSection";
import LoadingScreen from "@/components/LoadingScreen";

// You can customize these values for the birthday person
const BIRTHDAY_PERSON = {
  name: "Beautiful", // Change this to her name
  photoUrl: "/images/1.jpeg", // Add her photo to public/images/
  giftMessage:
    "You are the most amazing person in my life! Every day with you is a gift. I love your smile, your laugh, your kind heart, and the way you make everything better just by being you. Thank you for being you, for loving me, and for making every moment we share so special. Happy Birthday, my love! 💕",
  giftImageUrl: "/images/9.png", // Optional: add a special gift image
};

// Customize your memories here
const MEMORIES = [
  {
    id: 1,
    title: "First Meeting",
    date: "A magical day",
    description: "The moment I knew you were special ✨",
    imageUrl: "/images/6.jpeg",
    emoji: "💫",
  },
  {
    id: 2,
    title: "Our First Date",
    date: "Unforgettable evening",
    description: "Dinner, laughter, and endless conversations 🥰",
    imageUrl: "/images/2.jpeg",
    emoji: "🌹",
  },
  {
    id: 3,
    title: "Beach Adventure",
    date: "Summer vibes",
    description: "Sand between our toes and love in the air 🏖️",
    imageUrl: "/images/3.jpeg",
    emoji: "🌊",
  },
  {
    id: 4,
    title: "Cozy Movie Night",
    date: "Perfect evening",
    description: "Cuddled up watching our favorite movies 🎬",
    imageUrl: "/images/7.jpeg",
    emoji: "🍿",
  },
  {
    id: 5,
    title: "Adventure Together",
    date: "Exploring the world",
    description: "Every journey is better with you by my side 🗺️",
    imageUrl: "/images/8.jpeg",
    emoji: "✈️",
  },
];

export default function Home() {
  const [isLoaded, setIsLoaded] = useState(false);
  const [showLoading, setShowLoading] = useState(true);

  useEffect(() => {
    // Simulate loading time and prepare animations
    const timer = setTimeout(() => {
      setIsLoaded(true);
    }, 100);

    return () => clearTimeout(timer);
  }, []);

  const handleLoadingComplete = () => {
    setShowLoading(false);
  };

  if (showLoading) {
    return (
      <LoadingScreen
        onLoadingComplete={handleLoadingComplete}
        duration={3000}
      />
    );
  }

  return (
    <main className="relative">
      {/* Smooth scroll container */}
      <div className="scroll-smooth">
        {/* Hero Section */}
        <HeroSection
          name={BIRTHDAY_PERSON.name}
          photoUrl={BIRTHDAY_PERSON.photoUrl}
        />

        {/* Timeline Section */}
        <TimelineSection memories={MEMORIES} />

        {/* Gift Reveal Section */}
        <GiftRevealSection
          giftMessage={BIRTHDAY_PERSON.giftMessage}
          giftImageUrl={BIRTHDAY_PERSON.giftImageUrl}
        />

        {/* Closing Section */}
        <ClosingSection
          message="I love you forever"
          name={BIRTHDAY_PERSON.name}
        />
      </div>

      {/* Background music player (optional) */}
      {/* Uncomment and add your audio file if desired
      <audio autoPlay loop className="hidden">
        <source src="/audio/birthday-song.mp3" type="audio/mp3" />
      </audio>
      */}

      {/* Floating action button for scroll to top */}
      <motion.button
        className="fixed bottom-8 right-8 w-14 h-14 bg-romantic-rose text-white rounded-full shadow-lg hover:bg-romantic-crimson transition-all duration-300 z-50 flex items-center justify-center text-2xl"
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.9 }}
        onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
        initial={{ opacity: 0, y: 100 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 3 }}
      >
        ↑
      </motion.button>

      {/* Easter egg: Secret message on konami code or special gesture */}
      <div className="hidden" id="secret-message">
        <motion.div
          className="fixed inset-0 bg-black bg-opacity-80 flex items-center justify-center z-50"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
        >
          <div className="text-center text-white p-8">
            <div className="text-6xl mb-4">💕</div>
            <p className="text-2xl font-dancing mb-4">Secret Message:</p>
            <p className="text-lg">
              You found the hidden message! You're as curious as you are
              beautiful! 😘
            </p>
          </div>
        </motion.div>
      </div>
    </main>
  );
}

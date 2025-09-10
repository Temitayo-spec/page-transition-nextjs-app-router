'use client';
import { motion, Variants } from 'framer-motion';
import { useState, useEffect } from 'react';

interface AnimatedTextProps {
  text: string;
  className?: string;
  animateBy?: 'char' | 'word';
  staggerDelay?: number;
  duration?: number;
}

export const AnimatedText: React.FC<AnimatedTextProps> = ({
  text,
  className = '',
  animateBy = 'char',
  staggerDelay = 0.05,
  duration = 0.6,
}) => {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    setIsVisible(true);
  }, []);

  const containerVariants: Variants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: staggerDelay,
        delayChildren: 0.2,
      },
    },
  };

  const itemVariants: Variants = {
    hidden: {
      y: 500,
      transformOrigin: 'center bottom',
    },
    visible: {
      y: 0,
      transformOrigin: 'center bottom',
      transition: {
        duration: duration,
        ease: [0.87, 0, 0.13, 1],
      },
    },
  };

  const renderAnimatedText = () => {
    if (animateBy === 'word') {
      const words = text.split(' ');
      return words.map((word, wordIndex) => (
        <motion.span
          key={`word-${wordIndex}`}
          variants={itemVariants}
          className="inline-flex mr-2"
        >
          {word}
        </motion.span>
      ));
    } else {
      return text.split('').map((char, charIndex) => (
        <div
          key={`char-wrapper-${charIndex}`}
          className="inline-flex overflow-hidden relative"
          style={{ minWidth: char === ' ' ? '0.25em' : 'auto' }}
        >
          <motion.span
            key={`char-${charIndex}`}
            variants={itemVariants}
            className="inline-block"
          >
            {char === ' ' ? '\u00A0' : char}
          </motion.span>
        </div>
      ));
    }
  };

  return (
    <motion.div
      variants={containerVariants}
      initial="hidden"
      animate={isVisible ? 'visible' : 'hidden'}
      className={className}
    >
      {renderAnimatedText()}
    </motion.div>
  );
};

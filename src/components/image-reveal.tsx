import Image, { StaticImageData } from 'next/image';
import { useRef } from 'react';
import { motion, useScroll, useTransform, useInView } from 'framer-motion';

type ImageRevealProps = {
  src: string | StaticImageData;
  alt: string;
  index: number;
};

const ImageReveal = ({ src, alt, index }: ImageRevealProps) => {
  const containerRef = useRef(null);
  const isInView = useInView(containerRef, { once: true, margin: '-100px' });

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start end', 'end start'],
  });

  const y = useTransform(
    scrollYProgress,
    [0, 1],
    index % 2 === 0 ? ['0%', '-10%'] : ['0%', '-15%']
  );

  return (
    <motion.div
      ref={containerRef}
      className="relative overflow-hidden aspect-[5/7]"
      initial={{ opacity: 0, y: 50 }}
      animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 50 }}
      transition={{ duration: 0.6, delay: 0.1 }}
    >
      <motion.div
        className="absolute inset-0 bg-[#e3e4d8] z-10 origin-bottom"
        initial={{ scaleY: 1 }}
        animate={isInView ? { scaleY: 0 } : { scaleY: 1 }}
        transition={{
          duration: 1.2,
          ease: [0.87, 0, 0.13, 1],
          delay: 0.2,
        }}
      />

      <motion.div className="relative w-full h-[120%] -top-[10%]" style={{ y }}>
        <Image
          src={src}
          alt={alt}
          fill
          className="object-cover"
          sizes="(max-width: 768px) 100vw, 30vw"
          priority={index < 2}
        />
      </motion.div>
    </motion.div>
  );
};


export { ImageReveal };
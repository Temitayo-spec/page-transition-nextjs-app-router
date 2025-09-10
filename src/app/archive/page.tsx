'use client';
import { ReactLenis } from 'lenis/react';
import Image, { StaticImageData } from 'next/image';
import { useRef } from 'react';
import { motion, useScroll, useTransform, useInView } from 'framer-motion';
import img_01 from '../../../public/img-01.jpg';
import img_02 from '../../../public/img-02.jpg';
import img_03 from '../../../public/img-03.jpg';
import img_04 from '../../../public/img-04.jpg';
import img_05 from '../../../public/img-05.jpg';
import img_06 from '../../../public/img-06.jpg';

type ImageRevealProps = {
  src: string | StaticImageData;
  alt: string;
  index: number;
};

const ImageReveal = ({ src, alt, index }: ImageRevealProps) => {
  const containerRef = useRef(null);
  const isInView = useInView(containerRef, { once: true, margin: '-100px' });

  // Parallax effect
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start end', 'end start'],
  });

  // Different parallax speeds for odd/even images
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
      {/* Overlay that scales down to reveal image */}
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

      {/* Parallax image container */}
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

const Page = () => {
  const images = [
    { src: img_01, alt: 'Image 01' },
    { src: img_02, alt: 'Image 02' },
    { src: img_03, alt: 'Image 03' },
    { src: img_04, alt: 'Image 04' },
    { src: img_05, alt: 'Image 05' },
    { src: img_06, alt: 'Image 06' },
  ];

  return (
    <>
      <ReactLenis root options={{ lerp: 0.1, duration: 1.5 }} />
      <div className="relative min-h-screen w-full bg-[#e3e4d8]">
        <div className="w-full max-w-[30%] mx-auto px-8 py-[15rem] flex flex-col gap-16">
          {images.map((image, index) => (
            <ImageReveal
              key={index}
              src={image.src}
              alt={image.alt}
              index={index}
            />
          ))}
        </div>

        {/* Optional: Add some extra space at the bottom */}
        <div className="h-[30vh]" />
      </div>
    </>
  );
};

export default Page;

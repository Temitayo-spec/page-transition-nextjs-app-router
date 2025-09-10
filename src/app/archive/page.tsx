'use client';
import { ReactLenis } from 'lenis/react';
import img_01 from '../../../public/img-01.jpg';
import img_02 from '../../../public/img-02.jpg';
import img_03 from '../../../public/img-03.jpg';
import img_04 from '../../../public/img-04.jpg';
import img_05 from '../../../public/img-05.jpg';
import img_06 from '../../../public/img-06.jpg';
import { ImageReveal } from '@/components/image-reveal';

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

        <div className="h-[30vh]" />
      </div>
    </>
  );
};

export default Page;

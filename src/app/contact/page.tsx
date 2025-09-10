import { AnimatedText } from '@/components/animated-texts';

const Page = () => {
  return (
    <div className="w-full h-full min-h-screen bg-[#e3e4d8]">
      <div className="w-full h-screen flex justify-center items-center p-8">
        <AnimatedText
          text="Get in Touch"
          className="uppercase text-[#141414] leading-[1] text-[12rem] font-bold"
          animateBy={'char'}
          staggerDelay={0.08}
          duration={1.5}
        />
      </div>
    </div>
  );
};

export default Page;

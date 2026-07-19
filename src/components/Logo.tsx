import { cn } from '../utils';

export default function Logo({ className }: { className?: string }) {
  return (
    <div className={cn("relative inline-block select-none", className)} style={{ width: '160px', height: '80px' }}>
      
      {/* Top Text: Vidyut */}
      {/* We use a container with a fixed height and overflow-hidden to cut off the descender of 'y' exactly at the horizontal line */}
      <div className="absolute top-0 left-0 w-full h-[45px] overflow-hidden z-10">
        <div className="flex font-display text-[46px] font-normal tracking-tight leading-none">
          <span className="text-white">Vid</span>
          <span className="text-vidyut-pink">y</span>
          <span className="text-white">ut</span>
        </div>
      </div>
      
      {/* Extended Shirorekha (Horizontal line) */}
      <div className="absolute top-[43px] left-[20px] h-[3px] bg-vidyut-pink w-[100px] z-20" />

      {/* Bottom Text: वेदa */}
      <div className="absolute top-[36px] left-[74px] flex items-end leading-none z-30">
        <span className="font-dev text-[38px] font-normal text-vidyut-pink tracking-tight" style={{ letterSpacing: '-0.02em' }}>वेद</span>
        <span className="text-white font-display text-[46px] font-normal leading-none mb-[2px] ml-[2px]">a</span>
      </div>
    </div>
  );
}

import React, { useState } from 'react';
import { motion, useMotionValue, useSpring, useTransform } from 'framer-motion';
import { TypeCardData, CardColor, CardStyle } from '../types';

interface TypeCardProps {
  data: TypeCardData;
  angle: number;
  index: number;
  total: number;
  isActive: boolean;
  onClick: () => void;
}

export const TypeCard: React.FC<TypeCardProps> = ({ data, angle, index, total, isActive, onClick }) => {
  const [isHovered, setIsHovered] = useState(false);

  // Determine colors
  let bgClass = 'bg-white';
  let textClass = 'text-black';
  
  if (isActive) {
      // Active State Overrides: High contrast change
      if (data.color === CardColor.White) {
          // If originally white, pop to Lime
          bgClass = 'bg-[#ccff00]';
          textClass = 'text-black';
      } else {
          // Otherwise become clean White for maximum legibility active state
          bgClass = 'bg-white';
          textClass = 'text-black';
      }
  } else {
      // Default Color Logic
      switch (data.color) {
        case CardColor.Lime:
          bgClass = 'bg-[#ccff00]'; 
          textClass = 'text-black';
          break;
        case CardColor.Black:
          bgClass = 'bg-neutral-900';
          textClass = 'text-[#ccff00]';
          break;
        case CardColor.DarkGrey:
          bgClass = 'bg-neutral-800';
          textClass = 'text-white';
          break;
        default:
          bgClass = 'bg-[#f0f0f0]';
          textClass = 'text-black';
      }
  }

  // Tilt Logic
  const x = useMotionValue(0);
  const y = useMotionValue(0);

  // Springs for smooth tilt animation
  const mouseX = useSpring(x, { stiffness: 400, damping: 30 });
  const mouseY = useSpring(y, { stiffness: 400, damping: 30 });

  // Map mouse position to rotation degrees
  const rotateX = useTransform(mouseY, [-0.5, 0.5], [20, -20]); 
  const rotateY = useTransform(mouseX, [-0.5, 0.5], [-20, 20]);
  
  // Dynamic glare opacity based on movement
  const glareOpacity = useTransform(mouseX, [-0.5, 0.5], [0, 0.4]);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const width = rect.width;
    const height = rect.height;
    
    // Calculate normalized position from center (-0.5 to 0.5)
    const xPct = (e.clientX - rect.left) / width - 0.5;
    const yPct = (e.clientY - rect.top) / height - 0.5;
    
    x.set(xPct);
    y.set(yPct);
  };

  const handleMouseLeave = () => {
    x.set(0);
    y.set(0);
  };

  const initialDelay = index * 0.05;
  
  // Floating animation params
  const floatDuration = 4 + (index % 3); // varied duration
  const floatDelay = index * 0.2; 

  return (
    <motion.div
      className={`absolute origin-bottom select-none`}
      style={{
        width: '120px',
        height: '380px',
        left: 'calc(50% - 60px)',
        bottom: '50%',
        zIndex: isActive ? 1000 : index,
        perspective: 1200, // Establish 3D space
      }}
      initial={{ rotate: 0, y: 100, opacity: 0 }}
      animate={{ 
        rotate: angle, 
        y: isActive ? -120 : 0, 
        scale: isActive ? 1.3 : 1, 
        opacity: 1,
        transition: { 
          delay: isActive ? 0 : initialDelay,
          duration: 0.4,
          type: "spring",
          stiffness: 260,
          damping: 20
        }
      }}
      whileHover={{ 
        scale: isActive ? 1.4 : 1.15, // Enhanced scale on hover
        y: isActive ? -130 : -30, // Significant lift on hover
        zIndex: 1000,
        transition: { duration: 0.2 }
      }}
      onTap={() => onClick()}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      onHoverStart={() => setIsHovered(true)}
      onHoverEnd={() => setIsHovered(false)}
    >
      {/* Inner Card Container that handles the 3D Tilt and Idle Float */}
      <motion.div 
        className={`w-full h-full p-4 flex flex-col justify-between relative overflow-hidden rounded-[2px] ${bgClass} ${textClass} transition-colors duration-500`}
        style={{
            rotateX,
            rotateY,
            transformStyle: "preserve-3d",
        }}
        animate={{
            y: isActive ? 0 : [0, -8, 0], // Gentle float when not active
            boxShadow: isHovered 
              ? "0 30px 60px -12px rgba(0, 0, 0, 0.6)" // Deep shadow on hover
              : "0 20px 25px -5px rgba(0, 0, 0, 0.1), 0 10px 10px -5px rgba(0, 0, 0, 0.04)" // Standard shadow
        }}
        transition={{
            y: {
                duration: floatDuration,
                repeat: Infinity,
                ease: "easeInOut",
                delay: floatDelay,
            },
            boxShadow: { duration: 0.2 }
        }}
      >
        {/* Top Marker */}
        <div 
            className="w-full flex justify-between items-start text-[8px] tracking-widest opacity-60"
            style={{ transform: "translateZ(30px)" }}
        >
            <span>{String(index + 1).padStart(2, '0')}</span>
            <span>{isActive ? 'ACTIVE' : '400PT'}</span>
        </div>

        {/* Middle Content - Pushed further forward for parallax */}
        <div 
            className="flex-1 flex flex-col items-center justify-center relative"
            style={{ transform: "translateZ(50px)" }} 
        >
          
          {data.style === CardStyle.Glyph && (
             <span className="text-8xl font-bold leading-none transform scale-y-150 block mix-blend-multiply">
               {data.mainText}
             </span>
          )}

          {data.style === CardStyle.TextGrid && (
             <div className="text-lg leading-tight font-bold break-words w-full text-center uppercase">
                {data.mainText?.split(' ').map((word, i) => (
                  <div key={i} className="block">{word}</div>
                ))}
             </div>
          )}

          {data.style === CardStyle.Pattern && (
             <div className="w-full h-full flex flex-wrap content-center justify-center opacity-40">
                {Array.from({ length: 12 }).map((_, i) => (
                    <div key={i} className="w-4 h-4 border border-current m-1 rounded-sm rotate-45" />
                ))}
             </div>
          )}

           {data.style === CardStyle.Logo && (
             <div className="text-4xl font-black tracking-tighter leading-none text-center">
                LOST<br/>MONO
             </div>
          )}
          
        </div>

        {/* Bottom Detail */}
        <div 
            className="w-full border-t border-current pt-2 opacity-50"
            style={{ transform: "translateZ(30px)" }}
        >
             <div className="text-[6px] uppercase tracking-[0.2em] flex justify-between">
                <span>{isActive ? 'SELECTED' : 'Typeface'}</span>
                <span>(C)2024</span>
             </div>
        </div>

        {/* Decorative Overlay */}
        <div 
          className={`absolute inset-0 border-[0.5px] border-transparent hover:border-current opacity-20 pointer-events-none transition-all duration-300 ${isActive ? 'border-current' : ''}`} 
          style={{ transform: "translateZ(10px)" }} 
        />

        {/* Dynamic Light/Glare Effect */}
        <motion.div 
            className="absolute inset-0 pointer-events-none bg-gradient-to-tr from-transparent via-white/20 to-transparent"
            style={{
                transform: "translateZ(1px)",
                mixBlendMode: 'overlay',
                opacity: glareOpacity
            }}
        />

      </motion.div>
    </motion.div>
  );
};
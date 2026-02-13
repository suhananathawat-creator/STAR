import React, { useEffect, useState, useRef } from 'react';
import { motion, useAnimation, useMotionValue, PanInfo } from 'framer-motion';
import { TypeCard } from './TypeCard';
import { typeCardData } from '../constants';

export const TypeFan: React.FC = () => {
  const controls = useAnimation();
  const rotation = useMotionValue(0);
  const velocity = useMotionValue(0);
  const isDragging = useRef(false);
  const [activeCardId, setActiveCardId] = useState<string | null>(null);
  
  // Physics constants
  const DAMPING = 0.95;
  const IDLE_SPEED = 0.05; // Degrees per frame for idle rotation

  useEffect(() => {
    // Initial "Opening" animation
    const startAnimation = async () => {
      await controls.start({
        opacity: 1,
        scale: 1,
        transition: { duration: 0.8, ease: "easeOut" }
      });
      
      // Initial spin impulse
      velocity.set(2);
    };

    startAnimation();

    let animationFrameId: number;

    const updatePhysics = () => {
      // Only apply physics if not currently being dragged by user
      if (!isDragging.current) {
        let currentVelocity = velocity.get();
        
        // Apply damping to existing momentum
        currentVelocity *= DAMPING;
        velocity.set(currentVelocity);

        // Apply rotation:
        // We add the momentum (currentVelocity) AND a constant base idle speed.
        // If the user spins it backwards (negative velocity), this creates a nice
        // deceleration effect before it slowly resumes the forward idle spin.
        rotation.set(rotation.get() + currentVelocity + IDLE_SPEED);
      }
      
      animationFrameId = requestAnimationFrame(updatePhysics);
    };
    
    // Start the physics loop
    updatePhysics();

    return () => {
      if (animationFrameId) cancelAnimationFrame(animationFrameId);
    };
  }, [controls, rotation, velocity]);

  const handlePanStart = () => {
    isDragging.current = true;
    velocity.set(0); // Stop any momentum immediately upon interaction
  };

  const handlePan = (_: unknown, info: PanInfo) => {
    // Calculate rotation based on drag
    const sensitivity = 0.5;
    const delta = info.delta.x * sensitivity;
    rotation.set(rotation.get() + delta);
  };

  const handlePanEnd = (_: unknown, info: PanInfo) => {
    isDragging.current = false;
    // Transfer the fling velocity to our physics system
    // Scale down the raw pixel/ms velocity to a reasonable rotation speed
    velocity.set(info.velocity.x * 0.005);
  };

  const handleCardClick = (id: string) => {
    // Toggle active state
    setActiveCardId(prev => prev === id ? null : id);
  };

  return (
    <div className="relative flex items-center justify-center w-[800px] h-[800px] md:w-[600px] md:h-[600px] sm:w-[350px] sm:h-[350px]">
      <motion.div
        className="relative w-full h-full flex items-center justify-center cursor-grab active:cursor-grabbing"
        initial={{ opacity: 0, scale: 0.8 }}
        animate={controls}
        style={{ rotate: rotation }}
        onPanStart={handlePanStart}
        onPan={handlePan}
        onPanEnd={handlePanEnd}
        whileTap={{ scale: 0.98 }}
      >
        {/* Central Hub (Visual Anchor) */}
        <div className="absolute w-4 h-4 bg-white/10 rounded-full z-50 pointer-events-none blur-sm" />

        {typeCardData.map((card, index) => {
            const count = typeCardData.length;
            const angleStep = 360 / count;
            const angle = index * angleStep;
            
            return (
              <TypeCard 
                key={card.id} 
                data={card} 
                angle={angle} 
                index={index}
                total={count}
                isActive={activeCardId === card.id}
                onClick={() => handleCardClick(card.id)}
              />
            );
        })}
      </motion.div>
    </div>
  );
};
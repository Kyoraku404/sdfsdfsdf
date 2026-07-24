import { useEffect, useState } from 'react';
import { motion, useSpring, useMotionValue, useTransform } from 'motion/react';

export function Cursor() {
  const [isHovering, setIsHovering] = useState(false);
  const [isClicking, setIsClicking] = useState(false);
  const [isVisible, setIsVisible] = useState(false);

  const mouseX = useMotionValue(-100);
  const mouseY = useMotionValue(-100);

  useEffect(() => {
    const updateMousePosition = (e: MouseEvent) => {
      if (!isVisible) setIsVisible(true);
      mouseX.set(e.clientX);
      mouseY.set(e.clientY);
    };

    const handleMouseOver = (e: MouseEvent) => {
      const target = e.target as HTMLElement;
      if (
        target.tagName.toLowerCase() === 'a' ||
        target.tagName.toLowerCase() === 'button' ||
        target.closest('a') ||
        target.closest('button') ||
        target.tagName.toLowerCase() === 'input' ||
        target.tagName.toLowerCase() === 'textarea' ||
        target.tagName.toLowerCase() === 'select'
      ) {
        setIsHovering(true);
      } else {
        setIsHovering(false);
      }
    };

    const handleMouseDown = () => setIsClicking(true);
    const handleMouseUp = () => setIsClicking(false);

    window.addEventListener('mousemove', updateMousePosition);
    window.addEventListener('mouseover', handleMouseOver);
    window.addEventListener('mousedown', handleMouseDown);
    window.addEventListener('mouseup', handleMouseUp);

    return () => {
      window.removeEventListener('mousemove', updateMousePosition);
      window.removeEventListener('mouseover', handleMouseOver);
      window.removeEventListener('mousedown', handleMouseDown);
      window.removeEventListener('mouseup', handleMouseUp);
    };
  }, [isVisible, mouseX, mouseY]);

  const springConfig = { damping: 25, stiffness: 400, mass: 0.5 };
  const cursorX = useSpring(useTransform(mouseX, v => v - 6), springConfig);
  const cursorY = useSpring(useTransform(mouseY, v => v - 6), springConfig);
  
  const springConfigRing = { damping: 30, stiffness: 200, mass: 1 };
  const ringX = useSpring(useTransform(mouseX, v => v - 20), springConfigRing);
  const ringY = useSpring(useTransform(mouseY, v => v - 20), springConfigRing);

  // Hide default cursor globally
  useEffect(() => {
    const style = document.createElement('style');
    style.innerHTML = `
      * { cursor: none !important; }
    `;
    document.head.appendChild(style);
    return () => {
      if (document.head.contains(style)) {
        document.head.removeChild(style);
      }
    };
  }, []);

  // Don't render if cursor is off screen (initial state)
  // isVisible is handled by state

  return (
    <>
      <motion.div
        className="fixed top-0 left-0 w-3 h-3 bg-[#C79A2B] rounded-full pointer-events-none shadow-[0_0_10px_rgba(199,154,43,0.8)]"
        style={{
          x: cursorX,
          y: cursorY,
          zIndex: 999999,
          opacity: isVisible ? (isHovering ? 0.5 : 1) : 0,
        }}
        animate={{
          scale: isClicking ? 0.8 : isHovering ? 3 : 1,
        }}
        transition={{ duration: 0.2 }}
      />
      <motion.div
        className="fixed top-0 left-0 w-10 h-10 border-2 border-[#C79A2B]/50 rounded-full pointer-events-none"
        style={{
          x: ringX,
          y: ringY,
          zIndex: 999998,
          opacity: isVisible ? (isHovering ? 0 : 1) : 0,
        }}
        animate={{
          scale: isClicking ? 0.9 : isHovering ? 1.5 : 1,
        }}
        transition={{ duration: 0.3 }}
      />
    </>
  );
}

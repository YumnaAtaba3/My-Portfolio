import React, { useEffect, useState, useRef } from "react";
import { motion, useSpring } from "framer-motion";

const CustomCursor: React.FC = () => {
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });
  const [isHovering, setIsHovering] = useState(false);
  const [isClicking, setIsClicking] = useState(false);
  
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const points = useRef<{ x: number; y: number }[]>([]);
  const ripples = useRef<{ x: number; y: number; radius: number; alpha: number }[]>([]);

  // Smooth mouse position for the core
  const springConfig = { damping: 25, stiffness: 400, mass: 0.5 };
  const cursorXSpring = useSpring(0, springConfig);
  const cursorYSpring = useSpring(0, springConfig);

  useEffect(() => {
    let animationFrameId: number;

    const updateMousePosition = (e: MouseEvent) => {
      setMousePosition({ x: e.clientX, y: e.clientY });
      cursorXSpring.set(e.clientX);
      cursorYSpring.set(e.clientY);
    };

    const handleMouseOver = (e: MouseEvent) => {
      const target = e.target as HTMLElement;
      if (
        target.tagName.toLowerCase() === "a" ||
        target.tagName.toLowerCase() === "button" ||
        target.closest("a") ||
        target.closest("button")
      ) {
        setIsHovering(true);
      } else {
        setIsHovering(false);
      }
    };

    const handleMouseDown = (e: MouseEvent) => {
      setIsClicking(true);
      ripples.current.push({ x: e.clientX, y: e.clientY, radius: 0, alpha: 1 });
    };

    const handleMouseUp = () => {
      setIsClicking(false);
    };

    window.addEventListener("mousemove", updateMousePosition);
    window.addEventListener("mouseover", handleMouseOver);
    window.addEventListener("mousedown", handleMouseDown);
    window.addEventListener("mouseup", handleMouseUp);

    // Canvas Loop for the intense plasma trail
    const canvas = canvasRef.current;
    if (canvas) {
      const ctx = canvas.getContext("2d");
      
      const render = () => {
        if (canvas.width !== window.innerWidth || canvas.height !== window.innerHeight) {
          canvas.width = window.innerWidth;
          canvas.height = window.innerHeight;
        }

        if (ctx) {
          ctx.clearRect(0, 0, canvas.width, canvas.height);

          // Generate trail points using the spring values
          points.current.push({ x: cursorXSpring.get(), y: cursorYSpring.get() });
          if (points.current.length > 30) {
            points.current.shift();
          }

          // Draw Plasma Trail
          if (points.current.length > 1) {
            for (let i = 1; i < points.current.length; i++) {
              const p1 = points.current[i - 1];
              const p2 = points.current[i];
              
              const progress = i / points.current.length; // 0 to 1
              
              ctx.beginPath();
              ctx.moveTo(p1.x, p1.y);
              ctx.lineTo(p2.x, p2.y);
              
              // Gradient: Soft Pink -> Rose -> Fuchsia
              const r = 244 - (244 - 219) * (1 - progress);
              const g = 114 - (114 - 39) * (1 - progress);
              const b = 182 - (182 - 119) * (1 - progress);
              
              ctx.lineCap = "round";
              ctx.lineJoin = "round";
              
              // 1. Outer faint wide glow
              ctx.strokeStyle = `rgba(${r}, ${g}, ${b}, ${progress * 0.12})`;
              ctx.lineWidth = 42 * Math.pow(progress, 1.5);
              ctx.stroke();

              // 2. Mid soft glow
              ctx.strokeStyle = `rgba(${r}, ${g}, ${b}, ${progress * 0.32})`;
              ctx.lineWidth = 18 * Math.pow(progress, 2);
              ctx.stroke();

              // 3. Inner bright pink-white core of the trail
              ctx.strokeStyle = `rgba(255, 240, 247, ${progress * 0.75})`;
              ctx.lineWidth = 4 * Math.pow(progress, 3);
              ctx.stroke();
            }
          }

          // Draw Click Ripples
          for (let i = 0; i < ripples.current.length; i++) {
            const ripple = ripples.current[i];
            ctx.beginPath();
            ctx.arc(ripple.x, ripple.y, ripple.radius, 0, Math.PI * 2);
            ctx.strokeStyle = `rgba(255, 255, 255, ${ripple.alpha})`;
            ctx.lineWidth = 4;
            ctx.stroke();
            
            // Outer ripple glow
            ctx.beginPath();
            ctx.arc(ripple.x, ripple.y, ripple.radius + 10, 0, Math.PI * 2);
            ctx.strokeStyle = `rgba(244, 114, 182, ${ripple.alpha * 0.5})`;
            ctx.lineWidth = 12;
            ctx.stroke();
            
            ripple.radius += 6;
            ripple.alpha -= 0.04;
          }
          
          ripples.current = ripples.current.filter((r) => r.alpha > 0);
        }

        animationFrameId = requestAnimationFrame(render);
      };
      
      render();
    }

    return () => {
      window.removeEventListener("mousemove", updateMousePosition);
      window.removeEventListener("mouseover", handleMouseOver);
      window.removeEventListener("mousedown", handleMouseDown);
      window.removeEventListener("mouseup", handleMouseUp);
      cancelAnimationFrame(animationFrameId);
    };
  }, [cursorXSpring, cursorYSpring]);

  if (typeof window !== "undefined" && window.matchMedia("(pointer: coarse)").matches) {
    return null;
  }

  return (
    <>
      <style>{`
        * {
          cursor: none !important;
        }
      `}</style>
      
      <canvas
        ref={canvasRef}
        className="fixed top-0 left-0 pointer-events-none z-[9998]"
        style={{ width: "100vw", height: "100vh", filter: "blur(2px)" }}
      />

      <motion.div
        className="fixed top-0 left-0 pointer-events-none z-[9999] flex items-center justify-center"
        style={{
          x: cursorXSpring,
          y: cursorYSpring,
          // Offset to center the 12x12 circle
          translateX: "-6px",
          translateY: "-6px",
        }}
        animate={{
          scale: isClicking ? 0.8 : isHovering ? 1.5 : 1,
        }}
        transition={{ type: "spring", stiffness: 400, damping: 25 }}
      >
        {/* Glowing Rose Brush Tip */}
        <div 
          style={{
             width: '12px',
             height: '12px',
             backgroundColor: '#fce7f3',
             borderRadius: '50%',
             boxShadow: '0 0 10px 3px #f472b6, 0 0 20px 6px rgba(236, 72, 153, 0.5)'
          }}
        />
      </motion.div>
    </>
  );
};

export default CustomCursor;

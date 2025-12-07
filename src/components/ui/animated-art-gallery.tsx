"use client";

import { ChevronLeft, ChevronRight } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { useEffect, useState } from "react";
import { cn } from "@/lib/utils";

type ArtPiece = {
  title: string;
  category: string;
  description?: string;
  src: string;
};

export const AnimatedArtGallery = ({
  artPieces,
  autoplay = false,
  className,
}: {
  artPieces: ArtPiece[];
  autoplay?: boolean;
  className?: string;
}) => {
  const [active, setActive] = useState(0);

  const handleNext = () => {
    setActive((prev) => (prev + 1) % artPieces.length);
  };

  const handlePrev = () => {
    setActive((prev) => (prev - 1 + artPieces.length) % artPieces.length);
  };

  const isActive = (index: number) => {
    return index === active;
  };

  useEffect(() => {
    if (autoplay) {
      const interval = setInterval(handleNext, 5000);
      return () => clearInterval(interval);
    }
  }, [autoplay]);

  const randomRotateY = () => {
    return Math.floor(Math.random() * 21) - 10;
  };

  return (
    <div className={cn("max-w-sm md:max-w-4xl mx-auto px-4 md:px-8 lg:px-12 py-20", className)}>
      <div className="relative grid grid-cols-1 md:grid-cols-2 gap-20">
        <div>
          <div className="relative h-80 w-full">
            <AnimatePresence>
              {artPieces.map((artPiece, index) => (
                <motion.div
                  key={artPiece.src}
                  initial={{
                    opacity: 0,
                    scale: 0.9,
                    z: -100,
                    rotate: randomRotateY(),
                  }}
                  animate={{
                    opacity: isActive(index) ? 1 : 0.7,
                    scale: isActive(index) ? 1 : 0.95,
                    z: isActive(index) ? 0 : -100,
                    rotate: isActive(index) ? 0 : randomRotateY(),
                    zIndex: isActive(index)
                      ? 999
                      : artPieces.length + 2 - index,
                    y: isActive(index) ? [0, -80, 0] : 0,
                  }}
                  exit={{
                    opacity: 0,
                    scale: 0.9,
                    z: 100,
                    rotate: randomRotateY(),
                  }}
                  transition={{
                    duration: 0.4,
                    ease: "easeInOut",
                  }}
                  className="absolute inset-0 origin-bottom"
                >
                  <img
                    src={artPiece.src}
                    alt={artPiece.title}
                    draggable={false}
                    className="h-full w-full rounded-none object-cover object-center border border-white/10 shadow-2xl"
                  />
                </motion.div>
              ))}
            </AnimatePresence>
          </div>
        </div>
        <div className="flex justify-between flex-col py-4">
          {(() => {
            const currentArt = artPieces[active];
            if (!currentArt) return null;
            
            return (
              <motion.div
                key={active}
                initial={{
                  y: 20,
                  opacity: 0,
                }}
                animate={{
                  y: 0,
                  opacity: 1,
                }}
                exit={{
                  y: -20,
                  opacity: 0,
                }}
                transition={{
                  duration: 0.2,
                  ease: "easeInOut",
                }}
              >
              <h3 className="text-3xl font-light text-white mb-4 tracking-wide" style={{ fontFamily: 'serif' }}>
                {currentArt.title}
              </h3>
              <div className="flex items-center gap-2 mb-8">
                <div className="px-4 py-1.5 border border-white/20 glass">
                  <p className="text-xs text-white/60 font-light tracking-wider uppercase">
                    {currentArt.category}
                  </p>
                </div>
              </div>
              {currentArt.description && (
                <motion.p className="text-base text-white/50 leading-relaxed font-light">
                    {currentArt.description.split(" ").map((word, index) => (
                      <motion.span
                        key={index}
                        initial={{
                          filter: "blur(10px)",
                          opacity: 0,
                          y: 5,
                        }}
                        animate={{
                          filter: "blur(0px)",
                          opacity: 1,
                          y: 0,
                        }}
                        transition={{
                          duration: 0.2,
                          ease: "easeInOut",
                          delay: 0.02 * index,
                        }}
                        className="inline-block"
                      >
                        {word}&nbsp;
                      </motion.span>
                    ))}
                  </motion.p>
                )}
              </motion.div>
            );
          })()}
          <div className="flex gap-4 pt-12 md:pt-0">
            <button
              onClick={handlePrev}
              className="h-12 w-12 border border-white/20 glass flex items-center justify-center group/button hover:border-white/40 transition-all duration-300 hover:scale-110"
            >
              <ChevronLeft className="h-5 w-5 text-white/60 group-hover/button:text-white group-hover/button:translate-x-[-2px] transition-all duration-300" />
            </button>
            <button
              onClick={handleNext}
              className="h-12 w-12 border border-white/20 glass flex items-center justify-center group/button hover:border-white/40 transition-all duration-300 hover:scale-110"
            >
              <ChevronRight className="h-5 w-5 text-white/60 group-hover/button:text-white group-hover/button:translate-x-[2px] transition-all duration-300" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};


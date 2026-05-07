import { useEffect,useRef } from "react";
import { gsap } from "gsap";
import animeData from "../data/animeData";
import HoverItem from "./HoverItem";
import FloatingImage from "./FloatingImage";

const HoverList = () => {
  const leftRef = useRef(null);
  const rightRef = useRef(null);

  useEffect(() => {
    animeData.forEach(({ leftImage, rightImage }) => {
      [leftImage, rightImage].forEach((src) => {
        const img = new Image();
        img.src = src;
      });
    });
  }, []);

  const handleEnter = (e, item) => {
    const rect = e.currentTarget.getBoundingClientRect();

    const imageWidth = 240;
    const gap = Math.min(rect.width * 0.08, 50);

    leftRef.current.src = item.leftImage;
    rightRef.current.src = item.rightImage;

    gsap.set(leftRef.current, {
      x: rect.left - imageWidth - gap,
      y: rect.top - 20,
    });

    gsap.set(rightRef.current, {
      x: rect.right + gap,
      y: rect.top - 20,
    });

    // RANDOM ROTATIONS
    const leftRotation = gsap.utils.random(-20, 20);
    const rightRotation = gsap.utils.random(-20, 20);

    gsap.to(leftRef.current, {
      opacity: 1,
      scale: 1,
      filter: "blur(0px)",
      rotation: leftRotation,
      duration: 0.4,
      ease: "power3.out",
    });

    gsap.to(rightRef.current, {
      opacity: 1,
      scale: 1,
      filter: "blur(0px)",
      rotation: rightRotation,
      duration: 0.4,
      ease: "power3.out",
    });
  };

  const handleLeave = () => {
    gsap.to([leftRef.current, rightRef.current], {
      opacity: 0,
      scale: 0.7,
      filter: "blur(6px)",
      rotation: 0,
      duration: 0.3,
      ease: "power3.out",
    });
  };

  return (
    <div className="min-h-screen bg-black flex items-center justify-center overflow-hidden relative px-4">
      {/* Floating Images */}
      <FloatingImage ref={leftRef} />
      <FloatingImage ref={rightRef} />

      {/* Titles */}
      <div className="flex flex-col items-center leading-none">
        {animeData.map((item, index) => (
          <HoverItem
            key={index}
            item={item}
            onEnter={handleEnter}
            onLeave={handleLeave}
          />
        ))}
      </div>
    </div>
  );
};

export default HoverList;
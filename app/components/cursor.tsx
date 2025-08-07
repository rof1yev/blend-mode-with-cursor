"use client";

import gsap from "gsap";
import { useEffect, useRef } from "react";
import { lerp } from "@/libs/lerp";
import { useCursor1 } from "../hooks/useCursor-1";

const Cursor = () => {
  const { isHover } = useCursor1();

  const circle = useRef<HTMLDivElement | null>(null);
  const mouse = useRef<{
    x: number;
    y: number;
  }>({
    x: 0,
    y: 0,
  });
  const delayedMouse = useRef<{
    x: number;
    y: number;
  }>({ x: 0, y: 0 });
  const size: number = isHover ? 400 : 30;

  const mouseManage = (e: MouseEvent) => {
    const { clientX, clientY } = e;
    mouse.current = {
      x: clientX,
      y: clientY,
    };
  };

  const mouseCircle = (x: number, y: number) => {
    gsap.set(circle.current, { x, y, xPercent: -50, yPercent: -50 });
  };

  const animate = () => {
    const { x, y } = delayedMouse.current;

    delayedMouse.current = {
      x: lerp(x, mouse.current.x, 0.1),
      y: lerp(y, mouse.current.y, 0.1),
    };

    mouseCircle(delayedMouse.current.x, delayedMouse.current.y);
    window.requestAnimationFrame(animate);
  };

  useEffect(() => {
    animate();
    window.addEventListener("mousemove", mouseManage);
    return () => window.removeEventListener("mousemove", mouseManage);
  }, []);

  return (
    <div
      ref={circle}
      style={{
        width: size,
        height: size,
        filter: `blur(${isHover ? 30 : 0}px)`,
        transition:
          "height 0.3s ease-out, width 0.3s ease-out, filter 0.3s ease-out",
      }}
      className="
      fixed
      top-0 left-0
      bg-[#bce4fe]
      rounded-full
      mix-blend-difference
      pointer-events-none
      "
    />
  );
};

export default Cursor;

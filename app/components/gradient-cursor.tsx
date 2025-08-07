"use client";

import gsap from "gsap";
import { useEffect, useRef } from "react";
import { lerp } from "@/libs/lerp";
import { useCursor2 } from "../hooks/useCursor-2";

const colors = ["#a1a1a1", "#a0abff", "#d2d2d2", "#809c8f", "#ffb7b7"];

const GradientCursor = () => {
  const { isHover } = useCursor2();

  const circles = useRef<HTMLDivElement[]>([]);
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
  const delay = isHover ? 0.015 : 0.02;
  const mouseManage = (e: MouseEvent) => {
    const { clientX, clientY } = e;
    mouse.current = {
      x: clientX,
      y: clientY,
    };
  };

  const mouseCircle = (x: number, y: number) => {
    circles.current.forEach((circle) => {
      gsap.set(circle, { x, y, xPercent: -50, yPercent: -50 });
    });
  };

  const animate = () => {
    const { x, y } = delayedMouse.current;

    delayedMouse.current = {
      x: lerp(x, mouse.current.x, 0.075),
      y: lerp(y, mouse.current.y, 0.075),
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
    <>
      {colors.map((color: string, i: number, array) => (
        <div
          key={i}
          ref={(ref) => {
            if (ref) circles.current[i] = ref;
          }}
          style={{
            width: size,
            height: size,
            filter: `blur(${isHover ? 30 : 2}px)`,
            transition: `height 0.3s ease-out, width 0.3s ease-out, filter 0.3s ease-out, transform ${
              (array.length - i) * delay
            }s ease-out`,
            backgroundColor: color,
          }}
          className="
          fixed
          top-0 left-0
          rounded-full
          pointer-events-none
          mix-blend-difference
          "
        />
      ))}
    </>
  );
};

export default GradientCursor;

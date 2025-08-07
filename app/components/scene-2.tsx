"use client";

import GradientCursor from "./gradient-cursor";
import { useCursor2 } from "../hooks/useCursor-2";

const Scene2 = () => {
  const { setHover } = useCursor2();

  return (
    <div
      className="
      min-h-screen
      flex
      items-center
      justify-center
      "
    >
      <h1
        className="
        text-[4.5vw]
        max-w-[90vw]
        text-center
        text-white
        cursor-pointer
        z-20
        "
        onMouseEnter={() => setHover(true)}
        onMouseLeave={() => setHover(false)}
      >
        The quick brown fox jumps over the lazy dog
      </h1>
      <GradientCursor />
    </div>
  );
};

export default Scene2;

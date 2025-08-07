"use client";

import Cursor from "@/components/cursor";
import { useCursor1 } from "../hooks/useCursor-1";

const Scene1 = () => {
  const { setHover } = useCursor1();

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
        "
        onMouseEnter={() => setHover(true)}
        onMouseLeave={() => setHover(false)}
      >
        The quick brown fox jumps over the lazy dog
      </h1>
      <Cursor />
    </div>
  );
};

export default Scene1;

"use client";

import { motion, useMotionValue, useReducedMotion, useSpring } from "motion/react";
import Image from "next/image";
import type { PointerEvent } from "react";

import { assetPath } from "@/lib/asset-path";

export function HeroParallax() {
  const reduceMotion = useReducedMotion();
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const smoothX = useSpring(x, { stiffness: 55, damping: 22, mass: 0.7 });
  const smoothY = useSpring(y, { stiffness: 55, damping: 22, mass: 0.7 });

  function handlePointerMove(event: PointerEvent<HTMLDivElement>) {
    if (reduceMotion || event.pointerType === "touch") return;
    const bounds = event.currentTarget.getBoundingClientRect();
    x.set(((event.clientX - bounds.left) / bounds.width - 0.5) * -16);
    y.set(((event.clientY - bounds.top) / bounds.height - 0.5) * -12);
  }

  function resetPosition() {
    x.set(0);
    y.set(0);
  }

  return (
    <div className="absolute inset-0 overflow-hidden" onPointerMove={handlePointerMove} onPointerLeave={resetPosition}>
      <motion.div className="absolute -inset-5" style={reduceMotion ? undefined : { x: smoothX, y: smoothY }}>
        <Image
          src={assetPath("/images/generated/temsil-salon-perde.png")}
          alt="Krem tül ve bordo fon perdelerle dekore edilmiş modern salon"
          fill
          priority
          sizes="100vw"
          className="object-cover object-[62%_center] md:object-center"
        />
      </motion.div>
    </div>
  );
}

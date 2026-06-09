"use client"

import { motion } from "motion/react";

function loading() {
  return (
    <div className="h-screen w-screen ">
      <motion.ul
        animate={{ rotate: 360, repeatCount: Infinity }}
        className="size-45 border-gray-400 border-2 bg-red-300"
      />
    </div>
  );
}

export default loading;

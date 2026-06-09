"use server";

import * as motion from "motion/react-client";
async function page() {
  await new Promise((resolve) => setTimeout(resolve, 3000));
  return (
    <div className="h-screen w-screen flex items-center justify-center">
      <motion.div
        whileHover={{ scale: 0.9, borderRadius: 10 }}
        animate={{ rotate: 360, repeatCount: Infinity }}
        className="size-34 bg-black"
      />
    </div>
  );
}

export default page;

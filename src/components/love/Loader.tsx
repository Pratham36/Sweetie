import { motion } from "motion/react";

export function Loader({ onDone }: { onDone: () => void }) {
  return (
    <motion.div
      initial={{ opacity: 1 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 1.2 }}
      onAnimationComplete={(d) => d === "exit" && onDone()}
      className="fixed inset-0 z-[100] flex items-center justify-center bg-night"
    >
      <div className="text-center">
        <motion.div
          initial={{ scale: 0 }}
          animate={{ scale: [0, 1.2, 1] }}
          transition={{ duration: 1.5, ease: "easeOut" }}
          className="mx-auto mb-6 text-7xl"
        >
          <span className="text-romance animate-heartbeat inline-block">❤</span>
        </motion.div>
        <motion.p
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6, duration: 1 }}
          className="font-script text-2xl text-rose"
        >
          Loading our story...
        </motion.p>
      </div>
    </motion.div>
  );
}

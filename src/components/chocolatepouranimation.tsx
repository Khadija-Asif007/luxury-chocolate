"use client";
import { motion } from "framer-motion";

export default function ChocolatePourAnimation() {
  return (
    <motion.div
      className="absolute bottom-0 left-1/2 -translate-x-1/2 opacity-50"
      animate={{ y: [0, -20, 0], opacity: [0.3, 0.6, 0.3] }}
      transition={{ repeat: Infinity, duration: 6 }}
    >
      <div className="w-48 h-48 bg-linear-to-t from-brown to-transparent blur-3xl rounded-full"></div>
    </motion.div>
  );
}

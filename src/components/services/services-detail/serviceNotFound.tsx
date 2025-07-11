"use client";

import { motion } from "framer-motion";
import { AlertCircle } from "lucide-react";

export function ServiceNotFound() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-[#040711] text-white">
      <motion.div
        initial={{ opacity: 0, y: 50 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        className="text-center"
      >
        <motion.div
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="mx-auto mb-6 flex h-24 w-24 items-center justify-center rounded-full bg-red-500/20"
        >
          <AlertCircle className="h-12 w-12 text-red-400" />
        </motion.div>

        <h1 className="mb-4 text-4xl font-bold">Service Not Found</h1>
        <p className="text-gray-400">
          The requested service could not be found.
        </p>
      </motion.div>
    </div>
  );
}

import { motion } from "framer-motion";
import { AlertCircle, RotateCcw } from "lucide-react";

export default function ErrorComponent({ message, onRetry }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      className="w-full max-w-lg mx-auto p-8 border border-red-100/60 rounded-3xl bg-white shadow-lg text-center"
    >
      <div className="inline-flex p-4 bg-red-50 rounded-full text-red-500 mb-5">
        <AlertCircle size={32} />
      </div>
      <h3 className="text-xl font-bold text-slate-800 mb-2 font-sans">
        Unable to Load Projects
      </h3>
      <p className="text-slate-500 mb-6 text-sm leading-relaxed max-w-sm mx-auto">
        {message || "We encountered an issue connecting to the projects API. Please check your network and try again."}
      </p>
      {onRetry && (
        <motion.button
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
          onClick={onRetry}
          className="inline-flex items-center gap-2 px-6 py-3 bg-slate-900 text-white rounded-2xl text-sm font-semibold hover:bg-slate-800 transition-colors shadow-sm focus:outline-none focus:ring-2 focus:ring-primary/50"
        >
          <RotateCcw size={16} />
          Retry Connection
        </motion.button>
      )}
    </motion.div>
  );
}

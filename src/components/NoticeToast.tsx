import { AnimatePresence, motion } from 'framer-motion';
import { Info, X } from 'lucide-react';

interface NoticeToastProps {
  message: string;
  onClose: () => void;
}

export default function NoticeToast({ message, onClose }: NoticeToastProps) {
  return (
    <AnimatePresence>
      {message && (
        <motion.div
          role="status"
          aria-live="polite"
          initial={{ opacity: 0, y: 18, scale: 0.97 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: 12, scale: 0.97 }}
          transition={{ duration: 0.22 }}
          className="fixed bottom-5 right-5 z-[120] flex max-w-sm items-start gap-3 rounded-2xl border border-studio-line bg-studio-surface p-4 text-ink-950 shadow-studio-card"
        >
          <span className="mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-electric-50 text-electric-600">
            <Info className="h-3.5 w-3.5" />
          </span>
          <p className="text-xs leading-relaxed text-ink-800">{message}</p>
          <button
            type="button"
            onClick={onClose}
            aria-label="Dismiss notification"
            className="shrink-0 rounded-full p-1 text-ink-400 hover:bg-studio-muted hover:text-ink-950"
          >
            <X className="h-3.5 w-3.5" />
          </button>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

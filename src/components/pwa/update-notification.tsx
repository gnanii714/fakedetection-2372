import { motion, AnimatePresence } from 'framer-motion';
import { RefreshCw } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { usePWA } from '@/hooks/use-pwa';

export function UpdateNotification() {
  const { needsUpdate, update } = usePWA();

  return (
    <AnimatePresence>
      {needsUpdate && (
        <motion.div
          initial={{ y: -100, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={{ y: -100, opacity: 0 }}
          className="fixed top-4 left-1/2 -translate-x-1/2 z-50"
        >
          <div className="bg-gradient-to-r from-blue-600 to-purple-600 text-white px-6 py-3 rounded-full shadow-lg flex items-center gap-3">
            <RefreshCw className="w-4 h-4" />
            <span className="text-sm font-medium">New version available!</span>
            <Button
              onClick={update}
              size="sm"
              variant="secondary"
              className="ml-2"
            >
              Update
            </Button>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

import { motion } from 'framer-motion';
import { Smartphone, Monitor, Wifi, WifiOff } from 'lucide-react';
import { usePWA } from '@/hooks/use-pwa';
import { Badge } from '@/components/ui/badge';

export function PWAStatus() {
  const { isStandalone, isOnline, isInstalled } = usePWA();

  if (!isStandalone && !isInstalled) {
    return null;
  }

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.9 }}
      animate={{ opacity: 1, scale: 1 }}
      className="fixed bottom-20 right-4 z-40"
    >
      <div className="bg-background/95 backdrop-blur-sm border rounded-lg p-3 shadow-lg">
        <div className="flex items-center gap-2 text-sm">
          {isStandalone ? (
            <>
              <Smartphone className="w-4 h-4 text-blue-500" />
              <span className="text-muted-foreground">App Mode</span>
            </>
          ) : (
            <>
              <Monitor className="w-4 h-4 text-purple-500" />
              <span className="text-muted-foreground">Browser</span>
            </>
          )}
          
          <div className="w-px h-4 bg-border mx-1" />
          
          {isOnline ? (
            <Badge variant="outline" className="gap-1">
              <Wifi className="w-3 h-3 text-green-500" />
              Online
            </Badge>
          ) : (
            <Badge variant="outline" className="gap-1">
              <WifiOff className="w-3 h-3 text-orange-500" />
              Offline
            </Badge>
          )}
        </div>
      </div>
    </motion.div>
  );
}

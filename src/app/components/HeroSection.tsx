import { format } from 'date-fns';
import { motion, AnimatePresence } from 'motion/react';

interface HeroSectionProps {
  currentMonth: Date;
  theme: 'light' | 'dark';
}

// Dynamic month images mapping
const MONTH_IMAGES = {
  0: 'https://images.unsplash.com/photo-1642929775672-c24d399deda1?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&w=1920&q=80', // January - Winter
  1: 'https://images.unsplash.com/photo-1644698245439-2a79b3974c72?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&w=1920&q=80', // February - Valentine
  2: 'https://images.unsplash.com/photo-1585061850116-ead33043604f?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&w=1920&q=80', // March - Spring
  3: 'https://images.unsplash.com/photo-1686871871295-c15d3ee7ea56?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&w=1920&q=80', // April - Rain/Mountains
  4: 'https://images.unsplash.com/photo-1673186636468-3c6a87e6213d?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&w=1920&q=80', // May - Summer Beach
  5: 'https://images.unsplash.com/photo-1720357097501-e373255c5672?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&w=1920&q=80', // June - Ocean
  6: 'https://images.unsplash.com/photo-1746697975378-b4d2fddd9be5?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&w=1920&q=80', // July - Blue Sky
  7: 'https://images.unsplash.com/photo-1563379107537-d875c725fcfa?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&w=1920&q=80', // August - Monsoon
  8: 'https://images.unsplash.com/photo-1600524553385-9fc172ea0ab8?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&w=1920&q=80', // September - Autumn
  9: 'https://images.unsplash.com/photo-1698605850552-6c2a1c277df4?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&w=1920&q=80', // October - Fall
  10: 'https://images.unsplash.com/photo-1604346782646-13dac014c258?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&w=1920&q=80', // November - Sunset
  11: 'https://images.unsplash.com/photo-1610563044683-70b43bc93e44?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&w=1920&q=80', // December - Christmas
};

export function HeroSection({ currentMonth, theme }: HeroSectionProps) {
  const monthIndex = currentMonth.getMonth();
  const currentImage = MONTH_IMAGES[monthIndex as keyof typeof MONTH_IMAGES];

  return (
    <div className="relative w-full h-[320px] md:h-[380px] lg:h-[420px] overflow-hidden rounded-t-2xl">
      {/* Background Image with Animation */}
      <AnimatePresence mode="wait">
        <motion.div
          key={monthIndex}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.5 }}
          className="absolute inset-0"
        >
          <img
            src={currentImage}
            alt={`${format(currentMonth, 'MMMM')} calendar`}
            className="absolute inset-0 w-full h-full object-cover"
          />
        </motion.div>
      </AnimatePresence>
      
      {/* Gradient overlay for better text visibility */}
      <div className="absolute inset-0 bg-gradient-to-br from-black/40 via-black/20 to-transparent" />
      
      {/* Inspirational Text Overlay */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.3, duration: 0.6 }}
        className="absolute top-[35%] md:top-[40%] left-1/2 transform -translate-x-1/2 -translate-y-1/2 text-center px-4 w-full max-w-3xl"
      >
        <h1 className="text-2xl md:text-3xl lg:text-4xl xl:text-5xl font-bold text-white tracking-tight leading-tight"
            style={{ textShadow: '0 4px 12px rgba(0,0,0,0.6), 0 2px 4px rgba(0,0,0,0.4)' }}>
          From now on, You will not forget anything
        </h1>
      </motion.div>
      
      {/* Angular blue design overlay - matching reference */}
      <motion.div
        initial={{ x: 100, opacity: 0 }}
        animate={{ x: 0, opacity: 1 }}
        transition={{ duration: 0.6, ease: 'easeOut' }}
        className="absolute bottom-0 right-0 w-[70%] h-[45%]"
        style={{
          background: 'linear-gradient(135deg, #0EA5E9 0%, #3B82F6 100%)',
          clipPath: 'polygon(20% 0%, 100% 0%, 100% 100%, 0% 100%)',
        }}
      >
        {/* Month and Year */}
        <div className="absolute bottom-6 right-6 md:bottom-10 md:right-10 text-right">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4, duration: 0.5 }}
            className="text-white"
          >
            <div className="text-5xl md:text-6xl lg:text-7xl xl:text-8xl font-bold tracking-tight">
              {format(currentMonth, 'yyyy')}
            </div>
            <div className="text-2xl md:text-3xl lg:text-4xl font-semibold tracking-wider mt-1">
              {format(currentMonth, 'MMMM').toUpperCase()}
            </div>
          </motion.div>
        </div>
      </motion.div>
    </div>
  );
}
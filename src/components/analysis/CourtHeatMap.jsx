import { motion } from 'framer-motion';

const CourtHeatMap = ({ data }) => {
  const zones = [
    { key: 'forehandSide', label: 'Forehand', position: 'top-0 left-0', color: 'from-primary' },
    { key: 'backhandSide', label: 'Backhand', position: 'top-0 right-0', color: 'from-accent' },
    { key: 'net', label: 'Net', position: 'bottom-0 left-0', color: 'from-warning' },
    { key: 'baseline', label: 'Baseline', position: 'bottom-0 right-0', color: 'from-success' },
  ];

  const getOpacity = (value) => {
    return Math.min(value / 50, 1);
  };

  return (
    <div>
      <p className="text-text-secondary text-sm mb-3">Court Coverage Heat Map</p>
      <div className="relative aspect-[4/3] bg-bg-dark rounded-xl p-4">
        {/* Court outline */}
        <div className="absolute inset-4 border-2 border-text-secondary/20 rounded">
          {/* Net line */}
          <div className="absolute top-1/2 left-0 right-0 h-px bg-text-secondary/30" />
          {/* Service boxes */}
          <div className="absolute top-0 left-1/2 bottom-1/2 w-px bg-text-secondary/20" />
          <div className="absolute top-1/2 left-1/2 bottom-0 w-px bg-text-secondary/20" />
        </div>

        {/* Heat zones */}
        <div className="absolute inset-4 grid grid-cols-2 grid-rows-2 gap-1">
          {zones.map((zone, index) => (
            <motion.div
              key={zone.key}
              initial={{ opacity: 0 }}
              animate={{ opacity: getOpacity(data[zone.key]) }}
              transition={{ duration: 1, delay: index * 0.1 }}
              className={`relative bg-gradient-to-br ${zone.color} to-transparent rounded flex items-center justify-center`}
            >
              <div className="text-center">
                <p className="text-white font-bold text-xs mb-1">{zone.label}</p>
                <p className="text-white text-2xl font-bold">{data[zone.key]}%</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default CourtHeatMap;

import { motion } from 'framer-motion';

const ShotDistribution = ({ data }) => {
  const shots = [
    { name: 'Forehand', count: data.forehand.count, color: '#10B981' },
    { name: 'Backhand', count: data.backhand.count, color: '#3B82F6' },
    { name: 'Serve', count: data.serve.count, color: '#F59E0B' },
    { name: 'Volley', count: data.volley.count, color: '#22C55E' },
  ];

  const total = shots.reduce((sum, shot) => sum + shot.count, 0);

  return (
    <div>
      <h3 className="text-text-primary font-semibold mb-4">Shot Breakdown</h3>
      
      {/* Bar Chart */}
      <div className="space-y-3 mb-6">
        {shots.map((shot, index) => {
          const percentage = ((shot.count / total) * 100).toFixed(1);
          return (
            <div key={shot.name}>
              <div className="flex justify-between text-sm mb-1">
                <span className="text-text-secondary">{shot.name}</span>
                <span className="text-text-primary font-semibold">
                  {shot.count} ({percentage}%)
                </span>
              </div>
              <div className="w-full bg-bg-dark rounded-full h-3 overflow-hidden">
                <motion.div
                  initial={{ width: 0 }}
                  animate={{ width: `${percentage}%` }}
                  transition={{ duration: 1, delay: index * 0.1 }}
                  className="h-3 rounded-full"
                  style={{ backgroundColor: shot.color }}
                />
              </div>
            </div>
          );
        })}
      </div>

      {/* Legend */}
      <div className="grid grid-cols-2 gap-2">
        {shots.map((shot) => (
          <div key={shot.name} className="flex items-center gap-2">
            <div
              className="w-3 h-3 rounded-full"
              style={{ backgroundColor: shot.color }}
            />
            <span className="text-text-secondary text-xs">{shot.name}</span>
          </div>
        ))}
      </div>
    </div>
  );
};

export default ShotDistribution;

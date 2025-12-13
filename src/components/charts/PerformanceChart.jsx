import { motion } from 'framer-motion';

const PerformanceChart = ({ data }) => {
  const maxScore = Math.max(...data.map(d => d.score));
  const minScore = Math.min(...data.map(d => d.score));
  const range = maxScore - minScore || 10;

  return (
    <div>
      <h3 className="text-text-primary font-semibold mb-4">Last 5 Sessions</h3>
      
      <div className="relative h-48 mb-4">
        {/* Y-axis labels */}
        <div className="absolute left-0 top-0 bottom-0 flex flex-col justify-between text-xs text-text-secondary">
          <span>{maxScore + 5}</span>
          <span>{Math.round((maxScore + minScore) / 2)}</span>
          <span>{Math.max(minScore - 5, 0)}</span>
        </div>

        {/* Chart area */}
        <div className="ml-8 h-full flex items-end justify-between gap-2">
          {data.map((point, index) => {
            const height = ((point.score - minScore + 5) / (range + 10)) * 100;
            return (
              <div key={point.date} className="flex-1 flex flex-col items-center">
                {/* Bar */}
                <div className="w-full flex flex-col items-center mb-2">
                  <motion.div
                    initial={{ height: 0 }}
                    animate={{ height: `${height}%` }}
                    transition={{ duration: 0.8, delay: index * 0.1 }}
                    className="w-full bg-gradient-to-t from-primary to-accent rounded-t-lg relative"
                  >
                    <motion.div
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: 0.8 + index * 0.1 }}
                      className="absolute -top-6 left-1/2 -translate-x-1/2 text-text-primary font-bold text-sm whitespace-nowrap"
                    >
                      {point.score}
                    </motion.div>
                  </motion.div>
                </div>
                
                {/* Date label */}
                <span className="text-text-secondary text-xs mt-1">{point.date}</span>
              </div>
            );
          })}
        </div>
      </div>

      {/* Trend indicator */}
      <div className="bg-bg-dark p-3 rounded-xl flex items-center justify-between">
        <span className="text-text-secondary text-sm">Performance Trend</span>
        <div className="flex items-center gap-2">
          {data[data.length - 1].score > data[0].score ? (
            <>
              <span className="text-success font-semibold">
                +{data[data.length - 1].score - data[0].score} points
              </span>
              <span className="text-success text-xl">↗</span>
            </>
          ) : (
            <>
              <span className="text-warning font-semibold">
                {data[data.length - 1].score - data[0].score} points
              </span>
              <span className="text-warning text-xl">→</span>
            </>
          )}
        </div>
      </div>
    </div>
  );
};

export default PerformanceChart;

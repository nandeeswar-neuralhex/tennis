import { motion } from 'framer-motion';
import Card from '../common/Card';

const StrokeCard = ({ title, icon, data, color = 'primary' }) => {
  const colorClasses = {
    primary: 'text-primary',
    accent: 'text-accent',
    success: 'text-success',
  };

  const bgColorClasses = {
    primary: 'bg-primary',
    accent: 'bg-accent',
    success: 'bg-success',
  };

  return (
    <Card>
      <div className="flex items-center gap-3 mb-4">
        <div className="text-3xl">{icon}</div>
        <h3 className="text-text-primary text-lg font-bold">{title}</h3>
      </div>

      <div className="grid grid-cols-2 gap-3 mb-4">
        <div className="bg-bg-dark p-3 rounded-xl">
          <p className="text-text-secondary text-xs mb-1">Count</p>
          <p className="text-text-primary text-2xl font-bold">{data.count}</p>
        </div>
        <div className="bg-bg-dark p-3 rounded-xl">
          <p className="text-text-secondary text-xs mb-1">Accuracy</p>
          <p className={`${colorClasses[color]} text-2xl font-bold`}>{data.accuracy}%</p>
        </div>
      </div>

      <div className="grid grid-cols-2 gap-3 mb-4">
        <div>
          <p className="text-text-secondary text-sm mb-1">Average Speed</p>
          <p className="text-text-primary text-xl font-bold">{data.avgSpeed} mph</p>
        </div>
        <div>
          <p className="text-text-secondary text-sm mb-1">Top Speed</p>
          <p className={`${colorClasses[color]} text-xl font-bold`}>{data.topSpeed} mph</p>
        </div>
      </div>

      <div className="bg-bg-dark p-4 rounded-xl space-y-3">
        <div>
          <div className="flex justify-between text-sm mb-1">
            <span className="text-text-secondary">Spin Rate</span>
            <span className="text-text-primary font-semibold">{data.spinRate} RPM</span>
          </div>
          <div className="w-full bg-card-bg rounded-full h-2">
            <motion.div
              initial={{ width: 0 }}
              animate={{ width: `${Math.min((data.spinRate / 3000) * 100, 100)}%` }}
              transition={{ duration: 1, delay: 0.3 }}
              className={`${bgColorClasses[color]} h-2 rounded-full`}
            />
          </div>
        </div>

        <div className="grid grid-cols-2 gap-3 pt-2">
          <div>
            <p className="text-text-secondary text-xs mb-1">Winners</p>
            <p className="text-success text-lg font-bold">{data.winnerPercent}%</p>
          </div>
          <div>
            <p className="text-text-secondary text-xs mb-1">Errors</p>
            <p className="text-error text-lg font-bold">{data.errorPercent}%</p>
          </div>
        </div>
      </div>
    </Card>
  );
};

export default StrokeCard;

import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { Loader2 } from 'lucide-react';

const AnalysisLoadingScreen = () => {
  const navigate = useNavigate();
  const [currentStep, setCurrentStep] = useState(0);

  const steps = [
    { id: 1, text: 'Processing video...', icon: '🎬' },
    { id: 2, text: 'Detecting player movements...', icon: '🏃' },
    { id: 3, text: 'Analyzing stroke techniques...', icon: '🎾' },
    { id: 4, text: 'Calculating performance metrics...', icon: '📊' },
    { id: 5, text: 'Generating insights...', icon: '💡' },
  ];

  useEffect(() => {
    const stepDuration = 2500;
    
    const interval = setInterval(() => {
      setCurrentStep((prev) => {
        if (prev < steps.length - 1) {
          return prev + 1;
        } else {
          clearInterval(interval);
          setTimeout(() => {
            navigate('/analysis/1');
          }, 1000);
          return prev;
        }
      });
    }, stepDuration);

    return () => clearInterval(interval);
  }, [navigate, steps.length]);

  const progress = ((currentStep + 1) / steps.length) * 100;

  return (
    <div className="mobile-container min-h-screen bg-gradient-to-br from-bg-dark via-card-bg to-bg-dark flex flex-col items-center justify-center p-6">
      {/* Tennis Ball Animation */}
      <motion.div
        animate={{
          y: [0, -40, 0],
          rotate: [0, 360],
        }}
        transition={{
          duration: 2,
          repeat: Infinity,
          ease: 'easeInOut',
        }}
        className="text-8xl mb-12"
      >
        🎾
      </motion.div>

      {/* Progress Ring */}
      <div className="relative w-48 h-48 mb-8">
        <svg className="w-full h-full transform -rotate-90">
          <circle
            cx="96"
            cy="96"
            r="88"
            stroke="#1E293B"
            strokeWidth="8"
            fill="none"
          />
          <motion.circle
            cx="96"
            cy="96"
            r="88"
            stroke="url(#gradient)"
            strokeWidth="8"
            fill="none"
            strokeLinecap="round"
            initial={{ pathLength: 0 }}
            animate={{ pathLength: progress / 100 }}
            transition={{ duration: 0.5 }}
            style={{
              pathLength: progress / 100,
            }}
            strokeDasharray="552.92"
          />
          <defs>
            <linearGradient id="gradient" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#10B981" />
              <stop offset="100%" stopColor="#3B82F6" />
            </linearGradient>
          </defs>
        </svg>
        
        <div className="absolute inset-0 flex items-center justify-center">
          <div className="text-center">
            <motion.div
              key={currentStep}
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              className="text-5xl mb-2"
            >
              {steps[currentStep].icon}
            </motion.div>
            <div className="text-3xl font-bold text-primary">
              {Math.round(progress)}%
            </div>
          </div>
        </div>
      </div>

      {/* Current Step Text */}
      <AnimatePresence mode="wait">
        <motion.div
          key={currentStep}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -20 }}
          className="text-center mb-8"
        >
          <h2 className="text-text-primary text-xl font-semibold mb-2">
            {steps[currentStep].text}
          </h2>
          <div className="flex items-center justify-center gap-2 text-text-secondary">
            <Loader2 className="animate-spin" size={16} />
            <span className="text-sm">This may take a moment</span>
          </div>
        </motion.div>
      </AnimatePresence>

      {/* Steps List */}
      <div className="w-full max-w-sm space-y-3">
        {steps.map((step, index) => (
          <motion.div
            key={step.id}
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: index * 0.1 }}
            className={`flex items-center gap-3 p-3 rounded-xl transition-all ${
              index < currentStep
                ? 'bg-primary/20 text-primary'
                : index === currentStep
                ? 'bg-card-bg text-text-primary'
                : 'bg-transparent text-text-secondary'
            }`}
          >
            <div className="flex-shrink-0">
              {index < currentStep ? (
                <div className="w-6 h-6 bg-primary rounded-full flex items-center justify-center">
                  <span className="text-white text-xs">✓</span>
                </div>
              ) : index === currentStep ? (
                <Loader2 className="animate-spin text-primary" size={24} />
              ) : (
                <div className="w-6 h-6 border-2 border-text-secondary/30 rounded-full" />
              )}
            </div>
            <span className="text-sm font-medium">{step.text}</span>
          </motion.div>
        ))}
      </div>
    </div>
  );
};

export default AnalysisLoadingScreen;

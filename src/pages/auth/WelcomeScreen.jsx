import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { TrendingUp, Zap, Target } from 'lucide-react';
import Button from '../../components/common/Button';

const WelcomeScreen = () => {
  const navigate = useNavigate();

  const features = [
    { icon: TrendingUp, text: 'Track Performance' },
    { icon: Zap, text: 'AI-Powered Analysis' },
    { icon: Target, text: 'Improve Your Game' },
  ];

  return (
    <div className="mobile-container min-h-screen bg-gradient-to-br from-bg-dark via-card-bg to-bg-dark flex flex-col">
      {/* Hero Section */}
      <div className="flex-1 flex flex-col items-center justify-center px-6 py-12">
        <motion.div
          initial={{ scale: 0, rotate: -180 }}
          animate={{ scale: 1, rotate: 0 }}
          transition={{ type: 'spring', stiffness: 150, damping: 15 }}
          className="mb-8"
        >
          <div className="w-40 h-40 bg-gradient-to-br from-primary to-accent rounded-full flex items-center justify-center shadow-2xl">
            <span className="text-8xl">🎾</span>
          </div>
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="text-5xl font-bold text-text-primary mb-4 text-center"
        >
          Welcome to
          <br />
          <span className="text-primary">TennisPro</span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="text-text-secondary text-lg text-center mb-12 max-w-sm"
        >
          Analyze your tennis videos with AI-powered insights and take your game to the next level
        </motion.p>

        {/* Features */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
          className="flex gap-6 mb-12"
        >
          {features.map((feature, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5 + index * 0.1 }}
              className="flex flex-col items-center gap-2"
            >
              <div className="w-12 h-12 bg-primary/20 rounded-full flex items-center justify-center">
                <feature.icon className="text-primary" size={24} />
              </div>
              <span className="text-text-secondary text-xs text-center max-w-[80px]">
                {feature.text}
              </span>
            </motion.div>
          ))}
        </motion.div>
      </div>

      {/* CTA Buttons */}
      <motion.div
        initial={{ opacity: 0, y: 50 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.6 }}
        className="px-6 pb-12 space-y-4"
      >
        <Button
          fullWidth
          size="lg"
          onClick={() => navigate('/login')}
        >
          Get Started
        </Button>
        <Button
          fullWidth
          variant="ghost"
          onClick={() => navigate('/signup')}
        >
          Create Account
        </Button>
      </motion.div>
    </div>
  );
};

export default WelcomeScreen;

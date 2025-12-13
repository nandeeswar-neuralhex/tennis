import { motion } from 'framer-motion';
import { Upload, TrendingUp, Clock, Award } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import Card from '../../components/common/Card';
import Button from '../../components/common/Button';
import BottomNav from '../../components/layout/BottomNav';
import { mockHistory } from '../../data/mockHistory';

const Dashboard = () => {
  const navigate = useNavigate();
  const { user } = useAuth();

  const stats = [
    { label: 'Videos Analyzed', value: user?.totalVideos || 47, icon: TrendingUp, color: 'text-primary' },
    { label: 'Hours of Footage', value: `${user?.totalHours || 23.5}h`, icon: Clock, color: 'text-accent' },
    { label: 'Avg Performance', value: '78/100', icon: Award, color: 'text-success' },
  ];

  const recentAnalyses = mockHistory.slice(0, 3);

  const formatDate = (dateString) => {
    const date = new Date(dateString);
    const now = new Date();
    const diffTime = Math.abs(now - date);
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
    
    if (diffDays === 0) return 'Today';
    if (diffDays === 1) return 'Yesterday';
    if (diffDays < 7) return `${diffDays} days ago`;
    return date.toLocaleDateString('en-US', { month: 'short', day: 'numeric' });
  };

  return (
    <div className="mobile-container min-h-screen bg-bg-dark pb-24">
      {/* Header */}
      <div className="bg-gradient-to-br from-primary to-accent p-6 safe-area-top rounded-b-3xl">
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
        >
          <p className="text-white/80 text-sm mb-1">Welcome back,</p>
          <h1 className="text-white text-3xl font-bold">{user?.name || 'Player'}</h1>
        </motion.div>
      </div>

      <div className="px-4 -mt-8">
        {/* Stats Cards */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="grid grid-cols-3 gap-3 mb-6"
        >
          {stats.map((stat, index) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 + index * 0.1 }}
            >
              <Card className="text-center">
                <stat.icon className={`${stat.color} mx-auto mb-2`} size={24} />
                <p className="text-2xl font-bold text-text-primary mb-1">{stat.value}</p>
                <p className="text-text-secondary text-xs">{stat.label}</p>
              </Card>
            </motion.div>
          ))}
        </motion.div>

        {/* Upload CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
          className="mb-6"
        >
          <Card className="bg-gradient-to-r from-primary to-accent p-6">
            <div className="flex items-center justify-between">
              <div>
                <h3 className="text-white text-xl font-bold mb-1">Upload New Video</h3>
                <p className="text-white/80 text-sm">Get instant AI analysis</p>
              </div>
              <Button
                variant="secondary"
                onClick={() => navigate('/upload')}
                icon={<Upload size={20} />}
                className="bg-white text-primary hover:bg-white/90"
              >
                Upload
              </Button>
            </div>
          </Card>
        </motion.div>

        {/* Recent Analyses */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
        >
          <div className="flex justify-between items-center mb-4">
            <h2 className="text-text-primary text-xl font-bold">Recent Analyses</h2>
            <button
              onClick={() => navigate('/history')}
              className="text-primary text-sm font-semibold"
            >
              View All
            </button>
          </div>

          <div className="space-y-3">
            {recentAnalyses.map((analysis, index) => (
              <motion.div
                key={analysis.id}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.6 + index * 0.1 }}
              >
                <Card
                  hover
                  onClick={() => navigate(`/analysis/${analysis.id}`)}
                  className="flex items-center gap-4"
                >
                  {/* Thumbnail */}
                  <div className="w-20 h-20 bg-gradient-to-br from-primary/20 to-accent/20 rounded-xl flex items-center justify-center flex-shrink-0">
                    <span className="text-3xl">🎾</span>
                  </div>

                  {/* Info */}
                  <div className="flex-1 min-w-0">
                    <h3 className="text-text-primary font-semibold mb-1 truncate">
                      {analysis.videoName}
                    </h3>
                    <div className="flex items-center gap-3 text-text-secondary text-sm">
                      <span>{formatDate(analysis.dateAnalyzed)}</span>
                      <span>•</span>
                      <span>{analysis.duration}</span>
                    </div>
                  </div>

                  {/* Score */}
                  <div className="flex flex-col items-center">
                    <div className={`text-2xl font-bold ${
                      analysis.overallScore >= 80 ? 'text-success' :
                      analysis.overallScore >= 70 ? 'text-primary' :
                      'text-warning'
                    }`}>
                      {analysis.overallScore}
                    </div>
                    <div className="text-text-secondary text-xs">Score</div>
                  </div>
                </Card>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>

      <BottomNav />
    </div>
  );
};

export default Dashboard;

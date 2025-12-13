import { useState } from 'react';
import { motion } from 'framer-motion';
import { Search, Filter } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import Card from '../../components/common/Card';
import Button from '../../components/common/Button';
import BottomNav from '../../components/layout/BottomNav';
import { mockHistory } from '../../data/mockHistory';

const HistoryScreen = () => {
  const navigate = useNavigate();
  const [searchTerm, setSearchTerm] = useState('');
  const [filter, setFilter] = useState('all');

  const filters = [
    { id: 'all', label: 'All Time' },
    { id: '7days', label: 'Last 7 Days' },
    { id: '30days', label: 'Last 30 Days' },
  ];

  const formatDate = (dateString) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', { 
      month: 'short', 
      day: 'numeric',
      year: 'numeric'
    });
  };

  const filteredHistory = mockHistory.filter(item => 
    item.videoName.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="mobile-container min-h-screen bg-bg-dark pb-24">
      {/* Header */}
      <div className="p-6 safe-area-top">
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
        >
          <h1 className="text-text-primary text-3xl font-bold mb-6">Analysis History</h1>

          {/* Search Bar */}
          <div className="relative mb-4">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-text-secondary" size={20} />
            <input
              type="text"
              placeholder="Search videos..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-12 pr-4 py-3 bg-card-bg text-text-primary rounded-xl border-2 border-transparent focus:border-primary focus:outline-none transition-all"
            />
          </div>

          {/* Filters */}
          <div className="flex gap-2 overflow-x-auto pb-2">
            {filters.map((f) => (
              <Button
                key={f.id}
                variant={filter === f.id ? 'primary' : 'ghost'}
                size="sm"
                onClick={() => setFilter(f.id)}
              >
                {f.label}
              </Button>
            ))}
          </div>
        </motion.div>
      </div>

      {/* History List */}
      <div className="px-4 space-y-3">
        {filteredHistory.map((item, index) => (
          <motion.div
            key={item.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.05 }}
          >
            <Card
              hover
              onClick={() => navigate(`/analysis/${item.id}`)}
              className="flex gap-4"
            >
              {/* Thumbnail */}
              <div className="w-24 h-24 bg-gradient-to-br from-primary/20 to-accent/20 rounded-xl flex items-center justify-center flex-shrink-0">
                <span className="text-4xl">🎾</span>
              </div>

              {/* Info */}
              <div className="flex-1 min-w-0">
                <h3 className="text-text-primary font-semibold mb-1 truncate">
                  {item.videoName}
                </h3>
                <p className="text-text-secondary text-sm mb-2">
                  {formatDate(item.dateAnalyzed)}
                </p>
                
                {/* Quick Stats */}
                <div className="flex gap-3 text-xs">
                  <span className="text-text-secondary">
                    {item.duration}
                  </span>
                  <span className="text-text-secondary">•</span>
                  <span className="text-text-secondary">
                    {item.quickStats.totalShots} shots
                  </span>
                  <span className="text-text-secondary">•</span>
                  <span className="text-primary font-semibold">
                    {item.quickStats.accuracy}% acc
                  </span>
                </div>
              </div>

              {/* Score Badge */}
              <div className="flex flex-col items-center justify-center">
                <div className={`text-3xl font-bold ${
                  item.overallScore >= 80 ? 'text-success' :
                  item.overallScore >= 70 ? 'text-primary' :
                  'text-warning'
                }`}>
                  {item.overallScore}
                </div>
                <div className="text-text-secondary text-xs">Score</div>
              </div>
            </Card>
          </motion.div>
        ))}
      </div>

      {/* Empty State */}
      {filteredHistory.length === 0 && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="flex flex-col items-center justify-center py-16 px-6"
        >
          <div className="text-6xl mb-4">🔍</div>
          <h3 className="text-text-primary text-xl font-semibold mb-2">No videos found</h3>
          <p className="text-text-secondary text-center mb-6">
            Try adjusting your search or upload a new video
          </p>
          <Button onClick={() => navigate('/upload')}>
            Upload Video
          </Button>
        </motion.div>
      )}

      <BottomNav />
    </div>
  );
};

export default HistoryScreen;

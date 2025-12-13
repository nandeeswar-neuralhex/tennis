import { motion } from 'framer-motion';
import { ArrowLeft, Trophy, TrendingUp, Activity, Target, Zap } from 'lucide-react';
import { useNavigate, useParams } from 'react-router-dom';
import Card from '../../components/common/Card';
import Button from '../../components/common/Button';
import CircularProgress from '../../components/analysis/CircularProgress';
import StrokeCard from '../../components/analysis/StrokeCard';
import PerformanceChart from '../../components/charts/PerformanceChart';
import ShotDistribution from '../../components/charts/ShotDistribution';
import CourtHeatMap from '../../components/analysis/CourtHeatMap';
import { mockAnalyses } from '../../data/mockAnalysis';

const AnalysisResultsScreen = () => {
  const navigate = useNavigate();
  const { id } = useParams();
  
  // Get analysis data (default to first one if id not found)
  const analysis = mockAnalyses.find(a => a.id === id) || mockAnalyses[0];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0 },
  };

  return (
    <div className="mobile-container min-h-screen bg-bg-dark pb-8">
      {/* Header */}
      <div className="sticky top-0 z-40 bg-gradient-to-br from-primary to-accent p-4 safe-area-top">
        <div className="flex items-center gap-3 mb-4">
          <motion.button
            whileTap={{ scale: 0.9 }}
            onClick={() => navigate('/dashboard')}
            className="text-white"
          >
            <ArrowLeft size={24} />
          </motion.button>
          <div className="flex-1">
            <h1 className="text-white text-xl font-bold">{analysis.videoName}</h1>
            <p className="text-white/80 text-sm">{analysis.duration}</p>
          </div>
        </div>
      </div>

      <motion.div
        variants={containerVariants}
        initial="hidden"
        animate="visible"
        className="px-4 space-y-4 -mt-4"
      >
        {/* Player Overview Card */}
        <motion.div variants={itemVariants}>
          <Card className="bg-gradient-to-br from-card-bg to-bg-dark p-6">
            <div className="flex items-center justify-between mb-6">
              <div>
                <h2 className="text-text-primary text-2xl font-bold mb-1">Performance Overview</h2>
                <p className="text-text-secondary">{analysis.totalShots} shots analyzed</p>
              </div>
              <div className="text-5xl">👤</div>
            </div>

            <div className="flex items-center justify-center mb-6">
              <CircularProgress value={analysis.overallScore} size={140} />
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div className="text-center p-3 bg-bg-dark rounded-xl">
                <p className="text-text-secondary text-sm mb-1">Duration</p>
                <p className="text-text-primary text-lg font-bold">{analysis.playerOverview.matchDuration}</p>
              </div>
              <div className="text-center p-3 bg-bg-dark rounded-xl">
                <p className="text-text-secondary text-sm mb-1">Total Shots</p>
                <p className="text-text-primary text-lg font-bold">{analysis.playerOverview.totalShots}</p>
              </div>
            </div>
          </Card>
        </motion.div>

        {/* Stroke Analysis Section */}
        <motion.div variants={itemVariants}>
          <h2 className="text-text-primary text-xl font-bold mb-3 flex items-center gap-2">
            <Activity className="text-primary" size={24} />
            Stroke Analysis
          </h2>
        </motion.div>

        {/* Forehand */}
        <motion.div variants={itemVariants}>
          <StrokeCard
            title="Forehand"
            icon="🎾"
            data={analysis.strokes.forehand}
            color="primary"
          />
        </motion.div>

        {/* Backhand */}
        <motion.div variants={itemVariants}>
          <StrokeCard
            title="Backhand"
            icon="🎾"
            data={analysis.strokes.backhand}
            color="accent"
          />
        </motion.div>

        {/* Serve */}
        <motion.div variants={itemVariants}>
          <Card>
            <div className="flex items-center gap-3 mb-4">
              <div className="text-3xl">⚡</div>
              <h3 className="text-text-primary text-lg font-bold">Serve</h3>
            </div>

            <div className="grid grid-cols-2 gap-3 mb-4">
              <div className="bg-bg-dark p-3 rounded-xl">
                <p className="text-text-secondary text-xs mb-1">1st Serve %</p>
                <p className="text-text-primary text-2xl font-bold">{analysis.strokes.serve.firstServePercent}%</p>
              </div>
              <div className="bg-bg-dark p-3 rounded-xl">
                <p className="text-text-secondary text-xs mb-1">2nd Serve %</p>
                <p className="text-text-primary text-2xl font-bold">{analysis.strokes.serve.secondServePercent}%</p>
              </div>
              <div className="bg-bg-dark p-3 rounded-xl">
                <p className="text-text-secondary text-xs mb-1">Aces</p>
                <p className="text-success text-2xl font-bold">{analysis.strokes.serve.aces}</p>
              </div>
              <div className="bg-bg-dark p-3 rounded-xl">
                <p className="text-text-secondary text-xs mb-1">Double Faults</p>
                <p className="text-error text-2xl font-bold">{analysis.strokes.serve.doubleFaults}</p>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-3 mb-4">
              <div>
                <p className="text-text-secondary text-sm mb-1">Average Speed</p>
                <p className="text-text-primary text-xl font-bold">{analysis.strokes.serve.avgSpeed} mph</p>
              </div>
              <div>
                <p className="text-text-secondary text-sm mb-1">Top Speed</p>
                <p className="text-primary text-xl font-bold">{analysis.strokes.serve.topSpeed} mph</p>
              </div>
            </div>

            {/* Serve Placement */}
            <div className="bg-bg-dark p-4 rounded-xl">
              <p className="text-text-secondary text-sm mb-3">Serve Placement</p>
              <div className="space-y-2">
                {Object.entries(analysis.strokes.serve.placement).map(([key, value]) => (
                  <div key={key}>
                    <div className="flex justify-between text-sm mb-1">
                      <span className="text-text-secondary capitalize">{key}</span>
                      <span className="text-text-primary font-semibold">{value}%</span>
                    </div>
                    <div className="w-full bg-card-bg rounded-full h-2">
                      <motion.div
                        initial={{ width: 0 }}
                        animate={{ width: `${value}%` }}
                        transition={{ duration: 1, delay: 0.5 }}
                        className="bg-primary h-2 rounded-full"
                      />
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </Card>
        </motion.div>

        {/* Volley */}
        <motion.div variants={itemVariants}>
          <Card>
            <div className="flex items-center gap-3 mb-4">
              <div className="text-3xl">🏐</div>
              <h3 className="text-text-primary text-lg font-bold">Volley</h3>
            </div>

            <div className="grid grid-cols-3 gap-3">
              <div className="bg-bg-dark p-3 rounded-xl text-center">
                <p className="text-text-secondary text-xs mb-1">Count</p>
                <p className="text-text-primary text-xl font-bold">{analysis.strokes.volley.count}</p>
              </div>
              <div className="bg-bg-dark p-3 rounded-xl text-center">
                <p className="text-text-secondary text-xs mb-1">Success Rate</p>
                <p className="text-success text-xl font-bold">{analysis.strokes.volley.successRate}%</p>
              </div>
              <div className="bg-bg-dark p-3 rounded-xl text-center">
                <p className="text-text-secondary text-xs mb-1">Net Approaches</p>
                <p className="text-text-primary text-xl font-bold">{analysis.strokes.volley.netApproaches}</p>
              </div>
            </div>
          </Card>
        </motion.div>

        {/* Movement & Footwork */}
        <motion.div variants={itemVariants}>
          <h2 className="text-text-primary text-xl font-bold mb-3 flex items-center gap-2">
            <Zap className="text-warning" size={24} />
            Movement & Footwork
          </h2>
        </motion.div>

        <motion.div variants={itemVariants}>
          <Card>
            <div className="grid grid-cols-2 gap-4 mb-4">
              <div className="bg-bg-dark p-4 rounded-xl">
                <p className="text-text-secondary text-sm mb-1">Distance Covered</p>
                <p className="text-text-primary text-2xl font-bold">{analysis.movement.distanceCovered} km</p>
              </div>
              <div className="bg-bg-dark p-4 rounded-xl">
                <p className="text-text-secondary text-sm mb-1">Avg Recovery</p>
                <p className="text-text-primary text-2xl font-bold">{analysis.movement.avgRecoveryTime}s</p>
              </div>
            </div>

            <div className="bg-bg-dark p-4 rounded-xl mb-4">
              <p className="text-text-secondary text-sm mb-1">Split Step Consistency</p>
              <div className="flex items-center gap-3">
                <div className="flex-1">
                  <div className="w-full bg-card-bg rounded-full h-3">
                    <motion.div
                      initial={{ width: 0 }}
                      animate={{ width: `${analysis.movement.splitStepConsistency}%` }}
                      transition={{ duration: 1, delay: 0.5 }}
                      className="bg-success h-3 rounded-full"
                    />
                  </div>
                </div>
                <span className="text-success text-xl font-bold">{analysis.movement.splitStepConsistency}%</span>
              </div>
            </div>

            {/* Court Coverage Heat Map */}
            <CourtHeatMap data={analysis.movement.courtCoverage} />
          </Card>
        </motion.div>

        {/* Rally Analysis */}
        <motion.div variants={itemVariants}>
          <h2 className="text-text-primary text-xl font-bold mb-3 flex items-center gap-2">
            <Target className="text-accent" size={24} />
            Rally Analysis
          </h2>
        </motion.div>

        <motion.div variants={itemVariants}>
          <Card>
            <div className="grid grid-cols-2 gap-4 mb-4">
              <div className="bg-bg-dark p-4 rounded-xl">
                <p className="text-text-secondary text-sm mb-1">Avg Rally Length</p>
                <p className="text-text-primary text-2xl font-bold">{analysis.rally.avgRallyLength} shots</p>
              </div>
              <div className="bg-bg-dark p-4 rounded-xl">
                <p className="text-text-secondary text-sm mb-1">Longest Rally</p>
                <p className="text-primary text-2xl font-bold">{analysis.rally.longestRally} shots</p>
              </div>
            </div>

            <div className="space-y-3">
              <div className="bg-bg-dark p-4 rounded-xl">
                <div className="flex justify-between items-center mb-2">
                  <p className="text-text-secondary text-sm">Points Won (Short Rallies 0-4)</p>
                  <p className="text-text-primary font-bold">{analysis.rally.pointsWonShort}%</p>
                </div>
                <div className="w-full bg-card-bg rounded-full h-2">
                  <motion.div
                    initial={{ width: 0 }}
                    animate={{ width: `${analysis.rally.pointsWonShort}%` }}
                    transition={{ duration: 1, delay: 0.5 }}
                    className="bg-accent h-2 rounded-full"
                  />
                </div>
              </div>

              <div className="bg-bg-dark p-4 rounded-xl">
                <div className="flex justify-between items-center mb-2">
                  <p className="text-text-secondary text-sm">Points Won (Long Rallies 9+)</p>
                  <p className="text-text-primary font-bold">{analysis.rally.pointsWonLong}%</p>
                </div>
                <div className="w-full bg-card-bg rounded-full h-2">
                  <motion.div
                    initial={{ width: 0 }}
                    animate={{ width: `${analysis.rally.pointsWonLong}%` }}
                    transition={{ duration: 1, delay: 0.5 }}
                    className="bg-success h-2 rounded-full"
                  />
                </div>
              </div>
            </div>
          </Card>
        </motion.div>

        {/* Shot Distribution Chart */}
        <motion.div variants={itemVariants}>
          <h2 className="text-text-primary text-xl font-bold mb-3 flex items-center gap-2">
            <TrendingUp className="text-primary" size={24} />
            Shot Distribution
          </h2>
        </motion.div>

        <motion.div variants={itemVariants}>
          <Card>
            <ShotDistribution data={analysis.strokes} />
          </Card>
        </motion.div>

        {/* Performance Trend */}
        <motion.div variants={itemVariants}>
          <h2 className="text-text-primary text-xl font-bold mb-3 flex items-center gap-2">
            <Trophy className="text-warning" size={24} />
            Performance Trend
          </h2>
        </motion.div>

        <motion.div variants={itemVariants}>
          <Card>
            <PerformanceChart data={analysis.performanceHistory} />
          </Card>
        </motion.div>

        {/* AI Insights */}
        <motion.div variants={itemVariants}>
          <h2 className="text-text-primary text-xl font-bold mb-3 flex items-center gap-2">
            <span className="text-2xl">💡</span>
            AI-Powered Insights
          </h2>
        </motion.div>

        <motion.div variants={itemVariants} className="space-y-3">
          {analysis.insights.map((insight, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.5 + index * 0.1 }}
            >
              <Card className="bg-gradient-to-r from-primary/10 to-accent/10 border-l-4 border-primary">
                <p className="text-text-primary">{insight}</p>
              </Card>
            </motion.div>
          ))}
        </motion.div>

        {/* Action Buttons */}
        <motion.div variants={itemVariants} className="space-y-3 pt-4">
          <Button
            fullWidth
            onClick={() => navigate('/upload')}
          >
            Analyze Another Video
          </Button>
          <Button
            fullWidth
            variant="outline"
            onClick={() => navigate('/dashboard')}
          >
            Back to Dashboard
          </Button>
        </motion.div>
      </motion.div>
    </div>
  );
};

export default AnalysisResultsScreen;

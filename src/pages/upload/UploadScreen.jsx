import { useState } from 'react';
import { motion } from 'framer-motion';
import { Upload as UploadIcon, FileVideo, ArrowRight } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import Card from '../../components/common/Card';
import Button from '../../components/common/Button';
import BottomNav from '../../components/layout/BottomNav';

const UploadScreen = () => {
  const navigate = useNavigate();
  const [selectedFile, setSelectedFile] = useState(null);
  const [analysisType, setAnalysisType] = useState('quick');
  const [isUploading, setIsUploading] = useState(false);
  const [uploadProgress, setUploadProgress] = useState(0);

  const analysisTypes = [
    { id: 'quick', name: 'Quick Analysis', time: '~2 min', description: 'Basic stroke metrics' },
    { id: 'deep', name: 'Deep Analysis', time: '~5 min', description: 'Comprehensive breakdown' },
    { id: 'match', name: 'Match Analysis', time: '~10 min', description: 'Full match insights' },
  ];

  const handleFileSelect = (e) => {
    const file = e.target.files[0];
    if (file) {
      setSelectedFile(file);
    }
  };

  const handleUpload = () => {
    setIsUploading(true);
    
    // Simulate upload progress
    let progress = 0;
    const interval = setInterval(() => {
      progress += 10;
      setUploadProgress(progress);
      
      if (progress >= 100) {
        clearInterval(interval);
        setTimeout(() => {
          navigate('/analysis/loading');
        }, 500);
      }
    }, 200);
  };

  return (
    <div className="mobile-container min-h-screen bg-bg-dark pb-24">
      {/* Header */}
      <div className="p-6 safe-area-top">
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
        >
          <h1 className="text-text-primary text-3xl font-bold mb-2">Upload Video</h1>
          <p className="text-text-secondary">Upload a tennis video for AI analysis</p>
        </motion.div>
      </div>

      <div className="px-4 space-y-6">
        {/* Upload Zone */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
        >
          <Card className="p-0 overflow-hidden">
            <input
              type="file"
              id="video-upload"
              accept="video/*"
              onChange={handleFileSelect}
              className="hidden"
            />
            <label
              htmlFor="video-upload"
              className="block cursor-pointer"
            >
              <div className="p-8 text-center border-2 border-dashed border-primary/30 rounded-2xl hover:border-primary/60 transition-colors">
                {selectedFile ? (
                  <motion.div
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    className="space-y-4"
                  >
                    <FileVideo className="mx-auto text-primary" size={64} />
                    <div>
                      <p className="text-text-primary font-semibold text-lg">
                        {selectedFile.name}
                      </p>
                      <p className="text-text-secondary text-sm mt-1">
                        {(selectedFile.size / 1024 / 1024).toFixed(2)} MB
                      </p>
                    </div>
                    <p className="text-primary text-sm">Tap to change file</p>
                  </motion.div>
                ) : (
                  <div className="space-y-4">
                    <UploadIcon className="mx-auto text-text-secondary" size={64} />
                    <div>
                      <p className="text-text-primary font-semibold text-lg mb-1">
                        Tap to upload video
                      </p>
                      <p className="text-text-secondary text-sm">
                        Supports MP4, MOV, AVI
                      </p>
                    </div>
                  </div>
                )}
              </div>
            </label>
          </Card>
        </motion.div>

        {/* Video Preview (if file selected) */}
        {selectedFile && !isUploading && (
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
          >
            <Card className="bg-gradient-to-br from-card-bg to-bg-dark">
              <h3 className="text-text-primary font-semibold mb-3">Video Preview</h3>
              <div className="aspect-video bg-bg-dark rounded-xl flex items-center justify-center">
                <span className="text-6xl">🎾</span>
              </div>
            </Card>
          </motion.div>
        )}

        {/* Upload Progress */}
        {isUploading && (
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
          >
            <Card>
              <h3 className="text-text-primary font-semibold mb-3">Uploading...</h3>
              <div className="w-full bg-bg-dark rounded-full h-3 overflow-hidden">
                <motion.div
                  className="h-full bg-gradient-to-r from-primary to-accent"
                  initial={{ width: 0 }}
                  animate={{ width: `${uploadProgress}%` }}
                  transition={{ duration: 0.3 }}
                />
              </div>
              <p className="text-text-secondary text-sm mt-2 text-center">
                {uploadProgress}%
              </p>
            </Card>
          </motion.div>
        )}

        {/* Analysis Type Selection */}
        {selectedFile && !isUploading && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
          >
            <h3 className="text-text-primary font-semibold mb-3">Select Analysis Type</h3>
            <div className="space-y-3">
              {analysisTypes.map((type) => (
                <Card
                  key={type.id}
                  onClick={() => setAnalysisType(type.id)}
                  className={`cursor-pointer border-2 transition-all ${
                    analysisType === type.id
                      ? 'border-primary bg-primary/10'
                      : 'border-transparent'
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <div className="flex-1">
                      <h4 className="text-text-primary font-semibold">{type.name}</h4>
                      <p className="text-text-secondary text-sm">{type.description}</p>
                    </div>
                    <div className="text-right ml-4">
                      <span className="text-primary text-sm font-semibold">
                        {type.time}
                      </span>
                    </div>
                  </div>
                </Card>
              ))}
            </div>
          </motion.div>
        )}

        {/* Analyze Button */}
        {selectedFile && !isUploading && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
          >
            <Button
              fullWidth
              size="lg"
              onClick={handleUpload}
              icon={<ArrowRight size={20} />}
            >
              Start Analysis
            </Button>
          </motion.div>
        )}
      </div>

      <BottomNav />
    </div>
  );
};

export default UploadScreen;

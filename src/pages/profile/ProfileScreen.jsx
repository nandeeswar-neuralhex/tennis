import { useState } from 'react';
import { motion } from 'framer-motion';
import { LogOut, Bell, Sun, Video, Gauge, ChevronRight } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import Card from '../../components/common/Card';
import Button from '../../components/common/Button';
import BottomNav from '../../components/layout/BottomNav';

const ProfileScreen = () => {
  const navigate = useNavigate();
  const { user, logout } = useAuth();
  const [settings, setSettings] = useState({
    notifications: true,
    darkMode: true,
    videoQuality: 'high',
    units: 'mph',
  });

  const handleLogout = () => {
    logout();
    navigate('/welcome');
  };

  const toggleSetting = (key) => {
    setSettings(prev => ({ ...prev, [key]: !prev[key] }));
  };

  const formatDate = (dateString) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', { 
      month: 'long',
      year: 'numeric'
    });
  };

  return (
    <div className="mobile-container min-h-screen bg-bg-dark pb-24">
      {/* Header with Profile */}
      <div className="bg-gradient-to-br from-primary to-accent p-6 safe-area-top rounded-b-3xl">
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center"
        >
          {/* Avatar */}
          <div className="w-24 h-24 mx-auto mb-4 bg-white rounded-full flex items-center justify-center text-5xl shadow-xl">
            👤
          </div>
          
          <h1 className="text-white text-2xl font-bold mb-1">{user?.name}</h1>
          <p className="text-white/80 text-sm">{user?.email}</p>
        </motion.div>
      </div>

      <div className="px-4 -mt-8">
        {/* Stats Summary */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
        >
          <Card className="mb-6">
            <div className="grid grid-cols-3 divide-x divide-text-secondary/20">
              <div className="text-center px-2">
                <p className="text-2xl font-bold text-primary mb-1">{user?.totalVideos}</p>
                <p className="text-text-secondary text-xs">Videos</p>
              </div>
              <div className="text-center px-2">
                <p className="text-2xl font-bold text-accent mb-1">{user?.totalHours}h</p>
                <p className="text-text-secondary text-xs">Hours Analyzed</p>
              </div>
              <div className="text-center px-2">
                <p className="text-2xl font-bold text-success mb-1">
                  {formatDate(user?.memberSince || '2024-01-15').split(' ')[0]}
                </p>
                <p className="text-text-secondary text-xs">Member Since</p>
              </div>
            </div>
          </Card>
        </motion.div>

        {/* Settings Section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
        >
          <h2 className="text-text-primary text-xl font-bold mb-3">Settings</h2>
        </motion.div>

        {/* Notifications */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.25 }}
          className="mb-3"
        >
          <Card className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <Bell className="text-primary" size={20} />
              <div>
                <p className="text-text-primary font-semibold">Notifications</p>
                <p className="text-text-secondary text-xs">Push notifications</p>
              </div>
            </div>
            <button
              onClick={() => toggleSetting('notifications')}
              className={`relative w-14 h-8 rounded-full transition-colors ${
                settings.notifications ? 'bg-primary' : 'bg-text-secondary/30'
              }`}
            >
              <motion.div
                animate={{ x: settings.notifications ? 24 : 2 }}
                className="absolute top-1 w-6 h-6 bg-white rounded-full shadow"
              />
            </button>
          </Card>
        </motion.div>

        {/* Dark Mode */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="mb-3"
        >
          <Card className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <Sun className="text-warning" size={20} />
              <div>
                <p className="text-text-primary font-semibold">Dark Mode</p>
                <p className="text-text-secondary text-xs">Always enabled</p>
              </div>
            </div>
            <button
              onClick={() => toggleSetting('darkMode')}
              className={`relative w-14 h-8 rounded-full transition-colors ${
                settings.darkMode ? 'bg-primary' : 'bg-text-secondary/30'
              }`}
            >
              <motion.div
                animate={{ x: settings.darkMode ? 24 : 2 }}
                className="absolute top-1 w-6 h-6 bg-white rounded-full shadow"
              />
            </button>
          </Card>
        </motion.div>

        {/* Video Quality */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.35 }}
          className="mb-3"
        >
          <Card className="flex items-center justify-between cursor-pointer">
            <div className="flex items-center gap-3">
              <Video className="text-accent" size={20} />
              <div>
                <p className="text-text-primary font-semibold">Video Quality</p>
                <p className="text-text-secondary text-xs capitalize">{settings.videoQuality}</p>
              </div>
            </div>
            <ChevronRight className="text-text-secondary" size={20} />
          </Card>
        </motion.div>

        {/* Units */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
          className="mb-6"
        >
          <Card className="flex items-center justify-between cursor-pointer">
            <div className="flex items-center gap-3">
              <Gauge className="text-success" size={20} />
              <div>
                <p className="text-text-primary font-semibold">Units</p>
                <p className="text-text-secondary text-xs">{settings.units.toUpperCase()}</p>
              </div>
            </div>
            <ChevronRight className="text-text-secondary" size={20} />
          </Card>
        </motion.div>

        {/* Logout Button */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.45 }}
          className="mb-4"
        >
          <Button
            fullWidth
            variant="danger"
            onClick={handleLogout}
            icon={<LogOut size={20} />}
          >
            Logout
          </Button>
        </motion.div>

        {/* App Version */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5 }}
          className="text-center text-text-secondary text-sm"
        >
          TennisPro v1.0.0
        </motion.div>
      </div>

      <BottomNav />
    </div>
  );
};

export default ProfileScreen;

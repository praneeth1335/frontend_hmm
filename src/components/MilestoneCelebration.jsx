import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  FaTrophy,
  FaStar,
  FaFire,
  FaHeart,
  FaCrown,
  FaGift,
} from "react-icons/fa";
import { milestoneService } from "../services/milestoneService";
import toast from "react-hot-toast";

const MilestoneCelebration = ({ onClose, milestone }) => {
  const [isVisible, setIsVisible] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => {
      setIsVisible(false);
      if (onClose) onClose();
    }, 5000);

    return () => clearTimeout(timer);
  }, [onClose]);

  const handleCelebrate = async () => {
    try {
      await milestoneService.markCelebrated(milestone._id);
      toast.success("Milestone celebrated! 🎉");
      if (onClose) onClose();
    } catch (error) {
      toast.error("Failed to mark as celebrated");
    }
  };

  const getIcon = () => {
    switch (milestone.type) {
      case "kiss_count":
        return <FaHeart className="h-16 w-16 text-red-500" />;
      case "streak":
        return <FaFire className="h-16 w-16 text-orange-500" />;
      case "anniversary":
        return <FaCrown className="h-16 w-16 text-yellow-500" />;
      default:
        return <FaTrophy className="h-16 w-16 text-purple-500" />;
    }
  };

  return (
    <AnimatePresence>
      {isVisible && (
        <motion.div
          initial={{ scale: 0, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          exit={{ scale: 0, opacity: 0 }}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-50"
          onClick={() => {
            setIsVisible(false);
            if (onClose) onClose();
          }}
        >
          <motion.div
            initial={{ y: 100 }}
            animate={{ y: 0 }}
            className="bg-gradient-to-br from-yellow-400 via-orange-500 to-red-500 rounded-3xl shadow-2xl p-8 max-w-md mx-4 relative overflow-hidden"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Confetti effect */}
            <div className="absolute inset-0 overflow-hidden">
              {[...Array(20)].map((_, i) => (
                <motion.div
                  key={i}
                  className="absolute w-2 h-2 bg-white rounded-full"
                  initial={{
                    x: Math.random() * 400 - 200,
                    y: -50,
                    rotate: 0,
                  }}
                  animate={{
                    y: 400,
                    rotate: 360,
                    x: Math.random() * 400 - 200,
                  }}
                  transition={{
                    duration: 2,
                    delay: i * 0.1,
                    repeat: Infinity,
                  }}
                />
              ))}
            </div>

            <div className="relative z-10 text-center">
              <div className="mb-6">
                {getIcon()}
                <FaStar className="absolute top-0 right-0 h-8 w-8 text-white animate-spin" />
                <FaStar className="absolute bottom-0 left-0 h-8 w-8 text-white animate-ping" />
              </div>

              <h2 className="text-3xl font-bold text-white mb-2">
                🎉 Milestone Achieved! 🎉
              </h2>

              <div className="bg-white bg-opacity-20 backdrop-blur-sm rounded-xl p-4 mb-6">
                <h3 className="text-2xl font-bold text-white mb-2">
                  {milestone.title}
                </h3>
                <p className="text-white mb-3">{milestone.description}</p>
                <div className="text-white text-lg font-semibold">
                  {milestone.rewardMessage}
                </div>
              </div>

              <div className="flex space-x-4">
                <button
                  onClick={handleCelebrate}
                  className="flex-1 py-3 px-6 bg-white text-red-600 font-bold rounded-xl hover:bg-gray-100 transition duration-300 flex items-center justify-center space-x-2"
                >
                  <FaGift />
                  <span>Celebrate!</span>
                </button>
                <button
                  onClick={() => {
                    setIsVisible(false);
                    if (onClose) onClose();
                  }}
                  className="flex-1 py-3 px-6 bg-black bg-opacity-50 text-white font-bold rounded-xl hover:bg-opacity-70 transition duration-300"
                >
                  Close
                </button>
              </div>

              <p className="text-white text-sm mt-4 opacity-80">
                Share this achievement with your partner!
              </p>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default MilestoneCelebration;

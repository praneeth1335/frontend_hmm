import React from "react";
import { FaHeart, FaFire, FaCalendarAlt, FaHistory } from "react-icons/fa";
import { motion } from "framer-motion";

const KissCounter = ({ user, stats }) => {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
      <motion.div
        initial={{ scale: 0.8, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        className="bg-gradient-to-br from-red-500 to-pink-500 rounded-2xl shadow-xl p-6 text-white"
      >
        <div className="flex items-center justify-between">
          <div>
            <p className="text-sm opacity-90">Today's Kisses</p>
            <p className="text-3xl font-bold">{stats?.today || 0}</p>
          </div>
          <FaHeart className="h-12 w-12 opacity-50" />
        </div>
        <div className="mt-4 text-sm opacity-80">Keep the love flowing! 💕</div>
      </motion.div>

      <motion.div
        initial={{ scale: 0.8, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ delay: 0.1 }}
        className="bg-gradient-to-br from-orange-500 to-yellow-500 rounded-2xl shadow-xl p-6 text-white"
      >
        <div className="flex items-center justify-between">
          <div>
            <p className="text-sm opacity-90">Current Streak</p>
            <p className="text-3xl font-bold">{user?.streakDays || 0} days</p>
          </div>
          <FaFire className="h-12 w-12 opacity-50" />
        </div>
        <div className="mt-4 text-sm opacity-80">
          {user?.streakDays > 0
            ? `🔥 ${user.streakDays} day${
                user.streakDays > 1 ? "s" : ""
              } strong!`
            : "Start your streak today!"}
        </div>
      </motion.div>

      <motion.div
        initial={{ scale: 0.8, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ delay: 0.2 }}
        className="bg-gradient-to-br from-purple-500 to-indigo-500 rounded-2xl shadow-xl p-6 text-white"
      >
        <div className="flex items-center justify-between">
          <div>
            <p className="text-sm opacity-90">Total Kisses</p>
            <p className="text-3xl font-bold">{user?.totalKisses || 0}</p>
          </div>
          <FaHistory className="h-12 w-12 opacity-50" />
        </div>
        <div className="mt-4 text-sm opacity-80">
          That's {user?.totalKisses || 0} moments of love! 💖
        </div>
      </motion.div>

      <motion.div
        initial={{ scale: 0.8, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ delay: 0.3 }}
        className="bg-gradient-to-br from-green-500 to-teal-500 rounded-2xl shadow-xl p-6 text-white"
      >
        <div className="flex items-center justify-between">
          <div>
            <p className="text-sm opacity-90">This Month</p>
            <p className="text-3xl font-bold">{stats?.thisMonth || 0}</p>
          </div>
          <FaCalendarAlt className="h-12 w-12 opacity-50" />
        </div>
        <div className="mt-4 text-sm opacity-80">
          {stats?.thisMonth > 0
            ? `Keep it up! ${stats.thisMonth} kisses so far`
            : "No kisses this month yet"}
        </div>
      </motion.div>
    </div>
  );
};

export default KissCounter;

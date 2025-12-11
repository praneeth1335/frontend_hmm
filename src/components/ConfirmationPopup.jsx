import React, { useEffect } from "react";
import {
  FaHeart,
  FaTimes,
  FaCheck,
  FaFire,
  FaCalendarCheck,
  FaStar,
} from "react-icons/fa";

const ConfirmationPopup = ({ isOpen, onClose, type, data }) => {
  useEffect(() => {
    if (isOpen) {
      const timer = setTimeout(() => {
        onClose();
      }, 4000); // Auto close after 4 seconds
      return () => clearTimeout(timer);
    }
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const getPopupContent = () => {
    switch (type) {
      case "kiss":
        return {
          title: "💋 Kiss Sent Successfully!",
          message: `Your kiss has been delivered to ${data.partnerName}! They'll feel your love.`,
          color: "#ef4444",
          bgColor: "linear-gradient(135deg, #fef2f2, #fff7ed)",
          icon: <FaHeart className="animate-pulse" />,
          emoji: "💕",
        };
      case "message":
        return {
          title: "💌 Message Attached!",
          message:
            "Your personal message has been added to the kiss! It will make them smile.",
          color: "#8b5cf6",
          bgColor: "linear-gradient(135deg, #f5f3ff, #f0f9ff)",
          icon: <FaStar className="animate-spin-slow" />,
          emoji: "✨",
        };
      case "streak":
        return {
          title: `🔥 ${data.streak} Day Streak!`,
          message: `Amazing! You've sent kisses for ${data.streak} consecutive days. Keep the love flowing!`,
          color: "#f97316",
          bgColor: "linear-gradient(135deg, #fff7ed, #fefce8)",
          icon: <FaFire className="animate-bounce" />,
          emoji: "🎯",
        };
      case "milestone":
        return {
          title: "🏆 Milestone Achieved!",
          message:
            data.message || "You reached a new milestone in your love journey!",
          color: "#10b981",
          bgColor: "linear-gradient(135deg, #f0fdf4, #ecfdf5)",
          icon: <FaCalendarCheck className="animate-pulse" />,
          emoji: "🎉",
        };
      default:
        return {
          title: "✅ Success!",
          message: data.message || "Action completed successfully!",
          color: "#3b82f6",
          bgColor: "linear-gradient(135deg, #eff6ff, #f0f9ff)",
          icon: <FaCheck />,
          emoji: "👍",
        };
    }
  };

  const content = getPopupContent();

  return (
    <div className="fixed inset-0 flex items-end justify-center sm:items-center z-50 p-4 pointer-events-none">
      {/* Popup Container */}
      <div
        className="relative bg-white rounded-xl shadow-2xl max-w-md w-full pointer-events-auto transform transition-all duration-300 ease-out"
        style={{
          animation: isOpen
            ? "slideUp 0.3s ease-out"
            : "slideDown 0.3s ease-in",
          borderLeft: `4px solid ${content.color}`,
          background: content.bgColor,
        }}
      >
        {/* Close button */}
        <button
          onClick={onClose}
          className="absolute top-3 right-3 p-1 text-gray-400 hover:text-gray-600 transition-colors"
          style={{ zIndex: 10 }}
        >
          <FaTimes />
        </button>

        {/* Content */}
        <div className="p-5">
          <div className="flex items-start space-x-4">
            {/* Icon */}
            <div
              className="flex-shrink-0 w-12 h-12 rounded-full flex items-center justify-center text-white"
              style={{ background: content.color }}
            >
              <span className="text-xl">{content.icon}</span>
            </div>

            {/* Text Content */}
            <div className="flex-1">
              <h3 className="text-lg font-bold text-gray-800 mb-1">
                {content.title} {content.emoji}
              </h3>
              <p className="text-gray-600 mb-3">{content.message}</p>

              {/* Kiss Details */}
              {data?.reason && (
                <div className="bg-white bg-opacity-50 rounded-lg p-3 mb-3 border border-gray-200">
                  <p className="text-sm text-gray-500 mb-1">Kiss Reason:</p>
                  <p className="font-medium text-gray-800 italic">
                    "{data.reason}"
                  </p>
                </div>
              )}

              {/* Progress Bar */}
              <div className="h-1.5 bg-gray-200 rounded-full overflow-hidden mt-4">
                <div
                  className="h-full rounded-full transition-all duration-4000 ease-linear"
                  style={{
                    background: content.color,
                    width: "100%",
                    animation: "shrink 4s linear forwards",
                  }}
                />
              </div>

              {/* Auto-close notice */}
              <p className="text-xs text-gray-400 mt-2 text-right">
                Closing in 4 seconds...
              </p>
            </div>
          </div>
        </div>

        {/* Action Button */}
        <div className="px-5 py-4 bg-white bg-opacity-50 border-t border-gray-200">
          <button
            onClick={onClose}
            className="w-full py-2 px-4 rounded-lg font-medium transition-colors"
            style={{
              background: content.color,
              color: "white",
            }}
          >
            Got it! Continue Loving 💖
          </button>
        </div>
      </div>

      {/* Add CSS animations */}
      <style jsx>{`
        @keyframes slideUp {
          from {
            transform: translateY(100%);
            opacity: 0;
          }
          to {
            transform: translateY(0);
            opacity: 1;
          }
        }

        @keyframes slideDown {
          from {
            transform: translateY(0);
            opacity: 1;
          }
          to {
            transform: translateY(100%);
            opacity: 0;
          }
        }

        @keyframes shrink {
          from {
            width: 100%;
          }
          to {
            width: 0%;
          }
        }

        .animate-spin-slow {
          animation: spin 3s linear infinite;
        }

        @keyframes spin {
          from {
            transform: rotate(0deg);
          }
          to {
            transform: rotate(360deg);
          }
        }

        .animate-bounce {
          animation: bounce 1s infinite;
        }

        @keyframes bounce {
          0%,
          100% {
            transform: translateY(0);
          }
          50% {
            transform: translateY(-5px);
          }
        }

        @media (min-width: 640px) {
          @keyframes slideUp {
            from {
              transform: translateY(20px);
              opacity: 0;
            }
            to {
              transform: translateY(0);
              opacity: 1;
            }
          }
        }
      `}</style>
    </div>
  );
};

export default ConfirmationPopup;

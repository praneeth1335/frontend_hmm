import React, { useState } from "react";
import { motion } from "framer-motion";
import {
  FaFileExcel,
  FaFilePdf,
  FaFileAlt,
  FaDownload,
  FaTimes,
} from "react-icons/fa";
import { exportService } from "../services/exportService";
import toast from "react-hot-toast";

const ExportModal = ({ isOpen, onClose }) => {
  const [exporting, setExporting] = useState(false);
  const [selectedFormat, setSelectedFormat] = useState("excel");

  if (!isOpen) return null;

  const exportOptions = [
    {
      id: "excel",
      name: "Excel Spreadsheet",
      description: "Perfect for data analysis and charts",
      icon: <FaFileExcel className="h-8 w-8 text-green-600" />,
      color: "from-green-500 to-emerald-500",
    },
    {
      id: "pdf",
      name: "PDF Report",
      description: "Beautifully formatted report for printing",
      icon: <FaFilePdf className="h-8 w-8 text-red-600" />,
      color: "from-red-500 to-pink-500",
    },
    {
      id: "json",
      name: "JSON Data",
      description: "Raw data for backup or import",
      icon: <FaFileAlt className="h-8 w-8 text-blue-600" />,
      color: "from-blue-500 to-cyan-500",
    },
  ];

  const handleExport = async () => {
    setExporting(true);
    try {
      switch (selectedFormat) {
        case "excel":
          await exportService.exportExcel();
          break;
        case "pdf":
          await exportService.exportPDF();
          break;
        case "json":
          await exportService.exportJSON();
          break;
      }
      toast.success(`Data exported as ${selectedFormat.toUpperCase()}!`);
      onClose();
    } catch (error) {
      toast.error("Export failed. Please try again.");
    } finally {
      setExporting(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-50 p-4">
      <motion.div
        initial={{ scale: 0.9, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        className="bg-white rounded-2xl shadow-2xl max-w-lg w-full"
      >
        <div className="p-6">
          <div className="flex justify-between items-center mb-6">
            <h2 className="text-2xl font-bold text-gray-800">
              Export Your Love Data
            </h2>
            <button
              onClick={onClose}
              className="p-2 hover:bg-gray-100 rounded-full"
            >
              <FaTimes className="h-5 w-5 text-gray-500" />
            </button>
          </div>

          <p className="text-gray-600 mb-6">
            Choose a format to download your complete kiss history, messages,
            and milestones.
          </p>

          <div className="space-y-4 mb-8">
            {exportOptions.map((option) => (
              <div
                key={option.id}
                onClick={() => setSelectedFormat(option.id)}
                className={`p-4 border-2 rounded-xl cursor-pointer transition-all duration-300 ${
                  selectedFormat === option.id
                    ? `border-transparent bg-gradient-to-r ${option.color}`
                    : "border-gray-200 hover:border-gray-300"
                }`}
              >
                <div className="flex items-center space-x-4">
                  {option.icon}
                  <div className="flex-1">
                    <div
                      className={`font-semibold ${
                        selectedFormat === option.id
                          ? "text-white"
                          : "text-gray-800"
                      }`}
                    >
                      {option.name}
                    </div>
                    <div
                      className={`text-sm ${
                        selectedFormat === option.id
                          ? "text-white opacity-90"
                          : "text-gray-600"
                      }`}
                    >
                      {option.description}
                    </div>
                  </div>
                  {selectedFormat === option.id && (
                    <div className="h-6 w-6 rounded-full bg-white flex items-center justify-center">
                      <div
                        className={`h-3 w-3 rounded-full bg-gradient-to-r ${option.color}`}
                      />
                    </div>
                  )}
                </div>
              </div>
            ))}
          </div>

          <div className="bg-gray-50 rounded-xl p-4 mb-6">
            <h3 className="font-semibold text-gray-800 mb-2">
              What's included:
            </h3>
            <ul className="text-sm text-gray-600 space-y-1">
              <li>✓ All your kisses with reasons and moods</li>
              <li>✓ Complete message history with your partner</li>
              <li>✓ Milestones and achievements</li>
              <li>✓ User statistics and streaks</li>
              <li>✓ Beautiful summary and charts</li>
            </ul>
          </div>

          <div className="flex space-x-4">
            <button
              onClick={onClose}
              className="flex-1 py-3 px-6 border border-gray-300 text-gray-700 font-semibold rounded-xl hover:bg-gray-50 transition duration-300"
            >
              Cancel
            </button>
            <button
              onClick={handleExport}
              disabled={exporting}
              className="flex-1 py-3 px-6 bg-gradient-to-r from-green-500 to-emerald-500 text-white font-semibold rounded-xl hover:from-green-600 hover:to-emerald-600 transition duration-300 flex items-center justify-center space-x-2 disabled:opacity-50"
            >
              {exporting ? (
                <>
                  <div className="h-5 w-5 border-2 border-white border-t-transparent rounded-full animate-spin" />
                  <span>Exporting...</span>
                </>
              ) : (
                <>
                  <FaDownload />
                  <span>Export as {selectedFormat.toUpperCase()}</span>
                </>
              )}
            </button>
          </div>
        </div>
      </motion.div>
    </div>
  );
};

export default ExportModal;

import React, { useState } from "react";
import {
  FaDownload,
  FaFileExcel,
  FaFilePdf,
  FaFileAlt,
  FaChartBar,
  FaHistory,
  FaHeart,
  FaEnvelope,
  FaCalendar,
} from "react-icons/fa";
import { authService } from "../services/authService";

const ExportData = () => {
  const [exporting, setExporting] = useState(false);
  const user = authService.getCurrentUser();

  const handleExport = (format) => {
    setExporting(true);
    setTimeout(() => {
      alert(
        `Your data has been exported as ${format.toUpperCase()}! The download should start shortly.`
      );
      setExporting(false);
    }, 1500);
  };

  return (
    <div>
      <div className="page-header">
        <h1 className="page-title">Export Your Data</h1>
        <p className="page-subtitle">
          Download your complete love journey to cherish forever
        </p>
      </div>

      <div className="card mb-8">
        <div
          style={{
            display: "flex",
            alignItems: "center",
            marginBottom: "1.5rem",
          }}
        >
          <FaDownload
            style={{
              color: "#ef4444",
              fontSize: "1.5rem",
              marginRight: "0.75rem",
            }}
          />
          <h2 style={{ fontSize: "1.5rem", fontWeight: "bold" }}>
            What's Included
          </h2>
        </div>

        <div className="summary-grid">
          <div className="summary-item">
            <FaHeart
              style={{
                fontSize: "2rem",
                color: "#ef4444",
                marginBottom: "0.5rem",
              }}
            />
            <div className="summary-value">{user?.totalKisses || 0}</div>
            <div className="summary-label">Total Kisses</div>
          </div>

          <div className="summary-item">
            <FaHistory
              style={{
                fontSize: "2rem",
                color: "#3b82f6",
                marginBottom: "0.5rem",
              }}
            />
            <div className="summary-value">{user?.streakDays || 0}</div>
            <div className="summary-label">Current Streak</div>
          </div>

          <div className="summary-item">
            <FaEnvelope
              style={{
                fontSize: "2rem",
                color: "#8b5cf6",
                marginBottom: "0.5rem",
              }}
            />
            <div className="summary-value">25</div>
            <div className="summary-label">Messages</div>
          </div>

          <div className="summary-item">
            <FaCalendar
              style={{
                fontSize: "2rem",
                color: "#10b981",
                marginBottom: "0.5rem",
              }}
            />
            <div className="summary-value">4</div>
            <div className="summary-label">Milestones</div>
          </div>
        </div>
      </div>

      <div className="export-options">
        <div
          className="export-card excel"
          onClick={() => handleExport("excel")}
        >
          <FaFileExcel className="export-icon" />
          <div className="export-title">Excel Spreadsheet</div>
          <div className="export-description">
            Perfect for data analysis with multiple sheets containing all your
            data
          </div>
          <button
            className="btn"
            style={{ background: "white", color: "#059669" }}
            disabled={exporting}
          >
            {exporting ? "Exporting..." : "Download Excel"}
          </button>
        </div>

        <div className="export-card pdf" onClick={() => handleExport("pdf")}>
          <FaFilePdf className="export-icon" />
          <div className="export-title">PDF Report</div>
          <div className="export-description">
            Beautifully formatted printable report with summaries and romantic
            presentation
          </div>
          <button
            className="btn"
            style={{ background: "white", color: "#dc2626" }}
            disabled={exporting}
          >
            {exporting ? "Exporting..." : "Download PDF"}
          </button>
        </div>

        <div className="export-card json" onClick={() => handleExport("json")}>
          <FaFileAlt className="export-icon" />
          <div className="export-title">JSON Data</div>
          <div className="export-description">
            Raw data backup perfect for developers or importing into other
            applications
          </div>
          <button
            className="btn"
            style={{ background: "white", color: "#1d4ed8" }}
            disabled={exporting}
          >
            {exporting ? "Exporting..." : "Download JSON"}
          </button>
        </div>
      </div>

      <div className="card">
        <h3
          style={{
            fontSize: "1.25rem",
            fontWeight: "bold",
            marginBottom: "1rem",
          }}
        >
          Why Export Your Data?
        </h3>
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "1fr 1fr",
            gap: "2rem",
          }}
        >
          <div>
            <div
              style={{
                display: "flex",
                alignItems: "start",
                marginBottom: "1rem",
              }}
            >
              <div
                style={{
                  width: "24px",
                  height: "24px",
                  background: "#fef2f2",
                  color: "#ef4444",
                  borderRadius: "50%",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  marginRight: "0.75rem",
                  flexShrink: 0,
                }}
              >
                ✓
              </div>
              <div>
                <div style={{ fontWeight: "bold", marginBottom: "0.25rem" }}>
                  Romantic Keepsake
                </div>
                <div style={{ color: "#6b7280", fontSize: "0.875rem" }}>
                  Preserve your love story in a beautiful format to cherish
                  forever
                </div>
              </div>
            </div>

            <div style={{ display: "flex", alignItems: "start" }}>
              <div
                style={{
                  width: "24px",
                  height: "24px",
                  background: "#fef2f2",
                  color: "#ef4444",
                  borderRadius: "50%",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  marginRight: "0.75rem",
                  flexShrink: 0,
                }}
              >
                ✓
              </div>
              <div>
                <div style={{ fontWeight: "bold", marginBottom: "0.25rem" }}>
                  Data Backup
                </div>
                <div style={{ color: "#6b7280", fontSize: "0.875rem" }}>
                  Keep a secure backup of all your precious moments
                </div>
              </div>
            </div>
          </div>

          <div>
            <div
              style={{
                display: "flex",
                alignItems: "start",
                marginBottom: "1rem",
              }}
            >
              <div
                style={{
                  width: "24px",
                  height: "24px",
                  background: "#fef2f2",
                  color: "#ef4444",
                  borderRadius: "50%",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  marginRight: "0.75rem",
                  flexShrink: 0,
                }}
              >
                ✓
              </div>
              <div>
                <div style={{ fontWeight: "bold", marginBottom: "0.25rem" }}>
                  Share Your Story
                </div>
                <div style={{ color: "#6b7280", fontSize: "0.875rem" }}>
                  Share your love journey with friends and family
                </div>
              </div>
            </div>

            <div style={{ display: "flex", alignItems: "start" }}>
              <div
                style={{
                  width: "24px",
                  height: "24px",
                  background: "#fef2f2",
                  color: "#ef4444",
                  borderRadius: "50%",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  marginRight: "0.75rem",
                  flexShrink: 0,
                }}
              >
                ✓
              </div>
              <div>
                <div style={{ fontWeight: "bold", marginBottom: "0.25rem" }}>
                  Anniversary Gift
                </div>
                <div style={{ color: "#6b7280", fontSize: "0.875rem" }}>
                  Create a personalized anniversary gift for your partner
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ExportData;

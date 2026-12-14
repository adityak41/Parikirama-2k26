// components/Loading.jsx
import React from 'react';

const Loading = () => {
  return (
    <div style={{
      display: "flex",
      flexDirection: "column",
      alignItems: "center",
      justifyContent: "center",
      minHeight: "300px",
      width: "100%",
      // background: "linear-gradient(135deg, #667eea 0%, #764ba2 100%)",
      borderRadius: "12px",
      boxShadow: "0 10px 30px rgba(0,0,0,0.2)",
      padding: "20px",
      boxSizing: "border-box"
    }}>
      
      {/* Animations CSS */}
      <style jsx>{`
        @keyframes rotate {
          0% { transform: rotate(0deg); }
          100% { transform: rotate(360deg); }
        }
        
        @keyframes pulse {
          0%, 100% { transform: scale(1); opacity: 0.8; }
          50% { transform: scale(1.1); opacity: 1; }
        }
        
        @keyframes shimmer {
          0% { background-position: -200% 0; }
          100% { background-position: 200% 0; }
        }
        
        @keyframes bounce {
          0%, 100% { transform: translateY(0); }
          50% { transform: translateY(-10px); }
        }
        
        @keyframes progress {
          0% { left: -100%; }
          100% { left: 100%; }
        }
        
        .loader-ring {
          position: absolute;
          width: 100%;
          height: 100%;
          border: 4px solid transparent;
          border-top-color: #ffffff;
          border-right-color: #ffffff;
          border-radius: 50%;
          animation: rotate 1.5s linear infinite;
        }
        
        .loader-ring-inner {
          position: absolute;
          width: 70%;
          height: 70%;
          top: 15%;
          left: 15%;
          border: 4px solid transparent;
          border-bottom-color: #ffd700;
          border-left-color: #ffd700;
          border-radius: 50%;
          animation: rotate 1s linear infinite reverse;
        }
        
        .loader-dot {
          position: absolute;
          width: 12px;
          height: 12px;
          background: #ffd700;
          border-radius: 50%;
          top: 50%;
          left: 50%;
          transform: translate(-50%, -50%);
          animation: pulse 1.2s ease-in-out infinite;
          box-shadow: 0 0 20px #ffd700;
        }
        
        .dot {
          width: 8px;
          height: 8px;
          background: white;
          border-radius: 50%;
          opacity: 0.8;
        }
        
        .dot-1 { animation: bounce 1s ease-in-out infinite; }
        .dot-2 { animation: bounce 1s ease-in-out infinite 0.2s; }
        .dot-3 { animation: bounce 1s ease-in-out infinite 0.4s; }
        
        .progress-bar {
          position: relative;
          width: 100%;
          height: 100%;
          background: linear-gradient(90deg, #ffd700, #ffffff);
          animation: progress 1.5s ease-in-out infinite;
        }
      `}</style>

      {/* Animated Loader */}
      <div style={{
        position: "relative",
        width: "80px",
        height: "80px",
        marginBottom: "20px"
      }}>
        <div className="loader-ring"></div>
        <div className="loader-ring-inner"></div>
        <div className="loader-dot"></div>
      </div>

      {/* Stylish Text with Shimmer Effect */}
      <p style={{
        fontSize: "24px",
        fontWeight: "600",
        background: "linear-gradient(90deg, #ffffff, #ffd700, #ffffff)",
        backgroundSize: "200% auto",
        WebkitBackgroundClip: "text",
        WebkitTextFillColor: "transparent",
        backgroundClip: "text",
        animation: "shimmer 2s linear infinite",
        margin: "10px 0 5px 0",
        fontFamily: "'Poppins', Arial, sans-serif",
        textTransform: "uppercase",
        letterSpacing: "2px"
      }}>
        Loading Events
      </p>

      {/* Animated Dots */}
      <div style={{
        display: "flex",
        gap: "8px",
        marginTop: "10px"
      }}>
        <div className="dot dot-1"></div>
        <div className="dot dot-2"></div>
        <div className="dot dot-3"></div>
      </div>

      {/* Subtle Loading Message */}
      <p style={{
        color: "rgba(255,255,255,0.7)",
        fontSize: "14px",
        marginTop: "20px",
        fontFamily: "'Poppins', Arial, sans-serif",
        fontStyle: "italic"
      }}>
        Please wait while we fetch amazing events for you
      </p>

      {/* Progress Bar */}
      <div style={{
        width: "200px",
        height: "4px",
        background: "rgba(255,255,255,0.2)",
        borderRadius: "2px",
        marginTop: "15px",
        overflow: "hidden"
      }}>
        <div className="progress-bar"></div>
      </div>
    </div>
  );
};

export default Loading;
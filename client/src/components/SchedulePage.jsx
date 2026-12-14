import React from 'react';

const scheduleEvents = [
  { name: "IdeaThon", dept: "Computer Science & Engineering " },
  { name: "Battle of C", dept: "Computer Science & Engineering " },
  { name: "Project Presentation Competition", dept: "Electrical & Allied" },
  { name: "Paper Presentation Competition", dept: "Engineering Dept" },
  { name: "SHARK TANK", dept: "MBA" },
  { name: "Poster Presentation", dept: "Basic Sciences" },
  { name: "CADmenia", dept: "Civil Engineering" },
  { name: "Box Football", dept: "Computer Science & Engineering " }
  
];

const SchedulePage = () => {
  return (
    <>
      <style>{`
        /* --- GLOBAL & BACKGROUND --- */
        .sc-page {
          background: #020205;
          min-height: 100vh;
          color: #fff;
          font-family: 'Inter', sans-serif;
          padding: 140px 20px 100px;
          position: relative;
          overflow-x: hidden;
        }

        .cyber-bg {
          position: absolute;
          inset: 0;
          background: radial-gradient(circle at 50% 50%, rgba(249, 115, 22, 0.03) 0%, transparent 70%);
          z-index: 0;
        }

        .sc-container {
          max-width: 1100px;
          margin: 0 auto;
          position: relative;
          z-index: 10;
        }

        .sc-header {
          text-align: center;
          margin-bottom: 80px;
        }

        .sc-title {
          font-size: clamp(2.5rem, 7vw, 4.5rem);
          font-weight: 900;
          text-transform: uppercase;
          letter-spacing: -1px;
          margin: 0;
        }

        .sc-title span {
          background: linear-gradient(135deg, #f97316, #eab308);
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
          filter: drop-shadow(0 0 15px rgba(249, 115, 22, 0.3));
        }

        .sc-date-pill {
          display: inline-block;
          margin-top: 15px;
          background: rgba(249, 115, 22, 0.1);
          border: 1px solid rgba(249, 115, 22, 0.4);
          color: #f97316;
          padding: 8px 25px;
          border-radius: 5px;
          font-weight: 800;
          letter-spacing: 2px;
          backdrop-filter: blur(10px);
        }

        /* --- ZIG-ZAG TIMELINE LOGIC --- */
        .sc-timeline {
          position: relative;
          margin: 40px 0;
        }

        /* Central Vertical Line */
        .sc-timeline::after {
          content: '';
          position: absolute;
          width: 4px;
          background: rgba(255, 255, 255, 0.05);
          top: 0; bottom: 0;
          left: 50%;
          margin-left: -2px;
          border-radius: 2px;
        }

        .sc-item {
          padding: 10px 40px;
          position: relative;
          background-color: inherit;
          width: 50%;
          box-sizing: border-box;
          animation: slideUp 0.8s ease-out both;
        }

        /* The Dots on the timeline */
        .sc-item::after {
          content: '';
          position: absolute;
          width: 20px;
          height: 20px;
          right: -10px;
          background-color: #020205;
          border: 4px solid #f97316;
          top: 30px;
          border-radius: 50%;
          z-index: 1;
          box-shadow: 0 0 15px #f97316;
        }

        /* Left side items */
        .left-item { left: 0; text-align: right; }

        /* Right side items */
        .right-item { left: 50%; text-align: left; }

        .right-item::after { left: -10px; }

        /* --- CARD DESIGN (No Boxy Look) --- */
        .sc-card {
          padding: 25px 30px;
          background: rgba(255, 255, 255, 0.02);
          backdrop-filter: blur(10px);
          position: relative;
          border-radius: 5px;
          border: 1px solid rgba(255, 255, 255, 0.05);
          transition: 0.4s cubic-bezier(0.175, 0.885, 0.32, 1.275);
        }

        .sc-card:hover {
          background: rgba(249, 115, 22, 0.05);
          border-color: #f97316;
          transform: scale(1.05);
          box-shadow: 0 10px 30px rgba(0,0,0,0.5);
        }

        .sc-time {
          display: block;
          color: #f97316;
          font-weight: 900;
          font-size: 0.85rem;
          margin-bottom: 8px;
          letter-spacing: 1px;
        }

        .sc-name {
          font-size: 1.4rem;
          font-weight: 800;
          color: #fff;
          margin: 0 0 5px 0;
          text-transform: uppercase;
        }

        .sc-dept {
          color: #666;
          font-size: 0.85rem;
          font-weight: 600;
        }

        /* --- RESULTS SECTION --- */
        .results-node {
          width: 100% !important;
          left: 0 !important;
          text-align: center !important;
          padding: 40px 0;
        }

        .results-node::after {
          left: 50% !important;
          margin-left: -10px;
          border-color: #fff;
          box-shadow: 0 0 20px #fff;
        }

        .results-card {
          max-width: 500px;
          margin: 0 auto;
          background: linear-gradient(135deg, rgba(249, 115, 22, 0.2) 0%, rgba(10,10,15,0.9) 100%);
          border: 2px solid #f97316;
          box-shadow: 0 0 30px rgba(249, 115, 22, 0.2);
        }

        /* --- RESPONSIVE MOBILE --- */
        @media screen and (max-width: 768px) {
          .sc-timeline::after { left: 31px; }
          .sc-item {
            width: 100%;
            padding-left: 70px;
            padding-right: 25px;
            text-align: left !important;
          }
          .sc-item::after {
            left: 21px;
            right: auto;
          }
          .left-item, .right-item { left: 0; }
        }

        @keyframes slideUp {
          from { opacity: 0; transform: translateY(30px); }
          to { opacity: 1; transform: translateY(0); }
        }
      `}</style>

      <div className="sc-page">
        <div className="cyber-bg"></div>
        
        <div className="sc-container">
          <header className="sc-header">
            <h1 className="sc-title">War <span>Timeline</span></h1>
            <div className="sc-date-pill">24 MARCH • 09:30 AM - 4 PM</div>
          </header>

          <div className="sc-timeline">
            {scheduleEvents.map((item, index) => (
              <div 
                key={index} 
                className={`sc-item ${index % 2 === 0 ? 'left-item' : 'right-item'}`}
                style={{ animationDelay: `${index * 0.15}s` }}
              >
                <div className="sc-card">
                  <span className="sc-time">LIVE ARENA</span>
                  <h3 className="sc-name">{item.name}</h3>
                  <p className="sc-dept">{item.dept}</p>
                </div>
              </div>
            ))}

            {/* Results Declaration */}
            <div className="sc-item results-node" style={{ animationDelay: '1s' }}>
              <div className="sc-card results-card">
                <span className="sc-time" style={{color: '#fff'}}>04:30 PM ONWARDS</span>
                <h3 className="sc-name" style={{fontSize: '2rem'}}>🏆 Results Reveal</h3>
                <p className="sc-dept" style={{color: '#d4af37'}}>Champions of Parikrama 2K26</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default SchedulePage;
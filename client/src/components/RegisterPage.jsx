import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import API_BASE from "../config/apiBase";
import Loading from "../components/Loading";
import REGISTRATION_OPEN from "../config/registrationStatus";

// Images (Ensure paths are correct)
import algoImg from "../assets/cardsPhoto/c.png";
import aiImg from "../assets/cardsPhoto/cad.png";
import mernImg from "../assets/cardsPhoto/paper.png";
import secImg from "../assets/cardsPhoto/project.png";
import hackImg from "../assets/cardsPhoto/shark.png";
import poster from "../assets/cardsPhoto/poster.png";
import idea from "../assets/cardsPhoto/idea.png";
import foot from "../assets/cardsPhoto/foot.png";


const Icons = {
  ArrowRight: () => <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><line x1="5" y1="12" x2="19" y2="12"></line><polyline points="12 5 19 12 12 19"></polyline></svg>,
};

export default function RegisterPage() {
  const navigate = useNavigate();
  const [events, setEvents] = useState([]);
  const [loading, setLoading] = useState(true);

  const imageMap = {
 "rune-of-algorithms": hackImg,
     "mern-longship": mernImg,
     "shield-wall-defense": secImg,
     "Rune of Algorithms":algoImg,
    "Draft. Design. Dominate":aiImg,
   "Posterize Your Ideas":poster,
      "IdeaThon":idea,
      "Box Football":foot
   
  };

  useEffect(()=>{
  window.scrollTo(0,0);
},[])

  useEffect(() => {
    // API Fetch Logic
    axios.get(`${API_BASE}/api/events`)
      .then((res) => {
        setEvents(res.data);
        setLoading(false);
      })
      .catch((err) => {
        console.log(err);
        setLoading(false);
      });
  }, []);

  if (loading) return <div style={{ background: "#050508", height: "100vh", display: "flex", justifyContent: "center", alignItems: "center" }}><Loading /></div>;

  return (
    <>
      <style>{`
        .rl-page {
          background: #050508;
          min-height: 100vh;
          color: #fff;
          font-family: 'Inter', sans-serif;
          padding: 120px 5% 80px; 
        }

        .rl-container {
          max-width: 1400px;
          margin: 0 auto;
        }

        .rl-header { text-align: center; margin-bottom: 60px; }
        .rl-title { font-size: clamp(2rem, 5vw, 3.5rem); font-weight: 900; text-transform: uppercase; letter-spacing: 2px; }
        .rl-title span { background: linear-gradient(135deg, #f97316, #eab308); -webkit-background-clip: text; -webkit-text-fill-color: transparent; }

        /* --- 3-COLUMN RESPONSIVE GRID --- */
        .rl-grid {
          display: grid;
          grid-template-columns: repeat(3, 1fr); /* Default 3 for Laptop */
          gap: 30px;
        }

        @media (max-width: 1100px) { .rl-grid { grid-template-columns: repeat(2, 1fr); } } /* 2 for Tablet */
        @media (max-width: 700px) { .rl-grid { grid-template-columns: 1fr; } } /* 1 for Mobile */

        /* --- GLASSMORPHISM EVENT CARD --- */
        .event-card {
          position: relative;
          border-radius: 5px; /* Exact 5px radius */
          overflow: hidden;
          aspect-ratio: 16/9; /* Horizontal ratio 16:9 */
          cursor: pointer;
          background: #111;
          box-shadow: 0 10px 30px rgba(0,0,0,0.5);
          transition: transform 0.4s ease;
          border: 1px solid rgba(255, 255, 255, 0.05);
        }

        .event-img {
          width: 100%;
          height: 100%;
          object-fit: cover;
          border-radius: 5px;
          transition: transform 0.6s cubic-bezier(0.25, 1, 0.5, 1);
        }

        /* --- INFO ROLL-OVER (HIDDEN BY DEFAULT) --- */
        .event-overlay {
          position: absolute;
          inset: 0;
          background: linear-gradient(to top, rgba(0,0,0,0.95) 0%, rgba(0,0,0,0.4) 100%);
          display: flex;
          flex-direction: column;
          justify-content: flex-end;
          padding: 25px;
          opacity: 0; /* Only visible on hover */
          visibility: hidden;
          transition: all 0.4s ease;
          z-index: 2;
        }

        /* Hover Reveal Effects */
        .event-card:hover .event-overlay {
          opacity: 1;
          visibility: visible;
        }

        .event-card:hover .event-img {
          transform: scale(1.1);
        }

        .event-title {
          font-size: 1.5rem;
          font-weight: 900;
          margin-bottom: 8px;
          text-transform: uppercase;
          color: #fff;
          transform: translateY(20px);
          transition: transform 0.4s ease;
        }

        .event-meta {
          display: flex;
          gap: 15px;
          color: #f97316;
          font-weight: 700;
          font-size: 0.9rem;
          transform: translateY(20px);
          transition: transform 0.4s ease 0.1s;
        }

        .event-card:hover .event-title,
        .event-card:hover .event-meta {
          transform: translateY(0);
        }

        /* --- CENTER ACTION TRIGGER --- */
        .center-trigger {
          position: absolute;
          top: 50%;
          left: 50%;
          transform: translate(-50%, -50%) scale(0.5);
          background: rgba(249, 115, 22, 0.9);
          color: #000;
          width: 60px;
          height: 60px;
          border-radius: 50%;
          display: flex;
          align-items: center;
          justify-content: center;
          opacity: 0;
          transition: all 0.4s cubic-bezier(0.175, 0.885, 0.32, 1.275);
          z-index: 3;
          box-shadow: 0 0 30px rgba(249, 115, 22, 0.4);
        }

        .event-card:hover .center-trigger {
          opacity: 1;
          transform: translate(-50%, -50%) scale(1);
        }
      `}</style>

      <div className="rl-page">
        <div className="rl-container">
          <header className="rl-header">
            <h1 className="rl-title">Choose Your <span>Battle</span></h1>
            <p style={{color: "#71717a", marginTop: "10px"}}>
              {REGISTRATION_OPEN
                ? "Select an event to view full details and proceed to registration."
                : "Registrations are closed right now. You can still explore event details."}
            </p>
          </header>

          <div className="rl-grid">
            {events.map((event) => {
              const imgSrc = imageMap[event.slug] || hackImg;
              return (
                <div 
                  key={event._id} 
                  className="event-card"
                  onClick={() => navigate(`/event/${event.slug}`)} // Direct navigation to detail page
                >
                  <img src={imgSrc} alt={event.title} className="event-img" />
                  
                  {/* Center Play Button Icon */}
                  <div className="center-trigger">
                    <Icons.ArrowRight />
                  </div>

                  <div className="event-overlay">
                    <h3 className="event-title">{event.title}</h3>
                    <div className="event-meta">
                      <span>₹{event.fee} Entry</span>
                      {/* <span>•</span> */}
                      {/* <span>{event.teamSize || "Single / Team"}</span> */}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </>
  );
}
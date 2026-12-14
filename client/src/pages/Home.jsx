


// import { useEffect, useState } from "react";
// import axios from "axios";
// import { useNavigate } from "react-router-dom";
// import API_BASE from "../config/apiBase";

// import Countdown from "../components/Countdown";

// // Event card images
// import algoImg from "../assets/cardsPhoto/c.png";
// import aiImg from "../assets/cardsPhoto/cad.png";
// import mernImg from "../assets/cardsPhoto/paper.png";
// import secImg from "../assets/cardsPhoto/project.png";
// import hackImg from "../assets/cardsPhoto/shark.png";

// export default function Home() {
//   const [events, setEvents] = useState([]);
//   const navigate = useNavigate();

//   useEffect(() => {
//     axios
//       .get(`${API_BASE}/api/events`)
//       .then((res) => setEvents(res.data))
//       .catch((err) => console.log(err));
//   }, []);

//   // Map event slug to card image
//   const imageMap = {
//     "rune-of-algorithms": algoImg,
//     "odins-vision": aiImg,
//     "mern-longship": mernImg,
//     "shield-wall-defense": secImg,
//     "valhalla-hackathon": hackImg,
//   };

//   const scrollToEvents = () => {
//     const section = document.getElementById("events-section");
//     if (section) {
//       section.scrollIntoView({ behavior: "smooth" });
//     }
//   };

//   return (
//     <div className="page">
//       <div className="background-overlay" />

//       <div className="content-layer">
//         <header className="hero">
//           <div className="hero-overlay"></div>

//           <div className="hero-content">
//             <span className="top-badge">परिक्रमा</span>

//             <h1 className="main-title">
//               PARIKRAMA <br />
//               <span className="year">2K26</span>
//             </h1>

//             <div className="registration-pill">
//               <span className="dot"></span>
//               REGISTRATION OPEN
//             </div>

//             <div className="date-wrapper">
//               <div className="line"></div>

//               <p className="event-date">
//                 MARCH 6–7 • SANJEEVAN GROUP OF INSTITUTIONS, PANHALA
//               </p>

//               <div className="line"></div>
//             </div>

//             <div className="hero-buttons">
//               <button
//                 className="primary-btn"
//                 type="button"
//                 onClick={scrollToEvents}
//               >
//                 REGISTER NOW
//               </button>
//               <button
//                 className="secondary-btn"
//                 type="button"
//                 onClick={scrollToEvents}
//               >
//                 EXPLORE EVENTS
//               </button>
//             </div>
//           </div>
//         </header>

//         <Countdown />

//         <main
//           id="events-section"
//           className="container cards-grid"
//         >
//           {events.map((event) => {
//             const imgSrc = imageMap[event.slug] || hackImg;

//             return (
//               <div
//                 key={event._id}
//                 className="card"
//                 role="button"
//                 tabIndex={0}
//                 onClick={() => navigate(`/events/${event.slug}`)}
//                 onKeyDown={(e) => {
//                   if (e.key === "Enter" || e.key === " ") {
//                     navigate(`/events/${event.slug}`);
//                   }
//                 }}
//               >
//                 <img
//                   src={imgSrc}
//                   alt={event.title}
//                   className="card__img"
//                 />

//                 <h3>{event.title}</h3>
//                 <p className="card__meta">Entry Fee: ₹{event.fee}</p>

//                 <button className="btn" type="button">
//                   View Details
//                 </button>
//               </div>
//             );
//           })}
//         </main>

//         {/* 🔥 Grand Highlights Section */}
//         <section className="grand-highlights container">
//           <h2 className="highlight-title">Why You Should Participate?</h2>

//           <div className="highlight-wrapper">
//             <div className="highlight-card prize-card">
//               <div className="icon">🏆</div>
//               <h3>₹1,00,000 Prize Pool</h3>
//               <p>
//                 Compete with the best minds and win exciting cash prizes worth
//                 one lakh.
//               </p>
//             </div>

//             <div className="highlight-card certificate-card">
//               <div className="icon">🎖️</div>
//               <h3>Certificate for All Participants</h3>
//               <p>Every participant will receive an official participation certificate.</p>
//             </div>
//           </div>
//         </section>
//       </div>
//     </div>
//   );
// }




// render and railway ke liye 



import { useEffect, useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import API_BASE from "../config/apiBase";
import Countdown from "../components/Countdown";
import { Link } from "react-router-dom";

import Highlights from "../components/Highlights";
import Loading from "../components/Loading";
import REGISTRATION_OPEN from "../config/registrationStatus";

import "./events.css";
import fire from "../assets/fire.png";
// Event card images
import algoImg from "../assets/cardsPhoto/c.png";
import aiImg from "../assets/cardsPhoto/cad.png";
import mernImg from "../assets/cardsPhoto/paper.png";
import secImg from "../assets/cardsPhoto/project.png";
import hackImg from "../assets/cardsPhoto/shark.png";
import poster from "../assets/cardsPhoto/poster.png";
import idea from "../assets/cardsPhoto/idea.png";
import foot from "../assets/cardsPhoto/foot.png";


export default function Home() {
  const [events, setEvents] = useState([]); // MUST be array
  const navigate = useNavigate();

  useEffect(() => {
    const fetchEvents = async () => {
      try {
        const res = await axios.get(`${API_BASE}/api/events`);
        console.log("API Response:", res.data);

        const data = res.data;

        // Universal safe handling (Render + Railway safe)
        if (Array.isArray(data)) {
          setEvents(data);
        } else if (Array.isArray(data.events)) {
          setEvents(data.events);
        } else if (Array.isArray(data.data)) {
          setEvents(data.data);
        } else {
          setEvents([]);
        }

      } catch (err) {
        console.error("API Error:", err);
        setEvents([]); // prevent crash
      }
    };

    fetchEvents();
  }, []);

  // Map event slug to card image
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



  const scrollToEvents = () => {
    const section = document.getElementById("events-section");
    if (section) {
      section.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <div className="page">
      <div className="background-overlay" />

      <div className="content-layer">
        <header className="hero">
          <div className="hero-overlay"></div>

          <div className="hero-content">
            <span className="top-badge">परिक्रमा</span>

            <h1 className="main-title">
              PARIKRAMAA<br />
              <span className="year">2K26</span>
            </h1>

            <div className="registration-pill">
              <span className="dot"></span>
              {REGISTRATION_OPEN ? "REGISTRATION OPEN" : "REGISTRATION CLOSED"}
            </div>

            <div className="date-wrapper">
              <div className="line"></div>

              <p className="event-date">
                MARCH 24 • SANJEEVAN GROUP OF INSTITUTIONS, PANHALA
              </p>

              <div className="line"></div>
            </div>

            <div className="hero-buttons">
              <button
  className="primary-btn"
  type="button"
  onClick={() => (REGISTRATION_OPEN ? navigate("/register") : null)}
  disabled={!REGISTRATION_OPEN}
  title={!REGISTRATION_OPEN ? "Registrations are closed" : ""}
>
  {REGISTRATION_OPEN ? "REGISTER NOW" : "REGISTRATION CLOSED"}
</button>
              <button
                className="secondary-btn"
                type="button"
                onClick={scrollToEvents}
              >
                EXPLORE EVENTS
              </button>
            </div>
          </div>
        </header>

        <Countdown />
        
<main id="events-section" className="container cards-grid">
  {/* Add royal orbs for background */}
  <div className="royal-orb orb-1"></div>
  <div className="royal-orb orb-2"></div>

  {Array.isArray(events) && events.length > 0 ? (
    events.map((event, index) => {
      const imgSrc = imageMap[event.slug] || hackImg;

      return (
        <div
          key={event._id}
          className="card"
          role="button"
          tabIndex={0}
          onClick={() => navigate(`/event/${event.slug}`)}
          onKeyDown={(e) => {
            if (e.key === "Enter" || e.key === " ") {
              navigate(`/events/${event.slug}`);
            }
          }}
        >
          {/* Royal Seal Badge */}
          {/* <div className="royal-seal"> </div> */}
          <div className="royal-seal">
  <img src={fire} alt="fire" className="seal-icon" />
</div>
          
          {/* Shine Effect */}
          <div className="shine-effect"></div>
          
          {/* Event Number */}
          <div className="event-number">{String(index + 1).padStart(2, '0')}</div>

          <img
            src={imgSrc}
            alt={event.title}
            className="card__img"
          />

          <h3>{event.title}</h3>
          <p className="card__meta">Entry Fee: ₹{event.fee}</p>

          <button className="btn" type="button">
            View Details
          </button>
        </div>
      );
    })
  ) : (
    <div className="loading-wrapper">
      <Loading />
    </div>
  )}
</main> 

        {/* <section className="grand-highlights container">
          <h2 className="highlight-title">Why You Should Participate?</h2>

          <div className="highlight-wrapper">
            <div className="highlight-card prize-card">
              <div className="icon">🏆</div>
              <h3>₹1,00,000 Prize Pool</h3>
              <p>
                Compete with the best minds and win exciting cash prizes worth
                one lakh.
              </p>
            </div>

            <div className="highlight-card certificate-card">
              <div className="icon">🎖️</div>
              <h3>Certificate for All Participants</h3>
              <p>
                Every participant will receive an official participation certificate.
              </p>
            </div>
          </div>
        </section> */}
         <Highlights />
      </div>
    </div>
  );
}
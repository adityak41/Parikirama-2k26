// import { useParams, useNavigate } from "react-router-dom";
// import axios from "axios";
// import { useEffect, useState } from "react";
// import API_BASE from "../config/apiBase";

// import "../eventdetails.css";
// import algoImg from "../assets/cardsPhoto/c.png";
// import aiImg from "../assets/cardsPhoto/cad.png";
// import mernImg from "../assets/cardsPhoto/paper.png";
// import secImg from "../assets/cardsPhoto/project.png";
// import hackImg from "../assets/cardsPhoto/shark.png";

// import Loading from "../components/Loading";


// export default function EventDetail() {
//   const { slug } = useParams();
//   const navigate = useNavigate();
//   const [event, setEvent] = useState(null);

//   const imageMap = {
//     "rune-of-algorithms": algoImg,
//     "odins-vision": aiImg,
//     "mern-longship": mernImg,
//     "shield-wall-defense": secImg,
//     "valhalla-hackathon": hackImg,
//   };

//   useEffect(() => {
//     axios
//       .get(`${API_BASE}/api/events/${slug}`)
//       .then((res) => setEvent(res.data))
//       .catch((err) => console.log(err));
//   }, [slug]);

//   if (!event) {
//     return (
//       // <div className="page">
//       //   <div className="background-overlay" />
//       //   <div className="content-layer container">Loading...</div>
//       // </div>
//       <Loading />
//     );
//   }

//   const bannerImg = imageMap[event.slug] || hackImg;

//   const schedule = event.schedule || event.date;
//   const duration = event.duration || event.time;
//   const location = event.location || event.venue;
//   const teamSize = event.teamSize;

//   const department =
//     typeof event.departmentName === "string" && event.departmentName.trim()
//       ? event.departmentName
//       : null;

//   const faculty =
//     event.facultyCoordinator && (event.facultyCoordinator.name || event.facultyCoordinator.phone)
//       ? event.facultyCoordinator
//       : null;

//   const student =
//     event.studentCoordinator && (event.studentCoordinator.name || event.studentCoordinator.phone)
//       ? event.studentCoordinator
//       : null;

//   const coordinators =
//     Array.isArray(event.coordinators) && event.coordinators.length > 0
//       ? event.coordinators
//       : null;

//   return (
//     <div className="page">
//       <div className="background-overlay" />
//       <div className="content-layer">
//         <div className="event-page-header">
//           <div className="event-banner">
//             <img
//               src={bannerImg}
//               alt={event.title}
//               className="event-banner__img"
//             />
//             <div className="event-banner__overlay" />

//             <div className="event-banner__content container">
//               <h1 className="event-banner__title">{event.title}</h1>
//               {event.tagline && (
//                 <p className="event-banner__tagline">{event.tagline}</p>
//               )}

//               <div className="event-banner__meta">
//                 {schedule && (
//                   <span className="chip">
//                     <span className="chip__icon">📅</span>
//                     {schedule}
//                   </span>
//                 )}
//                 {duration && (
//                   <span className="chip">
//                     <span className="chip__icon">⏱️</span>
//                     {duration}
//                   </span>
//                 )}
//                 {location && (
//                   <span className="chip">
//                     <span className="chip__icon">📍</span>
//                     {location}
//                   </span>
//                 )}
//               </div>
//             </div>
//           </div>
//         </div>

//         <div className="content-layer container">
//           <div className="event-layout">
//             <section className="event-main">
//               <h2 className="section-title">About the Event</h2>
//               <p className="event-main__description">{event.description}</p>

//               <section className="event-rewards">
//                 <h2 className="section-title">Rewards</h2>

//                 <div className="event-rewards__grid">
//                   <div className="reward-card">
//                     <div className="reward-card__icon">🏆</div>
//                     <h3 className="reward-card__title">Assured Prize</h3>
//                     <p className="reward-card__subtitle">Cash Prizes</p>
//                     <p className="reward-card__text">For Winners</p>
//                   </div>

//                   <div className="reward-card">
//                     <div className="reward-card__icon">🎖️</div>
//                     <h3 className="reward-card__title">Certificates</h3>
//                     <p className="reward-card__subtitle">For All Participants</p>
//                     <p className="reward-card__text">Official Recognition</p>
//                   </div>
//                 </div>
//               </section>

//               {event.rules &&
//                 Array.isArray(event.rules) &&
//                 event.rules.length > 0 && (
//                   <section className="event-section">
//                     <h2 className="section-title">Rules &amp; Guidelines</h2>
//                     <ul className="event-rules">
//                       {event.rules.map((rule, idx) => (
//                         <li key={idx}>{rule}</li>
//                       ))}
//                     </ul>
//                   </section>
//                 )}
//             </section>

//             <aside className="event-sidebar">
//               <div className="event-sidebar__card">
//                 <h2 className="section-title small">Event Details</h2>

//                 {department && (
//                   <div className="event-detail-row">
//                     <span className="event-detail-row__icon">🏛️</span>
//                     <div>
//                       <div className="event-detail-row__label">Department</div>
//                       <div className="event-detail-row__value">{department}</div>
//                     </div>
//                   </div>
//                 )}

//                 {schedule && (
//                   <div className="event-detail-row">
//                     <span className="event-detail-row__icon">📅</span>
//                     <div>
//                       <div className="event-detail-row__label">Schedule</div>
//                       <div className="event-detail-row__value">{schedule}</div>
//                     </div>
//                   </div>
//                 )}

//                 {duration && (
//                   <div className="event-detail-row">
//                     <span className="event-detail-row__icon">⏱️</span>
//                     <div>
//                       <div className="event-detail-row__label">Duration</div>
//                       <div className="event-detail-row__value">{duration}</div>
//                     </div>
//                   </div>
//                 )}

//                 {location && (
//                   <div className="event-detail-row">
//                     <span className="event-detail-row__icon">📍</span>
//                     <div>
//                       <div className="event-detail-row__label">Location</div>
//                       <div className="event-detail-row__value">{location}</div>
//                     </div>
//                   </div>
//                 )}

//                 <div className="event-detail-row">
//                   <span className="event-detail-row__icon">💰</span>
//                   <div>
//                     <div className="event-detail-row__label">Entry Fee</div>
//                     <div className="event-detail-row__value">
//                       ₹{event.fee} per head
//                     </div>
//                   </div>
//                 </div>

//                 {teamSize && (
//                   <div className="event-detail-row">
//                     <span className="event-detail-row__icon">👥</span>
//                     <div>
//                       <div className="event-detail-row__label">Team Size</div>
//                       <div className="event-detail-row__value">{teamSize}</div>
//                     </div>
//                   </div>
//                 )}
//               </div>

//               <div className="event-sidebar__card">
//                 <h2 className="section-title small">Coordinators</h2>

//                 {faculty || student ? (
//                   <div className="event-coordinators">
//                     {faculty && (
//                       <div className="coordinator">
//                         <span className="event-detail-row__icon">🎓</span>
//                         <div>
//                           <div className="event-detail-row__label">
//                             Faculty Co-ordinator
//                           </div>
//                           {faculty.name && (
//                             <div className="event-detail-row__value">
//                               {faculty.name}
//                             </div>
//                           )}
//                           {faculty.phone && (
//                             <div className="event-detail-row__label">
//                               {faculty.phone}
//                             </div>
//                           )}
//                         </div>
//                       </div>
//                     )}

//                     {student && (
//                       <div className="coordinator">
//                         <span className="event-detail-row__icon">👤</span>
//                         <div>
//                           <div className="event-detail-row__label">
//                             Student Co-ordinator
//                           </div>
//                           {student.name && (
//                             <div className="event-detail-row__value">
//                               {student.name}
//                             </div>
//                           )}
//                           {student.phone && (
//                             <div className="event-detail-row__label">
//                               {student.phone}
//                             </div>
//                           )}
//                         </div>
//                       </div>
//                     )}
//                   </div>
//                 ) : coordinators ? (
//                   <div className="event-coordinators">
//                     {coordinators.map((c, idx) => (
//                       <div className="coordinator" key={idx}>
//                         <span className="event-detail-row__icon">👤</span>
//                         <div>
//                           <div className="event-detail-row__value">
//                             {c.name}
//                           </div>
//                           {c.phone && (
//                             <div className="event-detail-row__label">
//                               {c.phone}
//                             </div>
//                           )}
//                         </div>
//                       </div>
//                     ))}
//                   </div>
//                 ) : (
//                   event.contact && (
//                     <p className="event-detail-row__value">{event.contact}</p>
//                   )
//                 )}
//               </div>

//               <div className="event-sidebar__card event-sidebar__cta">
//                 <button
//                   type="button"
//                   className="btn-primary event-sidebar__register-btn"
//                   onClick={() => navigate(`/register/${slug}`)}
//                 >
//                   Register Now
//                 </button>
//                 <p className="event-sidebar__note">
//                   Limited slots available. Register early!
//                 </p>
//               </div>
//             </aside>
//           </div>
//         </div>
//       </div>
//     </div>
//   );
// }




import { useParams, useNavigate } from "react-router-dom";
import axios from "axios";
import { useEffect, useState } from "react";
import API_BASE from "../config/apiBase";

// import "../eventdetails.css";
import algoImg from "../assets/cardsPhoto/c.png";
import aiImg from "../assets/cardsPhoto/cad.png";
import mernImg from "../assets/cardsPhoto/paper.png";
import secImg from "../assets/cardsPhoto/project.png";
import hackImg from "../assets/cardsPhoto/shark.png";
import poster from "../assets/cardsPhoto/poster.png";
import idea from "../assets/cardsPhoto/idea.png";
import foot from "../assets/cardsPhoto/foot.png";


import Loading from "../components/Loading";
import REGISTRATION_OPEN from "../config/registrationStatus";

// --- SVG Icons Helper (No emojis, fully professional) ---
const Icons = {
  Calendar: () => <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="3" y="4" width="18" height="18" rx="2" ry="2"></rect><line x1="16" y1="2" x2="16" y2="6"></line><line x1="8" y1="2" x2="8" y2="6"></line><line x1="3" y1="10" x2="21" y2="10"></line></svg>,
  Clock: () => <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10"></circle><polyline points="12 6 12 12 16 14"></polyline></svg>,
  MapPin: () => <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"></path><circle cx="12" cy="10" r="3"></circle></svg>,
  Rupee: () => <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M6 3h12M6 8h12M6 13l8.5 8M6 13h3c3.31 0 6-2.69 6-6s-2.69-6-6-6H6"/></svg>,
  Users: () => <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"></path><circle cx="9" cy="7" r="4"></circle><path d="M23 21v-2a4 4 0 0 0-3-3.87"></path><path d="M16 3.13a4 4 0 0 1 0 7.75"></path></svg>,
  Trophy: () => <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="#f97316" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M6 9H4.5a2.5 2.5 0 0 1 0-5H6"></path><path d="M18 9h1.5a2.5 2.5 0 0 0 0-5H18"></path><path d="M4 22h16"></path><path d="M10 14.66V17c0 .55-.47.98-.97 1.21C7.85 18.75 7 20.24 7 22"></path><path d="M14 14.66V17c0 .55.47.98.97 1.21C16.15 18.75 17 20.24 17 22"></path><path d="M18 2H6v7a6 6 0 0 0 12 0V2z"></path></svg>,
  Medal: () => <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="#eab308" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="8" r="7"></circle><polyline points="8.21 13.89 7 23 12 20 17 23 15.79 13.88"></polyline></svg>,
  Bank: () => <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="2" y="20" width="20" height="2"></rect><rect x="2" y="2" width="20" height="4"></rect><path d="M6 6v14"></path><path d="M10 6v14"></path><path d="M14 6v14"></path><path d="M18 6v14"></path></svg>,
  User: () => <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"></path><circle cx="12" cy="7" r="4"></circle></svg>,
};

export default function EventDetail() {
  const { slug } = useParams();
  const navigate = useNavigate();
  const [event, setEvent] = useState(null);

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

  useEffect(() => {
    axios
      .get(`${API_BASE}/api/events/${slug}`)
      .then((res) => setEvent(res.data))
      .catch((err) => console.log(err));
  }, [slug]);

  if (!event) {
    return <Loading />;
  }

  const bannerImg = imageMap[event.slug] || hackImg;
  const schedule = event.schedule || event.date;
  const duration = event.duration || event.time;
  const location = event.location || event.venue;
  const teamSize = event.teamSize;

  const department =
    typeof event.departmentName === "string" && event.departmentName.trim()
      ? event.departmentName
      : null;

  const faculty =
    event.facultyCoordinator && (event.facultyCoordinator.name || event.facultyCoordinator.phone)
      ? event.facultyCoordinator
      : null;

  const student =
    event.studentCoordinator && (event.studentCoordinator.name || event.studentCoordinator.phone)
      ? event.studentCoordinator
      : null;

  const coordinators =
    Array.isArray(event.coordinators) && event.coordinators.length > 0
      ? event.coordinators
      : null;

  // --- STYLING OBJECTS ---
  const styles = {
    page: {
      backgroundColor: "#0a0a0a",
      minHeight: "100vh",
      color: "#e5e5e5",
      fontFamily: "'Montserrat', 'Inter', system-ui, sans-serif",
      paddingBottom: "80px",
    },
    bannerWrapper: {
      position: "relative",
      width: "100%",
      height: "75vh",
      minHeight: "500px",
      display: "flex",
      alignItems: "flex-end",
      justifyContent: "center",
      overflow: "hidden",
    },
    bannerImg: {
      position: "absolute",
      top: 0,
      left: 0,
      width: "100%",
      height: "100%",
      objectFit: "cover",
      zIndex: 0,
    },
    bannerOverlay: {
      position: "absolute",
      bottom: 0,
      left: 0,
      width: "100%",
      height: "60%",
      background: "linear-gradient(to top, rgba(10, 10, 10, 1) 0%, rgba(10, 10, 10, 0.8) 40%, rgba(10, 10, 10, 0) 100%)",
      zIndex: 1,
    },
    bannerContent: {
      position: "relative",
      zIndex: 2,
      width: "100%",
      maxWidth: "1200px",
      padding: "0 20px 40px 20px",
      display: "flex",
      flexDirection: "column",
      gap: "12px",
    },
    title: {
      fontSize: "clamp(2.5rem, 7vw, 5rem)",
      fontWeight: "900",
      margin: 0,
      lineHeight: 1.1,
      background: "linear-gradient(90deg, #f97316 0%, #eab308 100%)",
      WebkitBackgroundClip: "text",
      WebkitTextFillColor: "transparent",
      textTransform: "uppercase",
      letterSpacing: "2px",
    },
    tagline: {
      fontSize: "clamp(1.1rem, 2.5vw, 1.5rem)",
      color: "#d4d4d8",
      margin: 0,
      fontWeight: "400",
      letterSpacing: "1px",
    },
    chipsContainer: {
      display: "flex",
      flexWrap: "wrap",
      gap: "24px",
      marginTop: "16px",
    },
    chip: {
      display: "flex",
      alignItems: "center",
      gap: "8px",
      color: "#f5f5f5",
      fontSize: "1.05rem",
      fontWeight: "500",
      letterSpacing: "0.5px",
    },
    chipIcon: {
      color: "#f97316",
      display: "flex",
    },
    container: {
      maxWidth: "1200px",
      margin: "0 auto",
      padding: "0 20px",
    },
    layout: {
      display: "flex",
      flexWrap: "wrap",
      gap: "60px",
      marginTop: "60px",
    },
    mainContent: {
      flex: "1 1 60%",
      minWidth: "300px",
    },
    sidebar: {
      flex: "1 1 30%",
      minWidth: "300px",
      display: "flex",
      flexDirection: "column",
      gap: "40px",
    },
    sectionTitle: {
      fontSize: "1.8rem",
      color: "#ffffff",
      marginBottom: "20px",
      fontWeight: "700",
      display: "flex",
      alignItems: "center",
      gap: "10px",
    },
    titleAccent: {
      width: "40px",
      height: "3px",
      background: "linear-gradient(90deg, #f97316, #eab308)",
      borderRadius: "2px",
    },
    description: {
      fontSize: "1.1rem",
      lineHeight: "1.8",
      color: "#a1a1aa",
      marginBottom: "50px",
      fontWeight: "400",
    },
    rewardGrid: {
      display: "grid",
      gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))",
      gap: "30px",
      marginBottom: "50px",
    },
    rewardItem: {
      display: "flex",
      flexDirection: "column",
      gap: "10px",
      paddingLeft: "20px",
      borderLeft: "2px solid #27272a",
    },
    rewardLabel: {
      color: "#ffffff",
      fontSize: "1.2rem",
      fontWeight: "600",
    },
    rewardSub: {
      color: "#f97316",
      fontWeight: "500",
    },
    rulesList: {
      color: "#a1a1aa",
      fontSize: "1.05rem",
      lineHeight: "1.9",
      paddingLeft: "20px",
      listStyleType: "square",
    },
    sidebarSection: {
      paddingLeft: "24px",
      borderLeft: "2px solid #27272a",
      display: "flex",
      flexDirection: "column",
      gap: "24px",
    },
    detailRow: {
      display: "flex",
      alignItems: "flex-start",
      gap: "16px",
    },
    detailIconWrapper: {
      color: "#eab308",
      paddingTop: "4px",
    },
    detailLabel: {
      fontSize: "0.85rem",
      color: "#71717a",
      textTransform: "uppercase",
      letterSpacing: "1.5px",
      marginBottom: "4px",
      fontWeight: "600",
    },
    detailValue: {
      fontSize: "1.1rem",
      color: "#f4f4f5",
      fontWeight: "500",
    },
    phoneLink: {
      display: "block",
      color: "#a1a1aa",
      marginTop: "4px",
      fontSize: "0.95rem",
      textDecoration: "none",
      transition: "all 0.3s ease",
      cursor: "pointer",
    },
    btn: {
      width: "100%",
      padding: "20px",
      borderRadius: "8px",
      background: "linear-gradient(135deg, #f97316 0%, #eab308 100%)",
      color: "#000000",
      border: "none",
      fontSize: "1.1rem",
      fontWeight: "800",
      cursor: "pointer",
      transition: "all 0.3s ease",
      textTransform: "uppercase",
      letterSpacing: "2px",
      marginTop: "10px",
    },
    noteText: {
      textAlign: "center",
      color: "#a1a1aa",
      fontSize: "0.9rem",
      marginTop: "16px",
    }
  };

  return (
    <div style={styles.page}>
      
      {/* --- BANNER SECTION --- */}
      <div style={styles.bannerWrapper}>
        <img src={bannerImg} alt={event.title} style={styles.bannerImg} />
        <div style={styles.bannerOverlay} />
        
        <div style={styles.bannerContent}>
          <h1 style={styles.title}>{event.title}</h1>
          {event.tagline && (
            <p style={styles.tagline}>{event.tagline}</p>
          )}

          <div style={styles.chipsContainer}>
            {schedule && (
              <span style={styles.chip}>
                <span style={styles.chipIcon}><Icons.Calendar /></span> {schedule}
              </span>
            )}
            {duration && (
              <span style={styles.chip}>
                <span style={styles.chipIcon}><Icons.Clock /></span> {duration}
              </span>
            )}
            {location && (
              <span style={styles.chip}>
                <span style={styles.chipIcon}><Icons.MapPin /></span> {location}
              </span>
            )}
          </div>
        </div>
      </div>

      {/* --- MAIN CONTENT SECTION --- */}
      <div style={styles.container}>
        <div style={styles.layout}>
          
          <section style={styles.mainContent}>
            
            <div style={{ marginBottom: "50px" }}>
              <div style={styles.sectionTitle}>
                <div style={styles.titleAccent}></div>
                About the Event
              </div>
              <p style={styles.description}>{event.description}</p>
            </div>

            <div>
              <div style={styles.sectionTitle}>
                <div style={styles.titleAccent}></div>
                Rewards
              </div>
              <div style={styles.rewardGrid}>
                <div style={styles.rewardItem}>
                  <Icons.Trophy />
                  <div style={styles.rewardLabel}>Assured Prize</div>
                  <div style={styles.rewardSub}>Cash Prizes</div>
                  <div style={{ color: "#71717a", fontSize: "0.9rem" }}>For Winners</div>
                </div>

                <div style={styles.rewardItem}>
                  <Icons.Medal />
                  <div style={styles.rewardLabel}>Certificates</div>
                  <div style={styles.rewardSub}>For All Participants</div>
                  <div style={{ color: "#71717a", fontSize: "0.9rem" }}>Official Recognition</div>
                </div>
              </div>
            </div>

            {event.rules && Array.isArray(event.rules) && event.rules.length > 0 && (
              <div>
                <div style={styles.sectionTitle}>
                  <div style={styles.titleAccent}></div>
                  Rules &amp; Guidelines
                </div>
                <ul style={styles.rulesList}>
                  {event.rules.map((rule, idx) => (
                    <li key={idx} style={{ marginBottom: "12px" }}>{rule}</li>
                  ))}
                </ul>
              </div>
            )}
          </section>

          {/* --- SIDEBAR SECTION --- */}
          <aside style={styles.sidebar}>
            
            <div style={styles.sidebarSection}>
              <h2 style={{ fontSize: "1.4rem", color: "#fff", marginBottom: "10px" }}>Event Details</h2>

              {department && (
                <div style={styles.detailRow}>
                  <div style={styles.detailIconWrapper}><Icons.Bank /></div>
                  <div>
                    <div style={styles.detailLabel}>Department</div>
                    <div style={styles.detailValue}>{department}</div>
                  </div>
                </div>
              )}

              {schedule && (
                <div style={styles.detailRow}>
                  <div style={styles.detailIconWrapper}><Icons.Calendar /></div>
                  <div>
                    <div style={styles.detailLabel}>Schedule</div>
                    <div style={styles.detailValue}>{schedule}</div>
                  </div>
                </div>
              )}

              {duration && (
                <div style={styles.detailRow}>
                  <div style={styles.detailIconWrapper}><Icons.Clock /></div>
                  <div>
                    <div style={styles.detailLabel}>Duration</div>
                    <div style={styles.detailValue}>{duration}</div>
                  </div>
                </div>
              )}

              {location && (
                <div style={styles.detailRow}>
                  <div style={styles.detailIconWrapper}><Icons.MapPin /></div>
                  <div>
                    <div style={styles.detailLabel}>Location</div>
                    <div style={styles.detailValue}>{location}</div>
                  </div>
                </div>
              )}

              <div style={styles.detailRow}>
                <div style={styles.detailIconWrapper}><Icons.Rupee /></div>
                <div>
                  <div style={styles.detailLabel}>Entry Fee</div>
                  <div style={styles.detailValue}>₹{event.fee} per head</div>
                </div>
              </div>

              {teamSize && (
                <div style={styles.detailRow}>
                  <div style={styles.detailIconWrapper}><Icons.Users /></div>
                  <div>
                    <div style={styles.detailLabel}>Teams Allowed</div>
                    <div style={styles.detailValue}>{teamSize}</div>
                  </div>
                </div>
              )}
            </div>

            <div style={styles.sidebarSection}>
              <h2 style={{ fontSize: "1.4rem", color: "#fff", marginBottom: "10px" }}>Coordinators</h2>

              {faculty || student ? (
                <div style={{ display: "flex", flexDirection: "column", gap: "20px" }}>
                  {faculty && (
                    <div style={styles.detailRow}>
                      <div style={styles.detailIconWrapper}><Icons.User /></div>
                      <div>
                        <div style={styles.detailLabel}>Faculty Co-ordinator</div>
                        {faculty.name && <div style={styles.detailValue}>{faculty.name}</div>}
                        {faculty.phone && (
                          <a 
                            href={`tel:${faculty.phone}`} 
                            style={styles.phoneLink}
                            onMouseOver={(e) => Object.assign(e.target.style, { color: "#f97316", textDecoration: "underline" })}
                            onMouseOut={(e) => Object.assign(e.target.style, { color: "#a1a1aa", textDecoration: "none" })}
                          >
                            {faculty.phone}
                          </a>
                        )}
                      </div>
                    </div>
                  )}

                  {student && (
                    <div style={styles.detailRow}>
                      <div style={styles.detailIconWrapper}><Icons.User /></div>
                      <div>
                        <div style={styles.detailLabel}>Student Co-ordinator</div>
                        {student.name && <div style={styles.detailValue}>{student.name}</div>}
                        {student.phone && (
                          <a 
                            href={`tel:${student.phone}`} 
                            style={styles.phoneLink}
                            onMouseOver={(e) => Object.assign(e.target.style, { color: "#f97316", textDecoration: "underline" })}
                            onMouseOut={(e) => Object.assign(e.target.style, { color: "#a1a1aa", textDecoration: "none" })}
                          >
                            {student.phone}
                          </a>
                        )}
                      </div>
                    </div>
                  )}
                </div>
              ) : coordinators ? (
                <div style={{ display: "flex", flexDirection: "column", gap: "20px" }}>
                  {coordinators.map((c, idx) => (
                    <div key={idx} style={styles.detailRow}>
                      <div style={styles.detailIconWrapper}><Icons.User /></div>
                      <div>
                        <div style={styles.detailValue}>{c.name}</div>
                        {c.phone && (
                          <a 
                            href={`tel:${c.phone}`} 
                            style={styles.phoneLink}
                            onMouseOver={(e) => Object.assign(e.target.style, { color: "#f97316", textDecoration: "underline" })}
                            onMouseOut={(e) => Object.assign(e.target.style, { color: "#a1a1aa", textDecoration: "none" })}
                          >
                            {c.phone}
                          </a>
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              ) : (
                event.contact && <p style={styles.detailValue}>{event.contact}</p>
              )}
            </div>

            <div>
              <button
                type="button"
                style={{
                  ...styles.btn,
                  opacity: REGISTRATION_OPEN ? 1 : 0.6,
                  cursor: REGISTRATION_OPEN ? "pointer" : "not-allowed"
                }}
                onClick={() => (REGISTRATION_OPEN ? navigate(`/register/${slug}`) : null)}
                onMouseOver={(e) => {
                  if (!REGISTRATION_OPEN) return;
                  Object.assign(e.target.style, { transform: "scale(1.02)", opacity: 0.9 });
                }}
                onMouseOut={(e) => {
                  if (!REGISTRATION_OPEN) return;
                  Object.assign(e.target.style, { transform: "scale(1)", opacity: 1 });
                }}
                disabled={!REGISTRATION_OPEN}
                title={!REGISTRATION_OPEN ? "Registrations are closed" : ""}
              >
                {REGISTRATION_OPEN ? "Register Now" : "Registrations Closed"}
              </button>
              <p style={styles.noteText}>
                {REGISTRATION_OPEN
                  ? "Limited slots available. Register early!"
                  : "Registration is currently closed."}
              </p>
            </div>
            
          </aside>
          
        </div>
      </div>
    </div>
  );
}
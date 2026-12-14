// import React from "react";
// import { FaPhoneAlt, FaWhatsapp, FaUserCircle, FaEnvelope, FaHeadset } from "react-icons/fa";

// export default function Contact() {
//   const coordinators = [
//     {
//       dept: "Civil Engineering",
//       event: "CADmenia",
//       students: [
//         { name: "Patil Tanmay Dilip", phone: "8625871725" }
//       ]
//     },
//     {
//       dept: "Electrical & Allied",
//       event: "Project Presentation",
//       students: [
//         { name: "Mr. Mahesh Rajaram Naik", phone: "7620872828" },
//         { name: "Kalyani Amol Ayarekar", phone: "7058540611" }
//       ]
//     },
//     {
//       dept: "Computer Science",
//       event: "Battle of C",
//       students: [
//         { name: "Mr. Krishna Udhav Poul", phone: "7387639034" },
//         { name: "Ms. Sanika Krishnat Yadav", phone: "7796801516" }
//       ]
//     },
//     {
//       dept: "Degree/Diploma Engineering",
//       event: "Paper Presentation",
//       students: [
//         { name: "Mr. Patil Sairaj Kiran", phone: "7709533979" },
//         { name: "Mr. Narke Saurabh Baburao", phone: "8698985630" }
//       ]
//     },
//     {
//       dept: "MBA",
//       event: "Shark Tank",
//       students: [
//         { name: "Rajvardhan Kate", phone: "9130241717" }
//       ]
//     },
//     {
//       dept: "Basic Sciences & Humanities",
//       event: "Poster Presentation",
//       students: [
//         { name: "Shravani M Nikam", phone: "7385736317" }
//       ]
//     }
//   ];

//   return (
//     <>
//       <style>{`
//         .contact-page {
//           background-color: #050508;
//           min-height: 100vh;
//           color: #e5e5e5;
//           font-family: 'Inter', sans-serif;
//           padding: 120px 20px 60px;
//         }

//         .contact-container {
//           max-width: 1100px;
//           margin: 0 auto;
//           animation: fadeIn 0.8s ease-out;
//         }

//         @keyframes fadeIn {
//           from { opacity: 0; transform: translateY(20px); }
//           to { opacity: 1; transform: translateY(0); }
//         }

//         .page-header {
//           text-align: center;
//           margin-bottom: 50px;
//         }

//         .page-title {
//           font-size: clamp(2rem, 5vw, 3.5rem);
//           font-weight: 900;
//           background: linear-gradient(90deg, #f97316 0%, #eab308 100%);
//           -webkit-background-clip: text;
//           -webkit-text-fill-color: transparent;
//           text-transform: uppercase;
//         }

//         /* --- MAIN HELP DESK (RISHI SHINDE) --- */
//         .help-desk-card {
//           background: linear-gradient(145deg, #1e1e24, #121214);
//           border: 2px solid #f97316;
//           border-radius: 20px;
//           padding: 30px;
//           display: flex;
//           align-items: center;
//           gap: 30px;
//           margin-bottom: 60px;
//           box-shadow: 0 10px 40px rgba(249, 115, 22, 0.2);
//         }

//         .help-icon-wrap {
//           background: rgba(249, 115, 22, 0.1);
//           padding: 20px;
//           border-radius: 50%;
//           color: #f97316;
//           font-size: 2.5rem;
//           display: flex;
//         }

//         .help-info h2 { color: #fff; margin: 0 0 10px 0; font-size: 1.8rem; }
//         .help-info p { color: #a1a1aa; font-size: 1.1rem; margin-bottom: 20px; }

//         .help-actions { display: flex; gap: 15px; flex-wrap: wrap; }
        
//         .action-btn {
//           display: flex;
//           align-items: center;
//           gap: 10px;
//           padding: 12px 24px;
//           border-radius: 50px;
//           text-decoration: none;
//           font-weight: 700;
//           transition: 0.3s;
//         }

//         .btn-call { background: #f97316; color: #000; }
//         .btn-wa { background: #22c55e; color: #fff; }
//         .action-btn:hover { transform: translateY(-3px); filter: brightness(1.1); }

//         /* --- COORDINATORS GRID --- */
//         .dept-grid {
//           display: grid;
//           grid-template-columns: repeat(auto-fill, minmax(320px, 1fr));
//           gap: 30px;
//         }

//         .contact-card {
//           background: #121214;
//           border: 1px solid #27272a;
//           border-radius: 16px;
//           padding: 25px;
//           transition: 0.3s;
//         }

//         .contact-card:hover { border-color: #f97316; background: #18181b; }

//         .dept-name {
//           color: #f97316;
//           font-size: 0.85rem;
//           font-weight: 800;
//           text-transform: uppercase;
//           letter-spacing: 1.5px;
//           margin-bottom: 5px;
//         }

//         .event-name {
//           color: #fff;
//           font-size: 1.3rem;
//           font-weight: 700;
//           margin-bottom: 20px;
//         }

//         .student-list { display: flex; flex-direction: column; gap: 15px; }

//         .student-item {
//           display: flex;
//           align-items: center;
//           justify-content: space-between;
//           padding-top: 15px;
//           border-top: 1px solid #27272a;
//         }

//         .student-meta h4 { color: #fff; margin: 0; font-size: 1rem; }
        
//         .student-call-link {
//           background: rgba(255,255,255,0.05);
//           color: #d4af37;
//           width: 40px;
//           height: 40px;
//           border-radius: 50%;
//           display: flex;
//           align-items: center;
//           justify-content: center;
//           transition: 0.3s;
//         }
//         .student-call-link:hover { background: #d4af37; color: #000; }

//         @media (max-width: 768px) {
//           .help-desk-card { flex-direction: column; text-align: center; }
//           .help-actions { justify-content: center; }
//           .contact-page { padding-top: 100px; }
//         }
//       `}</style>

//       <div className="contact-page">
//         <div className="contact-container">
          
//           <header className="page-header">
//             <h1 className="page-title">Contact Us</h1>
//             <p style={{ color: "#a1a1aa", marginTop: "10px" }}>Get in touch with our event leads and support team</p>
//           </header>

//           {/* --- REGISTRATION HELP DESK --- */}
//           <div className="help-desk-card">
//             <div className="help-icon-wrap">
//               <FaHeadset />
//             </div>
//             <div className="help-info">
//               <h2>Registration Help Desk</h2>
//               <p>Having trouble with payment or the registration form? Contact our tech lead directly.</p>
//               <div className="help-actions">
//                 <a href="tel:9834732508" className="action-btn btn-call">
//                   <FaPhoneAlt /> Call Mr. Rishi Shinde
//                 </a>
//                 <a href="https://wa.me/919834732508" target="_blank" rel="noreferrer" className="action-btn btn-wa">
//                   <FaWhatsapp /> WhatsApp Support
//                 </a>
//               </div>
//             </div>
//           </div>

//           {/* --- EVENT COORDINATORS --- */}
//           <h3 style={{ color: "#fff", marginBottom: "30px", fontSize: "1.5rem" }}>Event Student Coordinators</h3>
//           <div className="dept-grid">
//             {coordinators.map((item, idx) => (
//               <div key={idx} className="contact-card">
//                 <div className="dept-name">{item.dept}</div>
//                 <div className="event-name">{item.event}</div>
                
//                 <div className="student-list">
//                   {item.students.map((student, sIdx) => (
//                     <div key={sIdx} className="student-item">
//                       <div className="student-meta">
//                         <h4>{student.name}</h4>
//                         <span style={{ fontSize: "0.85rem", color: "#71717a" }}>{student.phone}</span>
//                       </div>
//                       <a href={`tel:${student.phone}`} className="student-call-link" title="Call Coordinator">
//                         <FaPhoneAlt />
//                       </a>
//                     </div>
//                   ))}
//                 </div>
//               </div>
//             ))}
//           </div>

//         </div>
//       </div>
//     </>
//   );
// }









import React from "react";
import { FaPhoneAlt, FaWhatsapp, FaUserCircle, FaEnvelope, FaHeadset } from "react-icons/fa";

export default function Contact() {
  const coordinators = [
    // NEW: IdeaThon - First position (right below Rishi)
    {
      dept: "Student Co-ordinator",
      event: "IdeaThon",
      students: [
        { name: "Aniket Gosavi", phone: "8788015813" },
        { name: "Altaf Shaikh", phone: "7021507439" }

      ]
    },
    {
      dept: "Civil Engineering",
      event: "CADmenia",
      students: [
        { name: "Patil Tanmay Dilip", phone: "8625871725" }
      ]
    },
    {
      dept: "Electrical & Allied",
      event: "Project Presentation",
      students: [
        { name: "Mr. Mahesh Rajaram Naik", phone: "7620872828" },
        { name: "Kalyani Amol Ayarekar", phone: "7058540611" }
      ]
    },
    {
      dept: "Computer Science",
      event: "Battle of C",
      students: [
        { name: "Mr. Krishna Udhav Poul", phone: "7387639034" },
        { name: "Ms. Sanika Krishnat Yadav", phone: "7796801516" }
      ]
    },
    {
      dept: "Degree/Diploma Engineering",
      event: "Paper Presentation",
      students: [
        { name: "Mr. Patil Sairaj Kiran", phone: "7709533979" },
        { name: "Mr. Narke Saurabh Baburao", phone: "8698985630" }
      ]
    },
    {
      dept: "MBA",
      event: "Shark Tank",
      students: [
        { name: "Rajvardhan Kate", phone: "9130241717" }
      ]
    },
    {
      dept: "Basic Sciences & Humanities",
      event: "Poster Presentation",
      students: [
        { name: "Shravani M Nikam", phone: "7385736317" }
      ]
    },
    // NEW: Box Football - Added at the end
    {
      dept: "Student Co-ordinator",
      event: "Box Football",
      students: [
        { name: "Rushi Rade", phone: "7774030357" }
      ]
    }
  ];

  return (
    <>
      <style>{`
        .contact-page {
          background-color: #050508;
          min-height: 100vh;
          color: #e5e5e5;
          font-family: 'Inter', sans-serif;
          padding: 120px 20px 60px;
        }

        .contact-container {
          max-width: 1100px;
          margin: 0 auto;
          animation: fadeIn 0.8s ease-out;
        }

        @keyframes fadeIn {
          from { opacity: 0; transform: translateY(20px); }
          to { opacity: 1; transform: translateY(0); }
        }

        .page-header {
          text-align: center;
          margin-bottom: 50px;
        }

        .page-title {
          font-size: clamp(2rem, 5vw, 3.5rem);
          font-weight: 900;
          background: linear-gradient(90deg, #f97316 0%, #eab308 100%);
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
          text-transform: uppercase;
        }

        /* --- MAIN HELP DESK (RISHI SHINDE) --- */
        .help-desk-card {
          background: linear-gradient(145deg, #1e1e24, #121214);
          border: 2px solid #f97316;
          border-radius: 20px;
          padding: 30px;
          display: flex;
          align-items: center;
          gap: 30px;
          margin-bottom: 60px;
          box-shadow: 0 10px 40px rgba(249, 115, 22, 0.2);
        }

        .help-icon-wrap {
          background: rgba(249, 115, 22, 0.1);
          padding: 20px;
          border-radius: 50%;
          color: #f97316;
          font-size: 2.5rem;
          display: flex;
        }

        .help-info h2 { color: #fff; margin: 0 0 10px 0; font-size: 1.8rem; }
        .help-info p { color: #a1a1aa; font-size: 1.1rem; margin-bottom: 20px; }

        .help-actions { display: flex; gap: 15px; flex-wrap: wrap; }
        
        .action-btn {
          display: flex;
          align-items: center;
          gap: 10px;
          padding: 12px 24px;
          border-radius: 50px;
          text-decoration: none;
          font-weight: 700;
          transition: 0.3s;
        }

        .btn-call { background: #f97316; color: #000; }
        .btn-wa { background: #22c55e; color: #fff; }
        .action-btn:hover { transform: translateY(-3px); filter: brightness(1.1); }

        /* --- COORDINATORS GRID --- */
        .dept-grid {
          display: grid;
          grid-template-columns: repeat(auto-fill, minmax(320px, 1fr));
          gap: 30px;
        }

        .contact-card {
          background: #121214;
          border: 1px solid #27272a;
          border-radius: 16px;
          padding: 25px;
          transition: 0.3s;
        }

        .contact-card:hover { border-color: #f97316; background: #18181b; }

        .dept-name {
          color: #f97316;
          font-size: 0.85rem;
          font-weight: 800;
          text-transform: uppercase;
          letter-spacing: 1.5px;
          margin-bottom: 5px;
        }

        .event-name {
          color: #fff;
          font-size: 1.3rem;
          font-weight: 700;
          margin-bottom: 20px;
        }

        .student-list { display: flex; flex-direction: column; gap: 15px; }

        .student-item {
          display: flex;
          align-items: center;
          justify-content: space-between;
          padding-top: 15px;
          border-top: 1px solid #27272a;
        }

        .student-meta h4 { color: #fff; margin: 0; font-size: 1rem; }
        
        .student-call-link {
          background: rgba(255,255,255,0.05);
          color: #d4af37;
          width: 40px;
          height: 40px;
          border-radius: 50%;
          display: flex;
          align-items: center;
          justify-content: center;
          transition: 0.3s;
        }
        .student-call-link:hover { background: #d4af37; color: #000; }

        @media (max-width: 768px) {
          .help-desk-card { flex-direction: column; text-align: center; }
          .help-actions { justify-content: center; }
          .contact-page { padding-top: 100px; }
        }
      `}</style>

      <div className="contact-page">
        <div className="contact-container">
          
          <header className="page-header">
            <h1 className="page-title">Contact Us</h1>
            <p style={{ color: "#a1a1aa", marginTop: "10px" }}>Get in touch with our event leads and support team</p>
          </header>

          {/* --- REGISTRATION HELP DESK --- */}
          <div className="help-desk-card">
            <div className="help-icon-wrap">
              <FaHeadset />
            </div>
            <div className="help-info">
              <h2>Registration Help Desk</h2>
              <p>Having trouble with payment or the registration form? Contact our tech lead directly.</p>
              <div className="help-actions">
                <a href="tel:9834732508" className="action-btn btn-call">
                  <FaPhoneAlt /> Call Mr. Rishi Shinde
                </a>
                <a href="https://wa.me/919834732508" target="_blank" rel="noreferrer" className="action-btn btn-wa">
                  <FaWhatsapp /> WhatsApp Support
                </a>
              </div>
            </div>
          </div>

          {/* --- EVENT COORDINATORS --- */}
          <h3 style={{ color: "#fff", marginBottom: "30px", fontSize: "1.5rem" }}>Event Student Coordinators</h3>
          <div className="dept-grid">
            {coordinators.map((item, idx) => (
              <div key={idx} className="contact-card">
                <div className="dept-name">{item.dept}</div>
                <div className="event-name">{item.event}</div>
                
                <div className="student-list">
                  {item.students.map((student, sIdx) => (
                    <div key={sIdx} className="student-item">
                      <div className="student-meta">
                        <h4>{student.name}</h4>
                        <span style={{ fontSize: "0.85rem", color: "#71717a" }}>{student.phone}</span>
                      </div>
                      <a href={`tel:${student.phone}`} className="student-call-link" title="Call Coordinator">
                        <FaPhoneAlt />
                      </a>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>

        </div>
      </div>
    </>
  );
}
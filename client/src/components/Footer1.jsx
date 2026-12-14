// import "./Footer.css";
// import {
//   FaInstagram,
//   FaYoutube,
//   FaGithub,
//   FaLinkedin,
//   FaXTwitter
// } from "react-icons/fa6";

// export default function Footer() {
//   return (
//     <footer className="footer">
//       <div className="footer-container">

//         {/* ABOUT */}
//         <div className="footer-section">
//           <h3>ABOUT PARIKRAMA 2K26</h3>
//           <p>
//             Where innovation meets legacy — A technical and cultural battlefield by CSE-SGI.
//           </p>
//           <p>
//            Enter the arena where ideas clash and legends rise.
// PARIKRAMA-2K26 brings together brilliant minds and bold creativity.
// Forge your path in a festival of innovation and culture.
//           </p>
//         </div>

//         {/* CONNECT */}
//         <div className="footer-section">
//           <h3>CONNECT WITH US</h3>
//           <div className="social-icons">
//             <FaInstagram className="social-icon" />
//             <FaYoutube className="social-icon" />
//             <FaGithub className="social-icon" />
//             <FaLinkedin className="social-icon" />
//             <FaXTwitter className="social-icon" />
//           </div>
//         </div>

//         {/* CONTACT */}
//         <div className="footer-section">
//           <h3>CONTACT</h3>
//           <p>Email: rishikeshs2003@gmail.com</p>
//           {/* <p>technoverse.csesa@gmail.com</p> */}
//           <p>Computer Science & Engineering Department</p>
//           <p> 3rd Floor</p>
//           <p>Sanjeevan Group of Institutions </p>
//           <p>Panhala, Maharashtra</p>
//         </div>

//         {/* ORGANIZERS */}
//         <div className="footer-section">
//           <h3>ORGANIZERS</h3>
//           <div className="organizers">
//             <img
//               src="\org1.webp"
//               alt="Organizer 1"
//             />
//             <img
//               src="\org2.png"
//               alt="Organizer 2"
//             />
//           </div>
//         </div>

//       </div>

//       <div className="footer-bottom">
//         © 2026 PARIKRAMA | All Rights Reserved
//       </div>
//     </footer>
//   );
// }



// import {
//   FaInstagram,
//   FaLinkedin,
//   FaPhoneAlt,
//   FaEnvelope,
//   FaMapMarkerAlt,
//   FaGlobe
// } from "react-icons/fa";

// export default function Footer() {
//   return (
//     <>
//       <style>{`
//         /* =========================================
//            PREMIUM FOOTER SECTION (Non-Boxy)
//            ========================================= */
//         .footer-premium {
//           position: relative;
//           background: linear-gradient(180deg, #050508 0%, #0a0a0f 100%);
//           color: #a1a1aa;
//           font-family: 'Inter', system-ui, sans-serif;
//           padding: 80px 20px 20px 20px;
//           overflow: hidden;
//         }

//         /* Top Glowing Separator */
//         .footer-top-glow {
//           position: absolute;
//           top: 0;
//           left: 50%;
//           transform: translateX(-50%);
//           width: 80%;
//           height: 1px;
//           background: linear-gradient(90deg, transparent, rgba(212, 175, 55, 0.5), transparent);
//           box-shadow: 0 2px 15px rgba(212, 175, 55, 0.4);
//         }

//         .footer-container {
//           max-width: 1200px;
//           margin: 0 auto;
//           display: grid;
//           /* Automatically adjusts columns based on screen size */
//           grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
//           gap: 50px;
//           margin-bottom: 60px;
//         }

//         /* Section Headings */
//         .footer-heading {
//           color: #ffffff;
//           font-size: 1.2rem;
//           font-weight: 700;
//           letter-spacing: 1.5px;
//           text-transform: uppercase;
//           margin-bottom: 25px;
//           position: relative;
//           display: inline-block;
//         }

//         /* Subtle Gold Accent under headings (Not a box) */
//         .footer-heading::after {
//           content: '';
//           position: absolute;
//           left: 0;
//           bottom: -8px;
//           width: 40px;
//           height: 2px;
//           background: #d4af37; /* Royal Gold */
//           border-radius: 2px;
//           transition: width 0.3s ease;
//         }
//         .footer-section:hover .footer-heading::after {
//           width: 100%;
//         }

//         /* Text & Links */
//         .footer-text {
//           font-size: 0.95rem;
//           line-height: 1.8;
//           margin-bottom: 15px;
//           color: #d4d4d8;
//         }

//         .footer-link {
//           color: #a1a1aa;
//           text-decoration: none;
//           transition: all 0.3s ease;
//           display: inline-block;
//         }
//         .footer-link:hover {
//           color: #d4af37;
//           transform: translateX(5px); /* Slide right on hover */
//         }

//         /* Contact Details & Support */
//         .contact-item {
//           display: flex;
//           align-items: flex-start;
//           gap: 12px;
//           margin-bottom: 16px;
//           font-size: 0.95rem;
//           line-height: 1.6;
//         }
//         .contact-icon {
//           color: #d4af37;
//           font-size: 1.2rem;
//           margin-top: 3px;
//           flex-shrink: 0;
//         }

//         /* Support Highlight */
//         .support-highlight {
//           background: rgba(212, 175, 55, 0.05);
//           border-left: 3px solid #d4af37;
//           padding: 12px 15px;
//           border-radius: 0 8px 8px 0;
//           margin-top: 20px;
//           transition: background 0.3s ease;
//         }
//         .support-highlight:hover {
//           background: rgba(212, 175, 55, 0.1);
//         }
//         .support-highlight a {
//           color: #ffffff;
//           font-weight: 700;
//           text-decoration: none;
//           font-size: 1.1rem;
//         }
//         .support-highlight a:hover {
//           color: #d4af37;
//         }
//         .support-label {
//           display: block;
//           font-size: 0.8rem;
//           color: #d4af37;
//           text-transform: uppercase;
//           letter-spacing: 1px;
//           margin-bottom: 4px;
//         }

//         /* Social Icons */
//         .social-icons {
//           display: flex;
//           gap: 15px;
//           margin-top: 10px;
//         }
//         .social-btn {
//           display: flex;
//           align-items: center;
//           justify-content: center;
//           width: 45px;
//           height: 45px;
//           background: rgba(255, 255, 255, 0.03);
//           border: 1px solid rgba(255, 255, 255, 0.1);
//           border-radius: 50%;
//           color: #fff;
//           font-size: 1.2rem;
//           transition: all 0.3s ease;
//           text-decoration: none;
//         }
//         .social-btn:hover {
//           background: #d4af37;
//           border-color: #d4af37;
//           color: #050508;
//           transform: translateY(-5px);
//           box-shadow: 0 10px 20px rgba(212, 175, 55, 0.3);
//         }

//         /* Organizers Images */
//         .organizers {
//           display: flex;
//           gap: 15px;
//           flex-wrap: wrap;
//         }
//         .organizer-img {
//           height: 60px;
//           width: auto;
//           object-fit: contain;
//           border-radius: 8px;
//           background: rgba(255, 255, 255, 0.9); /* White bg to make logos pop */
//           padding: 5px;
//           transition: transform 0.3s ease;
//         }
//         .organizer-img:hover {
//           transform: scale(1.05);
//         }

//         /* Footer Bottom */
//         .footer-bottom {
//           text-align: center;
//           padding-top: 30px;
//           border-top: 1px solid rgba(255, 255, 255, 0.05);
//           font-size: 0.9rem;
//           color: #71717a;
//           letter-spacing: 1px;
//         }

//         .college-link {
//           color: #38bdf8;
//           text-decoration: none;
//           font-weight: 600;
//           transition: color 0.3s;
//         }
//         .college-link:hover {
//           color: #7dd3fc;
//           text-decoration: underline;
//         }

//         /* Responsive Breakpoints */
//         @media (max-width: 768px) {
//           .footer-container { gap: 40px; }
//           .footer-premium { padding: 60px 20px 20px 20px; }
//         }
//       `}</style>

//       <footer className="footer-premium">
//         <div className="footer-top-glow"></div>
        
//         <div className="footer-container">
          
//           {/* SECTION 1: ABOUT */}
//           <div className="footer-section">
//             <h3 className="footer-heading">Parikrama 2K26</h3>
//             <p className="footer-text">
//               Where innovation meets legacy — A technical and cultural battlefield by CSE-SGI.
//             </p>
//             <p className="footer-text">
//               Enter the arena where ideas clash and legends rise. Bring together brilliant minds and bold creativity to forge your path in a festival of innovation.
//             </p>
            
//             <div className="social-icons" style={{ marginTop: '25px' }}>
//               <a href="#" className="social-btn" title="Instagram">
//                 <FaInstagram />
//               </a>
//               <a href="#" className="social-btn" title="LinkedIn">
//                 <FaLinkedin />
//               </a>
//             </div>
//           </div>

//           {/* SECTION 2: COLLEGE & LINKS */}
//           <div className="footer-section">
//             <h3 className="footer-heading">Institution</h3>
//             <div className="contact-item">
//               <FaGlobe className="contact-icon" />
//               <div>
//                 <a 
//                   href="http://seti.edu.in/" 
//                   target="_blank" 
//                   rel="noopener noreferrer" 
//                   className="college-link"
//                   style={{ fontSize: '1.05rem', color: '#d4af37' }}
//                 >
//                   Sanjeevan Group of Institutions (SETI)
//                 </a>
//                 <p style={{ marginTop: '5px', fontSize: '0.9rem', color: '#a1a1aa' }}>
//                   Empowering students with quality education and technical excellence.
//                 </p>
//               </div>
//             </div>

//             <div style={{ marginTop: '20px' }}>
//               <h3 className="footer-heading" style={{ fontSize: '1rem', marginTop: '10px' }}>Quick Links</h3>
//               <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
//                 <a href="/" className="footer-link">Home</a>
//                 <a href="#events" className="footer-link">Events</a>
//                 <a href="#highlights" className="footer-link">Highlights</a>
//               </div>
//             </div>
//           </div>

//           {/* SECTION 3: CONTACT & SUPPORT */}
//           <div className="footer-section">
//             <h3 className="footer-heading">Contact Us</h3>
            
//             <div className="contact-item">
//               <FaEnvelope className="contact-icon" />
//               <a href="mailto:rishikeshs2003@gmail.com" className="footer-link">
//                 rishikeshs2003@gmail.com
//               </a>
//             </div>
            
//             <div className="contact-item">
//               <FaMapMarkerAlt className="contact-icon" />
//               <span style={{ color: '#d4d4d8' }}>
//                 Computer Science & Engineering Dept.<br/>
//                 3rd Floor, Sanjeevan Group of Institutions<br/>
//                 Panhala, Maharashtra 416201
//               </span>
//             </div>

//             {/* Support Highlight Box */}
//             <div className="support-highlight">
//               <span className="support-label">Help & Support</span>
//               <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
//                 <FaPhoneAlt style={{ color: '#d4af37' }} />
//                 <a href="tel:9834732508">Mr. Rishi (9834732508)</a>
//               </div>
//             </div>
//           </div>

//           {/* SECTION 4: ORGANIZERS */}
//           <div className="footer-section">
//             <h3 className="footer-heading">Organizers</h3>
//             <p className="footer-text">
//               Proudly organized and managed by the brilliant minds of CSE-SGI.
//             </p>
//             <div className="organizers">
//               <img
//                 src="\org1.webp" /* Ensure path is correct */
//                 alt="Organizer Logo 1"
//                 className="organizer-img"
//               />
//               <img
//                 src="\org2.png" /* Ensure path is correct */
//                 alt="Organizer Logo 2"
//                 className="organizer-img"
//               />
//             </div>
//           </div>

//         </div>

//         {/* BOTTOM COPYRIGHT */}
//         <div className="footer-bottom">
//           <p>© {new Date().getFullYear()} PARIKRAMA 2K26 | Built with ❤️ by CSE-SGI <br />Sanjeevan Group of Institutions, panhala</p>
//         </div>
//       </footer>
//     </>
//   );
// }




import {
  FaInstagram,
  FaLinkedin,
  FaPhoneAlt,
  FaEnvelope,
  FaMapMarkerAlt,
  FaGlobe,
  FaDirections // Added for the map button
} from "react-icons/fa";

export default function Footer() {
  return (
    <>
      <style>{`
        /* =========================================
           PREMIUM FOOTER SECTION (Non-Boxy)
           ========================================= */
        .footer-premium {
          position: relative;
          background: linear-gradient(180deg, #050508 0%, #0a0a0f 100%);
          color: #a1a1aa;
          font-family: 'Inter', system-ui, sans-serif;
          padding: 80px 20px 20px 20px;
          overflow: hidden;
        }

        /* Top Glowing Separator */
        .footer-top-glow {
          position: absolute;
          top: 0;
          left: 50%;
          transform: translateX(-50%);
          width: 80%;
          height: 1px;
          background: linear-gradient(90deg, transparent, rgba(212, 175, 55, 0.5), transparent);
          box-shadow: 0 2px 15px rgba(212, 175, 55, 0.4);
        }

        .footer-container {
          max-width: 1200px;
          margin: 0 auto;
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
          gap: 50px;
          margin-bottom: 60px;
        }

        /* Section Headings */
        .footer-heading {
          color: #ffffff;
          font-size: 1.2rem;
          font-weight: 700;
          letter-spacing: 1.5px;
          text-transform: uppercase;
          margin-bottom: 25px;
          position: relative;
          display: inline-block;
        }

        .footer-heading::after {
          content: '';
          position: absolute;
          left: 0;
          bottom: -8px;
          width: 40px;
          height: 2px;
          background: #d4af37;
          border-radius: 2px;
          transition: width 0.3s ease;
        }
        .footer-section:hover .footer-heading::after {
          width: 100%;
        }

        .footer-text {
          font-size: 0.95rem;
          line-height: 1.8;
          margin-bottom: 15px;
          color: #d4d4d8;
        }

        .footer-link {
          color: #a1a1aa;
          text-decoration: none;
          transition: all 0.3s ease;
          display: inline-block;
        }
        .footer-link:hover {
          color: #d4af37;
          transform: translateX(5px);
        }

        .contact-item {
          display: flex;
          align-items: flex-start;
          gap: 12px;
          margin-bottom: 16px;
          font-size: 0.95rem;
          line-height: 1.6;
        }
        .contact-icon {
          color: #d4af37;
          font-size: 1.2rem;
          margin-top: 3px;
          flex-shrink: 0;
        }

        /* Map Button Styling */
        .map-btn {
          display: inline-flex;
          align-items: center;
          gap: 8px;
          margin-top: 12px;
          margin-left: 32px;
          padding: 8px 16px;
          background: rgba(212, 175, 55, 0.1);
          border: 1px solid rgba(212, 175, 55, 0.3);
          color: #d4af37;
          text-decoration: none;
          border-radius: 6px;
          font-size: 0.85rem;
          font-weight: 600;
          transition: all 0.3s ease;
        }
        .map-btn:hover {
          background: #d4af37;
          color: #050508;
          transform: translateY(-2px);
          box-shadow: 0 5px 15px rgba(212, 175, 55, 0.2);
        }

        .support-highlight {
          background: rgba(212, 175, 55, 0.05);
          border-left: 3px solid #d4af37;
          padding: 12px 15px;
          border-radius: 0 8px 8px 0;
          margin-top: 20px;
          transition: background 0.3s ease;
        }
        .support-highlight:hover {
          background: rgba(212, 175, 55, 0.1);
        }
        .support-highlight a {
          color: #ffffff;
          font-weight: 700;
          text-decoration: none;
          font-size: 1.1rem;
        }
        .support-highlight a:hover {
          color: #d4af37;
        }
        .support-label {
          display: block;
          font-size: 0.8rem;
          color: #d4af37;
          text-transform: uppercase;
          letter-spacing: 1px;
          margin-bottom: 4px;
        }

        .social-icons {
          display: flex;
          gap: 15px;
          margin-top: 10px;
        }
        .social-btn {
          display: flex;
          align-items: center;
          justify-content: center;
          width: 45px;
          height: 45px;
          background: rgba(255, 255, 255, 0.03);
          border: 1px solid rgba(255, 255, 255, 0.1);
          border-radius: 50%;
          color: #fff;
          font-size: 1.2rem;
          transition: all 0.3s ease;
          text-decoration: none;
        }
        .social-btn:hover {
          background: #d4af37;
          border-color: #d4af37;
          color: #050508;
          transform: translateY(-5px);
          box-shadow: 0 10px 20px rgba(212, 175, 55, 0.3);
        }

        .organizers {
          display: flex;
          gap: 15px;
          flex-wrap: wrap;
        }
        .organizer-img {
          height: 60px;
          width: auto;
          object-fit: contain;
          border-radius: 8px;
          background: rgba(255, 255, 255, 0.9);
          padding: 5px;
          transition: transform 0.3s ease;
        }
        .organizer-img:hover {
          transform: scale(1.05);
        }

        .footer-bottom {
          text-align: center;
          padding-top: 30px;
          border-top: 1px solid rgba(255, 255, 255, 0.05);
          font-size: 0.9rem;
          color: #71717a;
          letter-spacing: 1px;
        }

        .college-link {
          color: #38bdf8;
          text-decoration: none;
          font-weight: 600;
          transition: color 0.3s;
        }
        .college-link:hover {
          color: #7dd3fc;
          text-decoration: underline;
        }

        @media (max-width: 768px) {
          .footer-container { gap: 40px; }
          .footer-premium { padding: 60px 20px 20px 20px; }
          .map-btn { margin-left: 0; } /* Mobile centering fix */
        }
      `}</style>

      <footer className="footer-premium">
        <div className="footer-top-glow"></div>
        
        <div className="footer-container">
          
          {/* SECTION 1: ABOUT */}
          <div className="footer-section">
            <h3 className="footer-heading">Parikrama 2K26</h3>
            <p className="footer-text">
              Where innovation meets legacy — A technical and cultural battlefield by CSE-SGI.
            </p>
            <p className="footer-text">
              Enter the arena where ideas clash and legends rise. Bring together brilliant minds and bold creativity to forge your path in a festival of innovation.
            </p>
            
            <div className="social-icons" style={{ marginTop: '25px' }}>
              <a href="https://www.instagram.com/computer_science_engg_sgi/" className="social-btn" title="Instagram"   target="_blank">
                <FaInstagram />
              </a>
              <a href="https://www.linkedin.com/company/sanjeevan-engineering-technology-institute-panhala/" className="social-btn" title="LinkedIn"   target="_blank">
                <FaLinkedin />
              </a>
            </div>
          </div>

          {/* SECTION 2: COLLEGE & LINKS */}
          <div className="footer-section">
            <h3 className="footer-heading">Institution</h3>
            <div className="contact-item">
              <FaGlobe className="contact-icon" />
              <div>
                <a 
                  href="http://seti.edu.in/" 
                  target="_blank" 
                  rel="noopener noreferrer" 
                  className="college-link"
                  style={{ fontSize: '1.05rem', color: '#d4af37' }}
                >
                  Sanjeevan Group of Institutions (SETI)
                </a>
                <p style={{ marginTop: '5px', fontSize: '0.9rem', color: '#a1a1aa' }}>
                  Empowering students with quality education and technical excellence.
                </p>
              </div>
            </div>

            <div style={{ marginTop: '20px' }}>
              <h3 className="footer-heading" style={{ fontSize: '1rem', marginTop: '10px' }}>Quick Links</h3>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
                <a href="/" className="footer-link">Home</a>
                <a href="/register" className="footer-link">Events</a>
                {/* <a href="/" className="footer-link">Highlights</a> */}
              </div>
            </div>
          </div>

          {/* SECTION 3: CONTACT & SUPPORT */}
          <div className="footer-section">
            <h3 className="footer-heading">Contact Us</h3>
            
            <div className="contact-item">
              <FaEnvelope className="contact-icon" />
              <a href="mailto:rishikeshs2003@gmail.com" className="footer-link">
                rishikeshs2003@gmail.com
              </a>
            </div>
            
            <div className="contact-item" style={{ flexDirection: 'column', gap: '5px' }}>
              <div style={{ display: 'flex', gap: '12px' }}>
                <FaMapMarkerAlt className="contact-icon" />
                <span style={{ color: '#d4d4d8' }}>
                  Computer Science & Engineering Dept.<br/>
                  3rd Floor, Sanjeevan Group of Institutions<br/>
                  Panhala, Maharashtra 416201
                </span>
              </div>
              
              {/* Added Map Button */}
              <a 
                href="https://www.google.com/maps/search/?api=1&query=Sanjeevan+Group+of+Institutions+Panhala" 
                target="_blank" 
                rel="noopener noreferrer"
                className="map-btn"
              >
                <FaDirections /> View on Map
              </a>
            </div>

            {/* Support Highlight Box */}
            <div className="support-highlight">
              <span className="support-label">Help & Support</span>
              <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                <FaPhoneAlt style={{ color: '#d4af37' }} />
                <a href="tel:9834732508">Mr. Rishi (9834732508)</a>
              </div>
            </div>
          </div>

          {/* SECTION 4: ORGANIZERS */}
          <div className="footer-section">
            <h3 className="footer-heading">Organizers</h3>
            <p className="footer-text">
              Proudly organized and managed by the brilliant minds of CSE-SGI.
            </p>
            <div className="organizers">
              <img
                src="/org1.webp" 
                alt="Organizer Logo 1"
                className="organizer-img"
              />
              <img
                src="/org2.png" 
                alt="Organizer Logo 2"
                className="organizer-img"
              />
            </div>
          </div>

        </div>

        {/* BOTTOM COPYRIGHT */}
        <div className="footer-bottom">
          <p>© {new Date().getFullYear()} PARIKRAMA 2K26 | Built with ❤️ Rishi Shinde ❤️ <br />Sanjeevan Group of Institutions, panhala</p>
        </div>
      </footer>
    </>
  );
}
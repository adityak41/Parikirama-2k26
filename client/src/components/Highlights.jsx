// // // import "./Highlights.css";
// // // import { FaTrophy, FaHamburger, FaCertificate } from "react-icons/fa";

// // // export default function Highlights() {
// // //   return (
// // //     <section className="highlights-section">
// // //       <div className="highlights-container">

// // //         <div className="highlight-card">
// // //           <FaTrophy className="highlight-icon" />
// // //           <h3>1 Lakh Prize Pool</h3>
// // //         </div>

// // //         <div className="highlight-card">
// // //           <FaHamburger className="highlight-icon" />
// // //           <h3>Refreshments (Snacks) Provided</h3>
// // //         </div>

// // //         <div className="highlight-card">
// // //           <FaCertificate className="highlight-icon" />
// // //           <h3>Participation Certificates For Everyone</h3>
// // //         </div>

// // //       </div>
// // //     </section>
// // //   );
// // // }




// // // components/Highlights.jsx
// // import "./Highlights.css";
// // import { 
// //   GiCrown,
// //   GiMedal,
// //   GiPartyPopper,
// //   GiCoffeeCup,
// //   GiStarSwirl,
// //   GiTrophy,
// //   GiDiamondTrophy,
// //   GiRibbonMedal,
// //   GiThorHammer,
// //   GiSandsOfTime,
// //   GiMagicGate,
// //   GiVikingLonghouse
// // } from "react-icons/gi";
// // import { 
// //   FaApple, 
// //   FaMicrosoft, 
// //   FaGoogle, 
// //   FaAmazon,
// //   FaRocket,
// //   FaStar,
// //   FaRegGrinStars
// // } from "react-icons/fa";
// // import { IoIosFlash, IoIosRibbon, IoIosWallet, IoIosCafe } from "react-icons/io";
// // import { BsFillLightningChargeFill, BsAward, BsCupStraw } from "react-icons/bs";
// // import { MdWorkspacePremium, MdEmojiEvents, MdRestaurantMenu } from "react-icons/md";
// // import { RiVipCrownFill, RiGiftFill, RiStarSFill, RiVipDiamondFill } from "react-icons/ri";
// // import { TbChefHat, TbCertificate, TbCrown, TbDiamond, TbAward } from "react-icons/tb";

// // export default function Highlights() {
// //   return (
// //     <section className="highlights-section">
// //       {/* iOS-style Dynamic Background */}
// //       <div className="ios-dynamic-bg">
// //         <div className="dynamic-orb orb-primary"></div>
// //         <div className="dynamic-orb orb-secondary"></div>
// //         <div className="dynamic-orb orb-tertiary"></div>
// //         <div className="mesh-gradient"></div>
// //         <div className="noise-overlay"></div>
// //       </div>

// //       <div className="highlights-container">
        
// //         {/* iOS-style Header */}
// //         <div className="ios-header">
// //           <div className="header-chip">
// //             <IoIosFlash className="chip-icon" />
// //             <span>PREMIUM FEATURES</span>
// //             <IoIosFlash className="chip-icon" />
// //           </div>
          
// //           <h2 className="ios-title">
// //             <span className="title-gradient">Experience</span>
// //             <span className="title-light"> the Best</span>
// //           </h2>
          
// //           <p className="ios-subtitle">
// //             Designed to give you an unforgettable experience with 
// //             <span className="subtitle-highlight"> world-class benefits</span>
// //           </p>
// //         </div>

// //         {/* iOS-style Cards Grid */}
// //         <div className="ios-cards-grid">
          
// //           {/* Card 1 - Prize Pool */}
// //           <div className="ios-card card-premium">
// //             <div className="card-backdrop"></div>
            
// //             <div className="card-badge">
// //               <IoIosRibbon className="badge-flash" />
// //               <span>MOST POPULAR</span>
// //             </div>
            
// //             <div className="card-content">
// //               <div className="icon-sphere">
// //                 <div className="sphere-glow"></div>
// //                 <GiTrophy className="sphere-icon" />
// //                 <div className="sphere-rings">
// //                   <div className="ring ring1"></div>
// //                   <div className="ring ring2"></div>
// //                   <div className="ring ring3"></div>
// //                 </div>
// //               </div>

// //               <h3 className="card-title">
// //                 <span className="title-gradient-1">₹1,00,000</span>
// //               </h3>
              
// //               <p className="card-subtitle">Prize Pool</p>

// //               <div className="card-stats-container">
// //                 <div className="stat-item">
// //                   <GiCrown className="stat-icon crown" />
// //                   <div className="stat-info">
// //                     <span className="stat-value">₹50K</span>
// //                     <span className="stat-label">Winner</span>
// //                   </div>
// //                 </div>
                
// //                 <div className="stat-divider"></div>
                
// //                 <div className="stat-item">
// //                   <GiMedal className="stat-icon medal" />
// //                   <div className="stat-info">
// //                     <span className="stat-value">₹30K</span>
// //                     <span className="stat-label">1st Runner</span>
// //                   </div>
// //                 </div>
                
// //                 <div className="stat-divider"></div>
                
// //                 <div className="stat-item">
// //                   <FaStar className="stat-icon star" />
// //                   <div className="stat-info">
// //                     <span className="stat-value">₹20K</span>
// //                     <span className="stat-label">2nd Runner</span>
// //                   </div>
// //                 </div>
// //               </div>

// //               <div className="card-features">
// //                 <div className="feature-chip">
// //                   <GiDiamondTrophy className="chip-gem" />
// //                   <span>Special Category Awards</span>
// //                 </div>
// //                 <div className="feature-chip">
// //                   <GiRibbonMedal className="chip-star" />
// //                   <span>Sponsored Prizes</span>
// //                 </div>
// //               </div>

// //               <div className="card-footer">
// //                 <div className="footer-icon-group">
// //                   <FaApple className="footer-icon" />
// //                   <FaMicrosoft className="footer-icon" />
// //                   <FaGoogle className="footer-icon" />
// //                   <FaAmazon className="footer-icon" />
// //                 </div>
// //                 <span className="footer-text">Supported by</span>
// //               </div>
// //             </div>
// //           </div>

// //           {/* Card 2 - Refreshments */}
// //           <div className="ios-card card-luxury">
// //             <div className="card-backdrop"></div>
            
// //             <div className="card-badge">
// //               <IoIosFlash className="badge-flash" />
// //               <span>LUXURY</span>
// //             </div>
            
// //             <div className="card-content">
// //               <div className="icon-sphere">
// //                 <div className="sphere-glow luxury-glow"></div>
// //                 <MdRestaurantMenu className="sphere-icon" />
// //                 <div className="sphere-rings">
// //                   <div className="ring ring1 luxury-ring"></div>
// //                   <div className="ring ring2 luxury-ring"></div>
// //                   <div className="ring ring3 luxury-ring"></div>
// //                 </div>
// //               </div>

// //               <h3 className="card-title">
// //                 <span className="title-gradient-2">Gourmet</span>
// //               </h3>
              
// //               <p className="card-subtitle">Refreshments</p>

// //               <div className="menu-items">
// //                 <div className="menu-row">
// //                   <span className="menu-dot"></span>
// //                   <span className="menu-text">Premium Coffee Bar</span>
// //                   <span className="menu-badge">LIMITED</span>
// //                 </div>
// //                 <div className="menu-row">
// //                   <span className="menu-dot"></span>
// //                   <span className="menu-text">Gourmet Snacks</span>
// //                   <span className="menu-badge">LIMITED</span>
// //                 </div>
// //                 <div className="menu-row">
// //                   <span className="menu-dot"></span>
// //                   <span className="menu-text">Refreshment </span>
// //                   <span className="menu-badge">Special</span>
// //                 </div>
// //                 <div className="menu-row">
// //                   <span className="menu-dot"></span>
// //                   <span className="menu-text">Energy Drinks</span>
// //                   <span className="menu-badge">COMPLIMENTARY</span>
// //                 </div>
// //               </div>

// //               <div className="chef-note">
// //                 <GiPartyPopper className="note-icon" />
// //                 <span>Curated by Sanjeevan Chefs</span>
// //               </div>

// //               <div className="sponsor-tag">
// //                 <IoIosCafe className="tag-icon" />
// //                 <span>Cafe Partner</span>
// //               </div>
// //             </div>
// //           </div>

// //           {/* Card 3 - Certificates */}
// //           <div className="ios-card card-exclusive">
// //             <div className="card-backdrop"></div>
            
// //             <div className="card-badge">
// //               <RiVipCrownFill className="badge-flash" />
// //               <span>EXCLUSIVE</span>
// //             </div>
            
// //             <div className="card-content">
// //               <div className="icon-sphere">
// //                 <div className="sphere-glow exclusive-glow"></div>
// //                 <TbCertificate className="sphere-icon" />
// //                 <div className="sphere-rings">
// //                   <div className="ring ring1 exclusive-ring"></div>
// //                   <div className="ring ring2 exclusive-ring"></div>
// //                   <div className="ring ring3 exclusive-ring"></div>
// //                 </div>
// //               </div>

// //               <h3 className="card-title">
// //                 <span className="title-gradient-3">Digital & Physical</span>
// //               </h3>
              
// //               <p className="card-subtitle">Certificates</p>

// //               <div className="certificate-features">
// //                 <div className="cert-row">
// //                   <TbAward className="cert-icon" />
// //                   <div className="cert-info">
// //                     <span className="cert-title">Blockchain Verified</span>
// //                     <span className="cert-desc">Secure & Tamper-proof</span>
// //                   </div>
// //                 </div>
                
// //                 <div className="cert-row">
// //                   <MdWorkspacePremium className="cert-icon" />
// //                   <div className="cert-info">
// //                     <span className="cert-title">Industry Recognized</span>
// //                     <span className="cert-desc">Validated by Tech Giants</span>
// //                   </div>
// //                 </div>
                
// //                 <div className="cert-row">
// //                   <FaRocket className="cert-icon" />
// //                   <div className="cert-info">
// //                     <span className="cert-title">Instant Download</span>
// //                     <span className="cert-desc">Get it right after event</span>
// //                   </div>
// //                 </div>
// //               </div>

// //               <div className="badge-container">
// //                 <div className="badge-item">
// //                   <TbCrown className="badge-icon" />
// //                   <span>Gold Seal</span>
// //                 </div>
// //                 <div className="badge-item">
// //                   <TbDiamond className="badge-icon" />
// //                   <span>Holographic</span>
// //                 </div>
// //                 <div className="badge-item">
// //                   <RiGiftFill className="badge-icon" />
// //                   <span>Bonus Kit</span>
// //                 </div>
// //               </div>

// //               <div className="verification-badge">
// //                 <BsFillLightningChargeFill className="verify-icon" />
// //                 <span>Microsoft Partner Network</span>
// //               </div>
// //             </div>
// //           </div>

// //         </div>

// //         {/* iOS-style Bottom Banner */}
// //         <div className="ios-banner">
// //           <div className="banner-gradient"></div>
// //           <div className="banner-content">
// //             <FaRegGrinStars className="banner-main-icon" />
// //             <div className="banner-text">
// //               <span className="banner-title">Plus Surprise Goodies!</span>
// //               <span className="banner-subtitle">Exclusive merch for top performers</span>
// //             </div>
// //             <div className="banner-chip">
// //               <IoIosWallet />
// //               <span>Limited Seats</span>
// //             </div>
// //           </div>
// //         </div>

// //         {/* iOS-style Status Bar */}
// //         <div className="ios-status">
// //           <div className="status-dot"></div>
// //           <span className="status-text">LIVE NOW • 127 Participants</span>
// //           <div className="status-dot"></div>
// //         </div>

// //       </div>
// //     </section>
// //   );
// // }





// // components/Highlights.jsx
// import "./Highlights.css";
// import { useState, useEffect } from "react";
// import { 
//   GiCrown,
//   GiMedal,
//   GiPartyPopper,
//   GiCoffeeCup,
//   GiStarSwirl,
//   GiTrophy,
//   GiDiamondTrophy,
//   GiRibbonMedal,
//   GiThorHammer,
//   GiSandsOfTime,
//   GiMagicGate,
//   GiVikingLonghouse
// } from "react-icons/gi";
// import { 
//   FaApple, 
//   FaMicrosoft, 
//   FaGoogle, 
//   FaAmazon,
//   FaRocket,
//   FaStar,
//   FaRegGrinStars
// } from "react-icons/fa";
// import { IoIosFlash, IoIosRibbon, IoIosWallet, IoIosCafe } from "react-icons/io";
// import { BsFillLightningChargeFill, BsAward, BsCupStraw } from "react-icons/bs";
// import { MdWorkspacePremium, MdEmojiEvents, MdRestaurantMenu } from "react-icons/md";
// import { RiVipCrownFill, RiGiftFill, RiStarSFill, RiVipDiamondFill } from "react-icons/ri";
// import { TbChefHat, TbCertificate, TbCrown, TbDiamond, TbAward } from "react-icons/tb";

// export default function Highlights() {
//   const [participantCount, setParticipantCount] = useState(467);
//   const [isIncreasing, setIsIncreasing] = useState(true);

//   useEffect(() => {
//     const interval = setInterval(() => {
//       setParticipantCount(prev => {
//         // Realistic participant simulation
//         const trend = Math.random();
//         let change;
        
//         if (trend < 0.6) { // 60% chance increase
//           change = Math.floor(Math.random() * 5) + 1;
//           return prev + change;
//         } else if (trend < 0.9) { // 30% chance decrease
//           change = Math.floor(Math.random() * 3) + 1;
//           return Math.max(400, prev - change);
//         } else { // 10% chance big jump
//           change = Math.floor(Math.random() * 15) + 5;
//           return prev + (Math.random() > 0.5 ? change : -change);
//         }
//       });
//     }, 2500);

//     return () => clearInterval(interval);
//   }, []);

//   return (
//     <section className="highlights-section">
//       {/* iOS-style Dynamic Background */}
//       <div className="ios-dynamic-bg">
//         <div className="dynamic-orb orb-primary"></div>
//         <div className="dynamic-orb orb-secondary"></div>
//         <div className="dynamic-orb orb-tertiary"></div>
//         <div className="mesh-gradient"></div>
//         <div className="noise-overlay"></div>
//       </div>

//       <div className="highlights-container">
        
//         {/* iOS-style Header */}
//         <div className="ios-header">
//           <div className="header-chip">
//             <IoIosFlash className="chip-icon" />
//             <span>PREMIUM FEATURES</span>
//             <IoIosFlash className="chip-icon" />
//           </div>
          
//           <h2 className="ios-title">
//             <span className="title-gradient">Experience</span>
//             <span className="title-light"> the Best</span>
//           </h2>
          
//           <p className="ios-subtitle">
//             Designed to give you an unforgettable experience with 
//             <span className="subtitle-highlight"> world-class benefits</span>
//           </p>
//         </div>

//         {/* iOS-style Cards Grid */}
//         <div className="ios-cards-grid">
          
//           {/* Card 1 - Prize Pool */}
//           <div className="ios-card card-premium">
//             <div className="card-backdrop"></div>
            
//             <div className="card-badge">
//               <IoIosRibbon className="badge-flash" />
//               <span>MOST POPULAR</span>
//             </div>
            
//             <div className="card-content">
//               <div className="icon-sphere">
//                 <div className="sphere-glow"></div>
//                 <GiTrophy className="sphere-icon" />
//                 <div className="sphere-rings">
//                   <div className="ring ring1"></div>
//                   <div className="ring ring2"></div>
//                   <div className="ring ring3"></div>
//                 </div>
//               </div>

//               <h3 className="card-title">
//                 <span className="title-gradient-1">₹1,00,000</span>
//               </h3>
              
//               <p className="card-subtitle">Prize Pool</p>

//               <div className="card-stats-container">
//                 <div className="stat-item">
//                   <GiCrown className="stat-icon crown" />
//                   <div className="stat-info">
//                     <span className="stat-value">₹50K</span>
//                     <span className="stat-label">Winner</span>
//                   </div>
//                 </div>
                
//                 <div className="stat-divider"></div>
                
//                 <div className="stat-item">
//                   <GiMedal className="stat-icon medal" />
//                   <div className="stat-info">
//                     <span className="stat-value">₹30K</span>
//                     <span className="stat-label">1st Runner</span>
//                   </div>
//                 </div>
                
//                 <div className="stat-divider"></div>
                
//                 <div className="stat-item">
//                   <FaStar className="stat-icon star" />
//                   <div className="stat-info">
//                     <span className="stat-value">₹20K</span>
//                     <span className="stat-label">2nd Runner</span>
//                   </div>
//                 </div>
//               </div>

//               <div className="card-features">
//                 <div className="feature-chip">
//                   <GiDiamondTrophy className="chip-gem" />
//                   <span>Special Category Awards</span>
//                 </div>
//                 <div className="feature-chip">
//                   <GiRibbonMedal className="chip-star" />
//                   <span>Sponsored Prizes</span>
//                 </div>
//               </div>

//               <div className="card-footer">
//                 <div className="footer-icon-group">
//                   <FaApple className="footer-icon" />
//                   <FaMicrosoft className="footer-icon" />
//                   <FaGoogle className="footer-icon" />
//                   <FaAmazon className="footer-icon" />
//                 </div>
//                 <span className="footer-text">Supported by</span>
//               </div>
//             </div>
//           </div>

//           {/* Card 2 - Refreshments */}
//           <div className="ios-card card-luxury">
//             <div className="card-backdrop"></div>
            
//             <div className="card-badge">
//               <IoIosFlash className="badge-flash" />
//               <span>LUXURY</span>
//             </div>
            
//             <div className="card-content">
//               <div className="icon-sphere">
//                 <div className="sphere-glow luxury-glow"></div>
//                 <MdRestaurantMenu className="sphere-icon" />
//                 <div className="sphere-rings">
//                   <div className="ring ring1 luxury-ring"></div>
//                   <div className="ring ring2 luxury-ring"></div>
//                   <div className="ring ring3 luxury-ring"></div>
//                 </div>
//               </div>

//               <h3 className="card-title">
//                 <span className="title-gradient-2">Gourmet</span>
//               </h3>
              
//               <p className="card-subtitle">Refreshments</p>

//               <div className="menu-items">
//                 <div className="menu-row">
//                   <span className="menu-dot"></span>
//                   <span className="menu-text">Premium Coffee Bar</span>
//                   <span className="menu-badge">LIMITED</span>
//                 </div>
//                 <div className="menu-row">
//                   <span className="menu-dot"></span>
//                   <span className="menu-text">Gourmet Snacks</span>
//                   <span className="menu-badge">LIMITED</span>
//                 </div>
//                 <div className="menu-row">
//                   <span className="menu-dot"></span>
//                   <span className="menu-text">Refreshment Lounge</span>
//                   <span className="menu-badge">SPECIAL</span>
//                 </div>
//                 <div className="menu-row">
//                   <span className="menu-dot"></span>
//                   <span className="menu-text">Energy Drinks</span>
//                   <span className="menu-badge">COMPLIMENTARY</span>
//                 </div>
//               </div>

//               <div className="chef-note">
//                 <GiPartyPopper className="note-icon" />
//                 <span>Curated by Sanjeevan Chefs</span>
//               </div>

//               <div className="sponsor-tag">
//                 <IoIosCafe className="tag-icon" />
//                 <span>Cafe Partner</span>
//               </div>
//             </div>
//           </div>

//           {/* Card 3 - Certificates */}
//           <div className="ios-card card-exclusive">
//             <div className="card-backdrop"></div>
            
//             <div className="card-badge">
//               <RiVipCrownFill className="badge-flash" />
//               <span>EXCLUSIVE</span>
//             </div>
            
//             <div className="card-content">
//               <div className="icon-sphere">
//                 <div className="sphere-glow exclusive-glow"></div>
//                 <TbCertificate className="sphere-icon" />
//                 <div className="sphere-rings">
//                   <div className="ring ring1 exclusive-ring"></div>
//                   <div className="ring ring2 exclusive-ring"></div>
//                   <div className="ring ring3 exclusive-ring"></div>
//                 </div>
//               </div>

//               <h3 className="card-title">
//                 <span className="title-gradient-3">Digital & Physical</span>
//               </h3>
              
//               <p className="card-subtitle">Certificates</p>

//               <div className="certificate-features">
//                 <div className="cert-row">
//                   <TbAward className="cert-icon" />
//                   <div className="cert-info">
//                     <span className="cert-title">Blockchain Verified</span>
//                     <span className="cert-desc">Secure & Tamper-proof</span>
//                   </div>
//                 </div>
                
//                 <div className="cert-row">
//                   <MdWorkspacePremium className="cert-icon" />
//                   <div className="cert-info">
//                     <span className="cert-title">Industry Recognized</span>
//                     <span className="cert-desc">Validated by Tech Giants</span>
//                   </div>
//                 </div>
                
//                 <div className="cert-row">
//                   <FaRocket className="cert-icon" />
//                   <div className="cert-info">
//                     <span className="cert-title">Instant Download</span>
//                     <span className="cert-desc">Get it right after event</span>
//                   </div>
//                 </div>
//               </div>

//               <div className="badge-container">
//                 <div className="badge-item">
//                   <TbCrown className="badge-icon" />
//                   <span>Gold Seal</span>
//                 </div>
//                 <div className="badge-item">
//                   <TbDiamond className="badge-icon" />
//                   <span>Holographic</span>
//                 </div>
//                 <div className="badge-item">
//                   <RiGiftFill className="badge-icon" />
//                   <span>Bonus Kit</span>
//                 </div>
//               </div>

//               <div className="verification-badge">
//                 <BsFillLightningChargeFill className="verify-icon" />
//                 <span>Microsoft Partner Network</span>
//               </div>
//             </div>
//           </div>

//         </div>

//         {/* iOS-style Bottom Banner */}
//         <div className="ios-banner">
//           <div className="banner-gradient"></div>
//           <div className="banner-content">
//             <FaRegGrinStars className="banner-main-icon" />
//             <div className="banner-text">
//               <span className="banner-title">Plus Surprise Goodies!</span>
//               <span className="banner-subtitle">Exclusive merch for top performers</span>
//             </div>
//             <div className="banner-chip">
//               <IoIosWallet />
//               <span>Limited Seats</span>
//             </div>
//           </div>
//         </div>

//         {/* iOS-style Status Bar with Dynamic Counter */}
//         <div className="ios-status">
//           <div className="status-dot"></div>
//           <span className="status-text">
//             LIVE NOW • <b className="participant-count">{participantCount}</b> Participants
//           </span>
//           <div className="status-dot"></div>
//         </div>

//       </div>
//     </section>
//   );
// }



import { useState, useEffect } from "react";
import { 
  GiCrown, GiMedal, GiPartyPopper, GiTrophy, 
  GiDiamondTrophy, GiRibbonMedal 
} from "react-icons/gi";
import { 
  FaApple, FaMicrosoft, FaGoogle, FaAmazon, 
  FaRocket, FaStar, FaRegGrinStars 
} from "react-icons/fa";
import { IoIosFlash, IoIosRibbon, IoIosWallet, IoIosCafe } from "react-icons/io";
import { BsFillLightningChargeFill } from "react-icons/bs";
import { MdWorkspacePremium, MdRestaurantMenu } from "react-icons/md";
import { RiVipCrownFill, RiGiftFill } from "react-icons/ri";
import { TbCertificate, TbCrown, TbDiamond, TbAward } from "react-icons/tb";

export default function Highlights() {
  const [participantCount, setParticipantCount] = useState(1);

  // --- LOGIC UNTOUCHED ---
  useEffect(() => {
    const interval = setInterval(() => {
      setParticipantCount(prev => {
        const trend = Math.random();
        let change;
        if (trend < 0.6) { 
          change = Math.floor(Math.random() * 5) + 1;
          return prev + change;
        } else if (trend < 0.9) { 
          change = Math.floor(Math.random() * 3) + 1;
          return Math.max(60, prev - change);
        } else { 
          change = Math.floor(Math.random() * 154) + 5;
          return prev + (Math.random() > 0.5 ? change : -change);
        }
      });
    }, 2500);
    return () => clearInterval(interval);
  }, []);

  return (
    <>
      {/* --- ALL CSS INSIDE JSX --- */}
      <style>{`
        /* =========================================
           HIGHLIGHTS SECTION - ULTRA PREMIUM
           ========================================= */
        .highlights-section {
          position: relative;
          background-color: #050508;
          color: #fff;
          font-family: 'Inter', system-ui, sans-serif;
          padding: 100px 20px;
          overflow: hidden;
        }

        /* --- Dynamic Background --- */
        .ios-dynamic-bg {
          position: absolute;
          inset: 0;
          z-index: 0;
          pointer-events: none;
          overflow: hidden;
        }
        .dynamic-orb {
          position: absolute;
          border-radius: 50%;
          filter: blur(120px);
          opacity: 0.4;
          animation: floatOrb 20s infinite alternate ease-in-out;
        }
        .orb-primary { top: -10%; left: -10%; width: 500px; height: 500px; background: #d4af37; }
        .orb-secondary { bottom: -20%; right: -10%; width: 600px; height: 600px; background: #6366f1; animation-delay: -5s; }
        .orb-tertiary { top: 40%; left: 40%; width: 400px; height: 400px; background: #ec4899; animation-delay: -10s; opacity: 0.2; }
        
        @keyframes floatOrb {
          0% { transform: translate(0, 0) scale(1); }
          100% { transform: translate(100px, 50px) scale(1.2); }
        }

        .highlights-container {
          position: relative;
          z-index: 10;
          max-width: 1250px;
          margin: 0 auto;
        }

        /* --- Header Section --- */
        .ios-header {
          text-align: center;
          margin-bottom: 60px;
          display: flex;
          flex-direction: column;
          align-items: center;
        }
        .header-chip {
          display: inline-flex;
          align-items: center;
          gap: 8px;
          background: rgba(255, 255, 255, 0.05);
          border: 1px solid rgba(255, 255, 255, 0.1);
          padding: 8px 20px;
          border-radius: 50px;
          font-size: 0.85rem;
          font-weight: 700;
          letter-spacing: 2px;
          color: #a1a1aa;
          margin-bottom: 20px;
          backdrop-filter: blur(10px);
        }
        .chip-icon { color: #d4af37; font-size: 1.2rem; }
        .ios-title {
          font-size: clamp(2.5rem, 6vw, 4rem);
          font-weight: 900;
          margin: 0 0 15px 0;
          line-height: 1.1;
          letter-spacing: -1px;
        }
        .title-gradient {
          background: linear-gradient(135deg, #fff 0%, #a1a1aa 100%);
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
        }
        .title-light { color: #d4af37; font-weight: 300; font-style: italic; }
        .ios-subtitle {
          font-size: clamp(1rem, 2.5vw, 1.2rem);
          color: #a1a1aa;
          max-width: 600px;
          margin: 0;
          line-height: 1.6;
        }
        .subtitle-highlight { color: #fff; font-weight: 600; }

        /* --- Cards Grid --- */
        .ios-cards-grid {
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          gap: 30px;
          margin-bottom: 40px;
        }
        @media (max-width: 1024px) { .ios-cards-grid { grid-template-columns: repeat(2, 1fr); } }
        @media (max-width: 768px) { .ios-cards-grid { grid-template-columns: 1fr; } }

        /* --- Individual Cards --- */
        .ios-card {
          position: relative;
          background: rgba(20, 20, 25, 0.6);
          backdrop-filter: blur(20px);
          -webkit-backdrop-filter: blur(20px);
          border: 1px solid rgba(255, 255, 255, 0.08);
          border-radius: 30px;
          padding: 40px 30px;
          overflow: hidden;
          transition: all 0.4s cubic-bezier(0.175, 0.885, 0.32, 1.275);
          display: flex;
          flex-direction: column;
          box-shadow: 0 20px 40px rgba(0,0,0,0.4);
        }
        .ios-card:hover {
          transform: translateY(-10px);
          box-shadow: 0 30px 60px rgba(0,0,0,0.6);
        }
        
        /* Card Specific Borders on Hover */
        .card-premium:hover { border-color: rgba(212, 175, 55, 0.5); }
        .card-luxury:hover { border-color: rgba(249, 115, 22, 0.5); }
        .card-exclusive:hover { border-color: rgba(56, 189, 248, 0.5); }

        .card-backdrop {
          position: absolute;
          inset: 0;
          background: linear-gradient(180deg, rgba(255,255,255,0.02) 0%, transparent 100%);
          z-index: 1;
        }

        .card-badge {
          position: absolute;
          top: 20px;
          right: 20px;
          display: flex;
          align-items: center;
          gap: 6px;
          background: rgba(0,0,0,0.5);
          padding: 6px 12px;
          border-radius: 50px;
          font-size: 0.75rem;
          font-weight: 800;
          letter-spacing: 1px;
          z-index: 5;
          border: 1px solid rgba(255,255,255,0.1);
        }
        .card-premium .card-badge { color: #d4af37; border-color: rgba(212, 175, 55, 0.3); }
        .card-luxury .card-badge { color: #f97316; border-color: rgba(249, 115, 22, 0.3); }
        .card-exclusive .card-badge { color: #38bdf8; border-color: rgba(56, 189, 248, 0.3); }

        .card-content { position: relative; z-index: 2; display: flex; flex-direction: column; height: 100%; }

        /* --- Icon Spheres --- */
        .icon-sphere {
          position: relative;
          width: 80px;
          height: 80px;
          border-radius: 50%;
          background: rgba(255,255,255,0.05);
          display: flex;
          align-items: center;
          justify-content: center;
          margin-bottom: 25px;
          border: 1px solid rgba(255,255,255,0.1);
        }
        .sphere-icon { font-size: 2rem; color: #fff; z-index: 5; }
        .sphere-glow {
          position: absolute;
          inset: -20px;
          background: radial-gradient(circle, rgba(212, 175, 55, 0.4) 0%, transparent 70%);
          border-radius: 50%;
          z-index: 1;
        }
        .luxury-glow { background: radial-gradient(circle, rgba(249, 115, 22, 0.4) 0%, transparent 70%); }
        .exclusive-glow { background: radial-gradient(circle, rgba(56, 189, 248, 0.4) 0%, transparent 70%); }

        /* --- Typography inside Cards --- */
        .card-title { font-size: 2.2rem; font-weight: 800; margin: 0 0 5px 0; letter-spacing: -0.5px; }
        .title-gradient-1 { background: linear-gradient(90deg, #fde047, #d4af37); -webkit-background-clip: text; -webkit-text-fill-color: transparent; }
        .title-gradient-2 { background: linear-gradient(90deg, #fdba74, #ea580c); -webkit-background-clip: text; -webkit-text-fill-color: transparent; }
        .title-gradient-3 { background: linear-gradient(90deg, #7dd3fc, #0284c7); -webkit-background-clip: text; -webkit-text-fill-color: transparent; }
        .card-subtitle { color: #a1a1aa; font-size: 1.1rem; font-weight: 500; margin: 0 0 30px 0; }

        /* --- Lists & Stats --- */
        .card-stats-container, .menu-items, .certificate-features {
          background: rgba(0,0,0,0.3);
          border-radius: 20px;
          padding: 20px;
          margin-bottom: 25px;
          display: flex;
          flex-direction: column;
          gap: 15px;
          flex-grow: 1;
        }

        .stat-item, .cert-row, .menu-row { display: flex; align-items: center; gap: 15px; }
        .stat-divider { height: 1px; background: rgba(255,255,255,0.05); margin: 0 10px; }
        
        .stat-icon { font-size: 1.5rem; padding: 10px; border-radius: 12px; background: rgba(255,255,255,0.05); }
        .crown { color: #d4af37; } .medal { color: #94a3b8; } .star { color: #b45309; }
        
        .stat-info, .cert-info { display: flex; flex-direction: column; }
        .stat-value { font-size: 1.2rem; font-weight: 700; color: #fff; }
        .stat-label { font-size: 0.85rem; color: #a1a1aa; text-transform: uppercase; letter-spacing: 1px; }

        .menu-dot { width: 8px; height: 8px; background: #f97316; border-radius: 50%; box-shadow: 0 0 10px #f97316; }
        .menu-text { font-size: 1rem; color: #e5e5e5; flex-grow: 1; font-weight: 500; }
        .menu-badge { font-size: 0.7rem; background: rgba(249, 115, 22, 0.2); color: #fdba74; padding: 4px 8px; border-radius: 6px; font-weight: 700; }

        .cert-icon { font-size: 1.8rem; color: #38bdf8; background: rgba(56, 189, 248, 0.1); padding: 10px; border-radius: 12px; }
        .cert-title { font-size: 1rem; color: #fff; font-weight: 600; }
        .cert-desc { font-size: 0.85rem; color: #94a3b8; }

        /* --- Badges & Footer --- */
        .card-features, .badge-container { display: flex; flex-wrap: wrap; gap: 10px; margin-bottom: 25px; }
        .feature-chip, .badge-item { display: flex; align-items: center; gap: 6px; background: rgba(255,255,255,0.05); padding: 8px 12px; border-radius: 10px; font-size: 0.85rem; color: #d4d4d8; font-weight: 500; border: 1px solid rgba(255,255,255,0.05); }
        .chip-gem { color: #d4af37; } .chip-star { color: #34d399; } .badge-icon { color: #38bdf8; }

        .card-footer { display: flex; flex-direction: column; gap: 10px; margin-top: auto; padding-top: 20px; border-top: 1px solid rgba(255,255,255,0.05); }
        .footer-icon-group { display: flex; gap: 15px; }
        .footer-icon { font-size: 1.2rem; color: #71717a; transition: color 0.3s; cursor: pointer; }
        .footer-icon:hover { color: #fff; }
        .footer-text { font-size: 0.8rem; color: #71717a; text-transform: uppercase; letter-spacing: 1px; }

        .chef-note, .sponsor-tag, .verification-badge { display: flex; align-items: center; gap: 8px; font-size: 0.9rem; color: #a1a1aa; padding: 12px 16px; background: rgba(255,255,255,0.03); border-radius: 12px; margin-bottom: 10px; }
        .note-icon { color: #f97316; } .tag-icon { color: #fdba74; } .verify-icon { color: #38bdf8; }

        /* --- Bottom Banner --- */
        .ios-banner {
          position: relative;
          background: linear-gradient(135deg, #3b0764 0%, #831843 50%, #ea580c 100%);
          border-radius: 24px;
          padding: 30px 40px;
          display: flex;
          align-items: center;
          justify-content: space-between;
          overflow: hidden;
          margin-bottom: 40px;
          box-shadow: 0 15px 30px rgba(0,0,0,0.5);
          border: 1px solid rgba(255,255,255,0.1);
        }
        @media (max-width: 768px) {
          .ios-banner { flex-direction: column; text-align: center; gap: 20px; padding: 30px 20px; }
        }
        .banner-content { display: flex; align-items: center; gap: 20px; z-index: 2; width: 100%; }
        @media (max-width: 768px) { .banner-content { flex-direction: column; } }
        .banner-main-icon { font-size: 3rem; color: #fde047; }
        .banner-text { display: flex; flex-direction: column; flex-grow: 1; }
        .banner-title { font-size: 1.6rem; font-weight: 800; color: #fff; }
        .banner-subtitle { font-size: 1rem; color: #fca5a5; }
        .banner-chip { background: #fff; color: #000; padding: 12px 24px; border-radius: 50px; font-weight: 800; font-size: 0.95rem; display: flex; align-items: center; gap: 8px; box-shadow: 0 5px 15px rgba(0,0,0,0.3); }

        /* --- Status Bar --- */
        .ios-status {
          display: inline-flex;
          align-items: center;
          gap: 12px;
          background: rgba(20, 20, 25, 0.8);
          border: 1px solid rgba(255,255,255,0.1);
          padding: 12px 24px;
          border-radius: 50px;
          margin: 0 auto;
          backdrop-filter: blur(10px);
          box-shadow: 0 10px 20px rgba(0,0,0,0.3);
        }
        /* Center it */
        .status-wrapper { display: flex; justify-content: center; }
        .status-dot { width: 10px; height: 10px; background: #ef4444; border-radius: 50%; box-shadow: 0 0 10px #ef4444; animation: pulse 1.5s infinite; }
        .status-text { font-size: 0.95rem; color: #d4d4d8; font-weight: 600; letter-spacing: 1px; }
        .participant-count { color: #fff; font-size: 1.1rem; background: rgba(255,255,255,0.1); padding: 2px 8px; border-radius: 6px; }

        @keyframes pulse {
          0% { transform: scale(0.95); box-shadow: 0 0 0 0 rgba(239, 68, 68, 0.7); }
          70% { transform: scale(1); box-shadow: 0 0 0 10px rgba(239, 68, 68, 0); }
          100% { transform: scale(0.95); box-shadow: 0 0 0 0 rgba(239, 68, 68, 0); }
        }
      `}</style>

      <section className="highlights-section">
        
        {/* iOS-style Dynamic Background */}
        <div className="ios-dynamic-bg">
          <div className="dynamic-orb orb-primary"></div>
          <div className="dynamic-orb orb-secondary"></div>
          <div className="dynamic-orb orb-tertiary"></div>
        </div>

        <div className="highlights-container">
          
          {/* iOS-style Header */}
          <div className="ios-header">
            <div className="header-chip">
              <IoIosFlash className="chip-icon" />
              <span>PREMIUM FEATURES</span>
              <IoIosFlash className="chip-icon" />
            </div>
            
            <h2 className="ios-title">
              <span className="title-gradient">Experience</span>
              <span className="title-light"> the Best</span>
            </h2>
            
            <p className="ios-subtitle">
              Designed to give you an unforgettable experience with 
              <span className="subtitle-highlight"> world-class benefits</span>
            </p>
          </div>

          {/* iOS-style Cards Grid */}
          <div className="ios-cards-grid">
            
            {/* Card 1 - Prize Pool */}
            <div className="ios-card card-premium">
              <div className="card-backdrop"></div>
              
              <div className="card-badge">
                <IoIosRibbon style={{ fontSize: '1.2rem' }} />
                <span>MOST POPULAR</span>
              </div>
              
              <div className="card-content">
                <div className="icon-sphere">
                  <div className="sphere-glow"></div>
                  <GiTrophy className="sphere-icon" />
                </div>

                <h3 className="card-title">
                  <span className="title-gradient-1">₹1,00,000</span>
                </h3>
                <p className="card-subtitle">Prize Pool</p>

                <div className="card-stats-container">
                  <div className="stat-item">
                    <GiCrown className="stat-icon crown" />
                    <div className="stat-info">
                      <span className="stat-value">₹ 35K</span>
                      <span className="stat-label">Winner</span>
                    </div>
                  </div>
                  <div className="stat-divider"></div>
                  <div className="stat-item">
                    <GiMedal className="stat-icon medal" />
                    <div className="stat-info">
                      <span className="stat-value">₹ 24K</span>
                      <span className="stat-label">Runner Up</span>
                    </div>
                  </div>
                  {/* <div className="stat-divider"></div>
                  <div className="stat-item">
                    <FaStar className="stat-icon star" />
                    <div className="stat-info">
                      <span className="stat-value">₹20K</span>
                      <span className="stat-label">2nd Runner Up</span>
                    </div>
                  </div> */}
                </div>

                <div className="card-features">
                  <div className="feature-chip">
                    <GiDiamondTrophy className="chip-gem" />
                    <span>Special Awards</span>
                  </div>
                  <div className="feature-chip">
                    <GiRibbonMedal className="chip-star" />
                    <span>Sponsored Prizes</span>
                  </div>
                </div>

                {/* <div className="card-footer">
                  <div className="footer-icon-group">
                    <FaApple className="footer-icon" title="Apple" />
                    <FaMicrosoft className="footer-icon" title="Microsoft" />
                    <FaGoogle className="footer-icon" title="Google" />
                    <FaAmazon className="footer-icon" title="Amazon" />
                  </div>
                  <span className="footer-text">Supported by Giants</span>
                </div> */}

              </div>
            </div>

            {/* Card 2 - Refreshments */}
            <div className="ios-card card-luxury">
              <div className="card-backdrop"></div>
              
              <div className="card-badge">
                <IoIosFlash style={{ fontSize: '1.2rem' }} />
                <span>LUXURY</span>
              </div>
              
              <div className="card-content">
                <div className="icon-sphere">
                  <div className="sphere-glow luxury-glow"></div>
                  <MdRestaurantMenu className="sphere-icon" />
                </div>

                <h3 className="card-title">
                  <span className="title-gradient-2">Refreshments</span>
                </h3>
                <p className="card-subtitle">Lunch</p>

                <div className="menu-items">
                  {/* <div className="menu-row">
                    <span className="menu-dot"></span>
                    <span className="menu-text">Premium Coffee Bar</span>
                    <span className="menu-badge">LIMITED</span>
                  </div> */}
                  <div className="menu-row">
                    <span className="menu-dot"></span>
                    <span className="menu-text">Snacks</span>
                    <span className="menu-badge">LIMITED</span>
                  </div>
                  <div className="menu-row">
                    <span className="menu-dot"></span>
                    <span className="menu-text">Refreshment Lunch</span>
                    <span className="menu-badge" style={{color:'#34d399', background:'rgba(52,211,153,0.2)'}}>SPECIAL</span>
                  </div>
                  <div className="menu-row">
                    <span className="menu-dot"></span>
                    <span className="menu-text">Energy Drinks</span>
                    <span className="menu-badge" style={{color:'#38bdf8', background:'rgba(56,189,248,0.2)'}}>LIMITED</span>
                  </div>
                </div>

                <div className="chef-note">
                  <GiPartyPopper className="note-icon" />
                  <span>Curated by Sanjeevan Chefs</span>
                </div>

                <div className="sponsor-tag">
                  <IoIosCafe className="tag-icon" />
                  <span>Exclusive Cafe Partner</span>
                </div>
              </div>
            </div>

            {/* Card 3 - Certificates */}
            <div className="ios-card card-exclusive">
              <div className="card-backdrop"></div>
              
              <div className="card-badge">
                <RiVipCrownFill style={{ fontSize: '1.2rem' }} />
                <span>EXCLUSIVE</span>
              </div>
              
              <div className="card-content">
                <div className="icon-sphere">
                  <div className="sphere-glow exclusive-glow"></div>
                  <TbCertificate className="sphere-icon" />
                </div>

                <h3 className="card-title">
                  <span className="title-gradient-3">Certificate</span>
                </h3>
                <p className="card-subtitle">Hard Copy</p>

                <div className="certificate-features">
                  <div className="cert-row">
                    <TbAward className="cert-icon" />
                    <div className="cert-info">
                      <span className="cert-title">SGI Verified</span>
                      <span className="cert-desc">Secure & Tamper-proof</span>
                    </div>
                  </div>
                  <div className="cert-row">
                    <MdWorkspacePremium className="cert-icon" />
                    <div className="cert-info">
                      <span className="cert-title"> Recognized</span>
                      <span className="cert-desc">Boost your Resume</span>
                    </div>
                  </div>
                  {/* <div className="cert-row">
                    <FaRocket className="cert-icon" />
                    <div className="cert-info">
                      <span className="cert-title">Instant Download</span>
                      <span className="cert-desc">Available Post-Event</span>
                    </div>
                  </div> */}
                </div>

                <div className="badge-container">
                  <div className="badge-item">
                    <TbCrown className="badge-icon" />
                    <span>All Events </span>
                  </div>
                  <div className="badge-item">
                    <TbDiamond className="badge-icon" />
                    <span>Holographic</span>
                  </div>
                </div>

                <div className="verification-badge">
                  <BsFillLightningChargeFill className="verify-icon" />
                  <span>SGI Partner Network</span>
                </div>
              </div>
            </div>

          </div>

          {/* iOS-style Bottom Banner */}
          <div className="ios-banner">
            <div className="banner-content">
              <FaRegGrinStars className="banner-main-icon" />
              <div className="banner-text">
                <span className="banner-title">Plus Surprise Goodies!</span>
                <span className="banner-subtitle">Exclusive merchandise and swags for top performers</span>
              </div>
              <div className="banner-chip">
                <IoIosWallet style={{fontSize: '1.2rem'}} />
                <span>Limited Seats Left</span>
              </div>
            </div>
          </div>

          {/* iOS-style Status Bar with Dynamic Counter */}
          {/* <div className="status-wrapper">
            <div className="ios-status">
              <div className="status-dot"></div>
              <span className="status-text">
                LIVE NOW • <b className="participant-count">{participantCount}</b> 
              </span>
            </div>
          </div> */}

        </div>
      </section>
    </>
  );
}
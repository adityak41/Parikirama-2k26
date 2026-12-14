


// import { useEffect, useState } from "react";
// import { useNavigate, useParams } from "react-router-dom";
// import axios from "axios";
// import qrImage from "../assets/qr.png"; // Path check kar lena
// import API_BASE from "../config/apiBase";

// // --- Clean SVG Icons ---
// const Icons = {
//   Calendar: () => <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="3" y="4" width="18" height="18" rx="2" ry="2"></rect><line x1="16" y1="2" x2="16" y2="6"></line><line x1="8" y1="2" x2="8" y2="6"></line><line x1="3" y1="10" x2="21" y2="10"></line></svg>,
//   Clock: () => <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10"></circle><polyline points="12 6 12 12 16 14"></polyline></svg>,
//   MapPin: () => <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"></path><circle cx="12" cy="10" r="3"></circle></svg>,
//   User: () => <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"></path><circle cx="12" cy="7" r="4"></circle></svg>,
//   Headset: () => <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M3 18v-6a9 9 0 0 1 18 0v6"></path><path d="M21 19a2 2 0 0 1-2 2h-1a2 2 0 0 1-2-2v-3a2 2 0 0 1 2-2h3zM3 19a2 2 0 0 0 2 2h1a2 2 0 0 0 2-2v-3a2 2 0 0 0-2-2H3z"></path></svg>,
//   Phone: () => <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"></path></svg>,
//   WhatsApp: () => <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z"></path></svg>,
//   CheckCircle: () => <svg width="80" height="80" viewBox="0 0 24 24" fill="none" stroke="#22c55e" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"></path><polyline points="22 4 12 14.01 9 11.01"></polyline></svg>,
//   ArrowLeft: () => <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><line x1="19" y1="12" x2="5" y2="12"></line><polyline points="12 19 5 12 12 5"></polyline></svg>
// };

// export default function Register() {
//   const { slug } = useParams();
//   const navigate = useNavigate();
//   const [event, setEvent] = useState(null);

//   // --- STRICT BACKEND LOGIC (UNTOUCHED) ---
//   const [formData, setFormData] = useState({
//     teamName: "", leaderName: "", email: "", phone: "",
//     college: "", department: "", year: "", transactionId: "",
//     teamMembersDetails: []
//   });

//   const [screenshot, setScreenshot] = useState(null);
//   const [showSuccess, setShowSuccess] = useState(false);
//   const [submitting, setSubmitting] = useState(false);
//   const [countdown, setCountdown] = useState(5);
//   const [termsAccepted, setTermsAccepted] = useState(false);
  
//   // --- NEW UI STATES ---
//   const [supportOpen, setSupportOpen] = useState(false);
//   const [progress, setProgress] = useState(0);
//   const [showHeader, setShowHeader] = useState(true);
//   const [lastScrollY, setLastScrollY] = useState(0);

//   // --- API FETCH ---
//   useEffect(() => {
//     axios.get(`${API_BASE}/api/events/${slug}`)
//       .then((res) => setEvent(res.data))
//       .catch((err) => console.log(err));
//   }, [slug]);

//   const maxTeamSize =
//     typeof event?.maxTeamSize === "number" && event.maxTeamSize > 0
//       ? event.maxTeamSize
//       : 1;
//   const maxAdditionalMembers = Math.max(0, maxTeamSize - 1);
//   const [additionalMembersCount, setAdditionalMembersCount] = useState(0);

//   // Clamp additional members when admin changes maxTeamSize
//   useEffect(() => {
//     setAdditionalMembersCount((prev) =>
//       Math.min(Math.max(0, prev), maxAdditionalMembers)
//     );
//   }, [maxAdditionalMembers]);

//   // --- DYNAMIC MEMBERS LOGIC (UNTOUCHED) ---
//   useEffect(() => {
//     setFormData((prev) => {
//       const curr = Array.isArray(prev.teamMembersDetails) ? prev.teamMembersDetails : [];
//       const next = [...curr];
//       next.length = additionalMembersCount;
//       for (let i = 0; i < next.length; i += 1) {
//         const m = next[i] || {};
//         next[i] = {
//           name: typeof m.name === "string" ? m.name : "",
//           email: typeof m.email === "string" ? m.email : "",
//           phone: typeof m.phone === "string" ? m.phone : "",
//           college: typeof m.college === "string" ? m.college : "",
//           department: typeof m.department === "string" ? m.department : "",
//           year: typeof m.year === "string" ? m.year : "",
//         };
//       }
//       return { ...prev, teamMembersDetails: next };
//     });
//   }, [additionalMembersCount]);

//   // --- PROGRESS BAR LOGIC ---
//   useEffect(() => {
//     let filled = 0;
//     let totalFields = 8 + 1 + 1; // 8 inputs + 1 file + 1 checkbox

//     if (formData.teamName.trim()) filled++;
//     if (formData.leaderName.trim()) filled++;
//     if (formData.email.trim()) filled++;
//     if (formData.phone.trim().length >= 10) filled++;
//     if (formData.college.trim()) filled++;
//     if (formData.department.trim()) filled++;
//     if (formData.year.trim()) filled++;
//     if (formData.transactionId.trim()) filled++;
//     if (screenshot) filled++;
//     if (termsAccepted) filled++;

//     if (additionalMembersCount > 0) {
//       totalFields += (additionalMembersCount * 6);
//       formData.teamMembersDetails.forEach(m => {
//         if (m.name.trim()) filled++;
//         if (m.email.trim()) filled++;
//         if (m.phone.trim().length >= 10) filled++;
//         if (m.college.trim()) filled++;
//         if (m.department.trim()) filled++;
//         if (m.year.trim()) filled++;
//       });
//     }

//     const percentage = Math.round((filled / totalFields) * 100);
//     setProgress(percentage > 100 ? 100 : percentage);
//   }, [formData, screenshot, termsAccepted, additionalMembersCount]);

//   // --- SMART STICKY HEADER SCROLL LOGIC ---
//   useEffect(() => {
//     const handleScroll = () => {
//       if (typeof window !== "undefined") {
//         if (window.scrollY > lastScrollY && window.scrollY > 100) {
//           setShowHeader(false); // Scroll down -> Hide
//         } else {
//           setShowHeader(true); // Scroll up -> Show
//         }
//         setLastScrollY(window.scrollY);
//       }
//     };
//     window.addEventListener("scroll", handleScroll);
//     return () => window.removeEventListener("scroll", handleScroll);
//   }, [lastScrollY]);

//   // --- HANDLERS ---
//   const handleChange = (e) => setFormData({ ...formData, [e.target.name]: e.target.value });

//   const handleMemberChange = (index, key, value) => {
//     setFormData((prev) => {
//       const next = Array.isArray(prev.teamMembersDetails) ? [...prev.teamMembersDetails] : [];
//       const m = next[index] || {};
//       next[index] = { ...m, [key]: value };
//       return { ...prev, teamMembersDetails: next };
//     });
//   };

//   const handleFileChange = (e) => {
//     const file = e.target.files[0];
//     if (file) {
//       if (file.size > 600 * 1024) {
//         alert("⚠️ File size exceeds 600KB. Please compress the image and try again.");
//         e.target.value = "";
//         setScreenshot(null);
//       } else {
//         setScreenshot(file);
//       }
//     }
//   };

//   const handleSubmit = async (e) => {
//     e.preventDefault();
//     if (submitting) return;
//     if (!screenshot) { alert("Please upload a valid payment screenshot."); return; }

//     setSubmitting(true);
//     setCountdown(5);

//     const data = new FormData();
//     data.append("slug", slug);
//     Object.keys(formData).forEach((key) => {
//       if (key === "teamMembersDetails") {
//         data.append("teamMembersDetails", JSON.stringify(formData.teamMembersDetails));
//       } else {
//         data.append(key, formData[key]);
//       }
//     });
//     data.append("screenshot", screenshot);

//     try {
//       const start = Date.now();
//       const interval = setInterval(() => setCountdown((c) => (c > 1 ? c - 1 : 1)), 1000);
      
//       await axios.post(`${API_BASE}/api/register`, data); // BACKEND CALL

//       const elapsed = Date.now() - start;
//       const remaining = Math.max(0, 5000 - elapsed);
//       if (remaining > 0) await new Promise((r) => setTimeout(r, remaining));

//       clearInterval(interval);
//       setCountdown(1);
//       setShowSuccess(true);

//       setTimeout(() => {
//         setShowSuccess(false);
//         navigate(-1); // Go back after success
//       }, 3000);
//     } catch (err) {
//       console.log("Registration Failed:", err);
//       alert("Registration Failed ❌");
//     } finally {
//       setSubmitting(false);
//     }
//   };

//   if (!event) {
//     return (
//       <div style={{ backgroundColor: "#0a0a0a", minHeight: "100vh", display: "flex", justifyContent: "center", alignItems: "center", color: "#f97316", fontSize: "1.5rem", fontWeight: "bold" }}>
//         Loading Registration...
//       </div>
//     );
//   }

//   return (
//     <>
//       <style>{`
//         /* --- GLOBAL --- */
//         .reg-page-wrapper { background-color: #0a0a0a; min-height: 100vh; color: #e5e5e5; font-family: 'Montserrat', 'Inter', system-ui, sans-serif; padding: 100px 20px 80px 20px; overflow-x: hidden; }
        
//         /* --- SMART STICKY HEADER & PROGRESS BAR --- */
//         .smart-header { position: fixed; top: 0; left: 0; width: 100%; background: rgba(10, 10, 10, 0.95); backdrop-filter: blur(10px); z-index: 50; transition: transform 0.4s cubic-bezier(0.175, 0.885, 0.32, 1.275); border-bottom: 1px solid #27272a; }
//         .smart-header.hide { transform: translateY(-100%); }
//         .smart-header-content { max-width: 1200px; margin: 0 auto; padding: 15px 20px; display: flex; align-items: center; justify-content: space-between; }
        
//         .back-btn { display: flex; align-items: center; gap: 8px; background: transparent; border: 1px solid #3f3f46; color: #fff; padding: 8px 16px; border-radius: 8px; cursor: pointer; font-weight: 600; font-family: inherit; transition: all 0.3s; }
//         .back-btn:hover { background: #27272a; border-color: #f97316; color: #f97316; }

//         .progress-container { display: flex; align-items: center; gap: 12px; }
//         .progress-text { font-size: 0.95rem; font-weight: 700; color: #a1a1aa; }
//         .progress-text span { color: ${progress === 100 ? '#22c55e' : '#f97316'}; }
//         .progress-bar-bg { width: 150px; height: 6px; background: #27272a; border-radius: 10px; overflow: hidden; }
//         .progress-bar-fill { height: 100%; width: ${progress}%; background: ${progress === 100 ? '#22c55e' : 'linear-gradient(90deg, #f97316, #eab308)'}; transition: width 0.4s ease, background 0.4s ease; }

//         @media (max-width: 600px) { .progress-bar-bg { width: 100px; } }

//         /* --- CONTAINER --- */
//         .reg-container { max-width: 1200px; margin: 0 auto; animation: slideUpFade 0.6s ease-out; }
//         @keyframes slideUpFade { from { opacity: 0; transform: translateY(30px); } to { opacity: 1; transform: translateY(0); } }

//         /* --- HEADER TEXT --- */
//         .reg-header { text-align: center; margin-bottom: 50px; }
//         .reg-tag { color: #f97316; font-size: 1rem; font-weight: 700; letter-spacing: 2px; text-transform: uppercase; margin-bottom: 8px; }
//         .reg-title { font-size: clamp(2rem, 5vw, 3.5rem); font-weight: 900; margin: 0; background: linear-gradient(90deg, #f97316 0%, #eab308 100%); -webkit-background-clip: text; -webkit-text-fill-color: transparent; text-transform: uppercase; letter-spacing: 1px; }
//         .reg-badge { display: inline-block; margin-top: 15px; background: rgba(249, 115, 22, 0.15); border: 1px solid rgba(249, 115, 22, 0.3); padding: 8px 20px; border-radius: 50px; font-size: 1.1rem; font-weight: 600; color: #f4f4f5; }
//         .reg-badge span { color: #eab308; font-weight: 800; }

//         /* --- LAYOUT & CARDS --- */
//         .reg-layout { display: grid; grid-template-columns: 1fr 1.5fr; gap: 40px; align-items: flex-start; }
//         @media (max-width: 900px) { .reg-layout { grid-template-columns: 1fr; } }
//         .reg-card { background: #121214; border: 1px solid #27272a; border-radius: 16px; padding: 30px; margin-bottom: 24px; box-shadow: 0 10px 30px rgba(0,0,0,0.5); transition: border-color 0.3s ease; }
//         .reg-card:hover { border-color: #3f3f46; }
//         .reg-card-title { font-size: 1.5rem; color: #ffffff; margin-bottom: 15px; font-weight: 700; display: flex; align-items: center; gap: 10px; }
//         .reg-card-title::before { content: ""; display: block; width: 8px; height: 24px; background: linear-gradient(180deg, #f97316, #eab308); border-radius: 4px; }
//         .reg-card-text { color: #a1a1aa; font-size: 1.05rem; line-height: 1.6; margin-bottom: 20px; }
        
//         .reg-pill-group { display: flex; flex-direction: column; gap: 12px; }
//         .reg-pill { display: flex; align-items: center; gap: 12px; color: #d4d4d8; font-size: 1.05rem; font-weight: 500; background: #18181b; padding: 12px 16px; border-radius: 8px; border: 1px solid #27272a; }
//         .reg-pill-icon { color: #f97316; display: flex; }
//         .reg-qr-wrapper { background: #ffffff; padding: 15px; border-radius: 12px; display: inline-block; margin: 10px 0 20px 0; box-shadow: 0 0 20px rgba(249, 115, 22, 0.2); }
//         .reg-qr { width: 180px; height: auto; display: block; }
//         .reg-note-list { padding-left: 20px; color: #a1a1aa; font-size: 0.95rem; line-height: 1.8; }
//         .reg-note-list li::marker { color: #f97316; }

//         /* --- FORM FIELDS --- */
//         .reg-grid-2 { display: grid; grid-template-columns: 1fr 1fr; gap: 20px; margin-bottom: 20px; }
//         @media (max-width: 600px) { .reg-grid-2 { grid-template-columns: 1fr; gap: 15px; } }
        
//         .reg-label { display: block; font-size: 0.9rem; color: #d4d4d8; margin-bottom: 8px; font-weight: 600; text-transform: uppercase; letter-spacing: 1px; }
//         .req-star { color: #ef4444; margin-left: 4px; font-size: 1.1rem; }

//         .reg-input { width: 100%; background: #09090b; border: 1px solid #27272a; color: #ffffff; padding: 14px 16px; border-radius: 8px; font-size: 1rem; transition: all 0.3s ease; box-sizing: border-box; font-family: inherit; }
//         .reg-input:focus { outline: none; border-color: #f97316; box-shadow: 0 0 0 3px rgba(249, 115, 22, 0.15); }
//         .reg-input::placeholder { color: #52525b; }
//         .reg-input:invalid:not(:placeholder-shown) { border-color: #ef4444; }

//         .reg-select { cursor: pointer; appearance: none; background-image: url("data:image/svg+xml;charset=UTF-8,%3csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none' stroke='%23f97316' stroke-width='2' stroke-linecap='round' stroke-linejoin='round'%3e%3cpolyline points='6 9 12 15 18 9'%3e%3c/polyline%3e%3c/svg%3e"); background-repeat: no-repeat; background-position: right 16px center; background-size: 16px; }
//         .reg-member-box { background: rgba(255, 255, 255, 0.02); border: 1px dashed #3f3f46; padding: 20px; border-radius: 12px; margin-bottom: 20px; }
//         .reg-member-title { font-size: 1.1rem; color: #f97316; font-weight: 700; margin-bottom: 15px; display: flex; align-items: center; gap: 8px; }

//         .file-warning { color: #ef4444; font-size: 0.85rem; margin-bottom: 8px; display: flex; align-items: center; gap: 5px; font-weight: 600; }
//         .reg-file-input { padding: 10px; }
//         .reg-file-input::file-selector-button { background: #27272a; color: white; border: none; padding: 8px 16px; border-radius: 6px; margin-right: 15px; cursor: pointer; font-weight: 600; transition: background 0.3s; }
//         .reg-file-input::file-selector-button:hover { background: #3f3f46; }

//         /* --- CHECKBOX --- */
//         .reg-checkbox-wrapper { display: flex; align-items: flex-start; gap: 12px; margin: 30px 0 20px 0; background: rgba(249, 115, 22, 0.05); padding: 15px; border-radius: 8px; border: 1px solid rgba(249, 115, 22, 0.2); }
//         .reg-checkbox { appearance: none; background-color: #09090b; margin: 0; font: inherit; color: currentColor; width: 1.4em; height: 1.4em; border: 2px solid #52525b; border-radius: 4px; display: grid; place-content: center; cursor: pointer; transition: all 0.2s ease; flex-shrink: 0; margin-top: 2px; }
//         .reg-checkbox::before { content: ""; width: 0.8em; height: 0.8em; transform: scale(0); transition: 120ms transform ease-in-out; box-shadow: inset 1em 1em #000; background-color: #000; transform-origin: center; clip-path: polygon(14% 44%, 0 65%, 50% 100%, 100% 16%, 80% 0%, 43% 62%); }
//         .reg-checkbox:checked { background-color: #f97316; border-color: #f97316; }
//         .reg-checkbox:checked::before { transform: scale(1); }
//         .reg-checkbox-text { font-size: 0.95rem; color: #d4d4d8; line-height: 1.5; cursor: pointer; }

//         /* --- SUBMIT BTN --- */
//         .reg-submit-btn { width: 100%; padding: 20px; border-radius: 8px; background: linear-gradient(135deg, #f97316 0%, #eab308 100%); color: #000000; border: none; font-size: 1.2rem; font-weight: 800; cursor: pointer; text-transform: uppercase; letter-spacing: 2px; transition: all 0.3s ease; animation: pulse-glow 2s infinite; }
//         .reg-submit-btn:hover { transform: translateY(-2px); box-shadow: 0 10px 25px rgba(249, 115, 22, 0.4); animation: none; }
//         .reg-submit-btn:disabled { background: #3f3f46; color: #a1a1aa; cursor: not-allowed; animation: none; box-shadow: none; }
//         @keyframes pulse-glow { 0% { box-shadow: 0 0 0 0 rgba(249, 115, 22, 0.4); } 70% { box-shadow: 0 0 0 15px rgba(249, 115, 22, 0); } 100% { box-shadow: 0 0 0 0 rgba(249, 115, 22, 0); } }

//         /* --- OVERLAYS --- */
//         .reg-overlay { position: fixed; inset: 0; background: rgba(0, 0, 0, 0.85); backdrop-filter: blur(8px); display: flex; align-items: center; justify-content: center; z-index: 9999; }
//         .reg-loading-box { background: #18181b; border: 1px solid #3f3f46; padding: 40px; border-radius: 20px; text-align: center; box-shadow: 0 20px 40px rgba(0,0,0,0.8); width: min(90%, 400px); }
//         .reg-spinner { width: 50px; height: 50px; border: 4px solid rgba(249, 115, 22, 0.2); border-top-color: #f97316; border-radius: 50%; animation: spin 1s linear infinite; margin: 0 auto 20px auto; }
//         .success-card { background: #18181b; border: 2px solid #22c55e; padding: 50px 30px; border-radius: 24px; text-align: center; width: min(90%, 500px); animation: popIn 0.5s cubic-bezier(0.175, 0.885, 0.32, 1.275) forwards; box-shadow: 0 0 50px rgba(34, 197, 94, 0.2); }
//         .success-icon-wrap { display: flex; justify-content: center; margin-bottom: 20px; animation: scaleUp 0.6s ease-out 0.2s both; }
//         .success-title { color: #fff; font-size: 1.8rem; font-weight: 800; margin-bottom: 10px; }
//         .success-text { color: #a1a1aa; font-size: 1.1rem; }
//         @keyframes popIn { 0% { opacity: 0; transform: scale(0.8); } 100% { opacity: 1; transform: scale(1); } }
//         @keyframes scaleUp { 0% { transform: scale(0); } 80% { transform: scale(1.2); } 100% { transform: scale(1); } }

//         /* --- SUPPORT WIDGET (BOTTOM-UP ANIMATION) --- */
//         .support-widget { position: fixed; bottom: 30px; left: 30px; z-index: 60; display: flex; flex-direction: column; align-items: flex-start; gap: 15px; }
        
//         .support-panel { background: #18181b; border: 1px solid #f97316; padding: 20px; border-radius: 16px; width: 280px; box-shadow: 0 10px 40px rgba(0,0,0,0.8); transform: translateY(120%); opacity: 0; transition: all 0.4s cubic-bezier(0.175, 0.885, 0.32, 1.275); pointer-events: none; position: absolute; bottom: 65px; left: 0; }
//         .support-widget.open .support-panel { transform: translateY(0); opacity: 1; pointer-events: auto; }
        
//         .support-panel h4 { color: #fff; margin: 0 0 5px 0; font-size: 1.1rem; }
//         .support-panel p { color: #a1a1aa; font-size: 0.9rem; margin: 0 0 15px 0; }
//         .support-panel strong { color: #f97316; }
        
//         .support-links { display: flex; flex-direction: column; gap: 10px; }
//         .support-btn { display: flex; align-items: center; justify-content: center; gap: 8px; width: 100%; padding: 12px; border-radius: 8px; text-decoration: none; font-weight: 600; font-size: 0.95rem; transition: transform 0.2s; }
//         .support-btn:hover { transform: scale(1.02); }
//         .btn-call { background: rgba(59, 130, 246, 0.1); color: #3b82f6; border: 1px solid #3b82f6; }
//         .btn-wa { background: rgba(34, 197, 94, 0.1); color: #22c55e; border: 1px solid #22c55e; }

//         .support-toggle { background: #18181b; color: #fff; border: 1px solid #3f3f46; padding: 12px 24px; border-radius: 50px; display: flex; align-items: center; gap: 10px; cursor: pointer; box-shadow: 0 5px 20px rgba(0,0,0,0.5); transition: all 0.3s ease; font-weight: 700; font-size: 1rem; font-family: inherit; }
//         .support-toggle:hover { border-color: #f97316; color: #f97316; transform: translateY(-3px); }
        
//         @media (max-width: 768px) {
//           .support-widget { bottom: 20px; left: 20px; right: 20px; align-items: flex-start; }
//           .support-toggle { width: auto; }
//           .support-panel { width: 100%; max-width: 320px; }
//         }
//       `}</style>

//       {/* --- SMART STICKY HEADER --- */}
//       <div className={`smart-header ${showHeader ? "" : "hide"}`}>
//         <div className="smart-header-content">
//           <button className="back-btn" onClick={() => navigate(-1)}>
//             <Icons.ArrowLeft /> Back
//           </button>
//           <div className="progress-container">
//             <div className="progress-text">Form: <span>{progress}%</span></div>
//             <div className="progress-bar-bg">
//               <div className="progress-bar-fill"></div>
//             </div>
//           </div>
//         </div>
//       </div>

//       <div className="reg-page-wrapper">
        
//         {/* --- LOADING OVERLAY --- */}
//         {submitting && (
//           <div className="reg-overlay">
//             <div className="reg-loading-box">
//               <div className="reg-spinner"></div>
//               <div style={{ fontWeight: 800, fontSize: "1.2rem", color: "#fff", marginBottom: "8px" }}>Processing Registration...</div>
//               <div style={{ color: "#a1a1aa", fontSize: "0.95rem" }}>Please wait {countdown} seconds</div>
//             </div>
//           </div>
//         )}

//         {/* --- SUCCESS POPUP --- */}
//         {showSuccess && (
//           <div className="reg-overlay">
//             <div className="success-card">
//               <div className="success-icon-wrap"><Icons.CheckCircle /></div>
//               <h2 className="success-title">Registration Successful!</h2>
//               <p className="success-text">🎉 Your team is confirmed. Redirecting...</p>
//             </div>
//           </div>
//         )}

//         {/* --- SUPPORT WIDGET (BOTTOM UP) --- */}
//         <div className={`support-widget ${supportOpen ? "open" : ""}`}>
//           <div className="support-panel">
//             <h4>Having Trouble?</h4>
//             <p>Contact <strong>Mr. Rishi Shinde</strong></p>
//             <div className="support-links">
//               <a href="tel:9834732508" className="support-btn btn-call"><Icons.Phone /> Call Now</a>
//               <a href="https://wa.me/919834732508" target="_blank" rel="noopener noreferrer" className="support-btn btn-wa"><Icons.WhatsApp /> WhatsApp</a>
//             </div>
//           </div>
//           <button className="support-toggle" onClick={() => setSupportOpen(!supportOpen)}>
//             <Icons.Headset /> Help & Support
//           </button>
//         </div>

//         <div className="reg-container">
//           <header className="reg-header">
//             <p className="reg-tag">Tech Parikrama 2K26</p>
//             <h1 className="reg-title">{event.title}</h1>
//             <div className="reg-badge">
//               Entry Fee: <span>₹{event.fee}</span> per head
//             </div>
//           </header>

//           <div className="reg-layout">
//             <section>
//               <div className="reg-card">
//                 <h2 className="reg-card-title">Event Overview</h2>
//                 {event.description && (
//                   <p className="reg-card-text">{event.description}</p>
//                 )}
//                 <div className="reg-pill-group">
//                   {event.date && (
//                     <div className="reg-pill">
//                       <span className="reg-pill-icon">
//                         <Icons.Calendar />
//                       </span>
//                       {event.date}
//                     </div>
//                   )}
//                   {event.time && (
//                     <div className="reg-pill">
//                       <span className="reg-pill-icon">
//                         <Icons.Clock />
//                       </span>
//                       {event.time}
//                     </div>
//                   )}
//                   {event.venue && (
//                     <div className="reg-pill">
//                       <span className="reg-pill-icon">
//                         <Icons.MapPin />
//                       </span>
//                       {event.venue}
//                     </div>
//                   )}
//                 </div>
//               </div>

//               <div className="reg-card">
//                 <h2 className="reg-card-title">Scan &amp; Pay</h2>
//                 <p className="reg-card-text">
//                   Pay using any UPI app and keep the payment screenshot handy.
//                 </p>
//                 <div style={{ textAlign: "center" }}>
//                   {(() => {
//                     const qrSrc = event.upiQrUrl && event.upiQrUrl.trim()
//                       ? event.upiQrUrl
//                       : qrImage;
//                     return (
//                       <div className="reg-qr-wrapper">
//                         <img src={qrSrc} alt="QR Code" className="reg-qr" />
//                       </div>
//                     );
//                   })()}
//                 </div>

//                 {/* Dynamic per-head amount helper */}
//                 {typeof event.fee === "number" && event.fee > 0 && (
//                   <div style={{ marginBottom: "12px" }}>
//                     {(() => {
//                       const perHead = event.fee;
//                       const currentMembers = 1 + additionalMembersCount;
//                       const currentTotal = perHead * currentMembers;
//                       const exampleTwo = perHead * 2;
//                       const exampleThree = perHead * 3;
//                       return (
//                         <>
//                           <p className="reg-card-text" style={{ marginBottom: 4 }}>
//                             ₹{perHead} per head.
//                           </p>
//                           <p
//                             className="reg-card-text"
//                             style={{ fontSize: "0.95rem", marginBottom: 4 }}
//                           >
//                             Current team size: {currentMembers} member
//                             {currentMembers > 1 ? "s" : ""} = ₹{currentTotal}
//                           </p>
//                           <p
//                             className="reg-card-text"
//                             style={{ fontSize: "0.9rem", opacity: 0.8 }}
//                           >
//                             Example: 2 members = ₹{exampleTwo}, 3 members = ₹
//                             {exampleThree}
//                           </p>
//                         </>
//                       );
//                     })()}
//                   </div>
//                 )}

//                 {event.upiId && event.upiId.trim() && (
//                   <div
//                     style={{
//                       display: "flex",
//                       alignItems: "center",
//                       gap: "8px",
//                       marginTop: 4,
//                       marginBottom: 4
//                     }}
//                   >
//                     <p
//                       className="reg-card-text"
//                       style={{
//                         fontSize: "0.95rem",
//                         marginTop: 0,
//                         marginBottom: 0,
//                         fontWeight: 600
//                       }}
//                     >
//                       UPI ID:{" "}
//                       <span style={{ color: "#eab308" }}>{event.upiId}</span>
//                     </p>
//                     <button
//                       type="button"
//                       style={{
//                         padding: "4px 10px",
//                         fontSize: "0.75rem",
//                         borderRadius: "999px",
//                         border: "1px solid #f97316",
//                         background: "transparent",
//                         color: "#f97316",
//                         cursor: "pointer",
//                         fontWeight: 600
//                       }}
//                       onClick={() => {
//                         if (navigator.clipboard && event.upiId) {
//                           navigator.clipboard.writeText(event.upiId.trim());
//                         }
//                       }}
//                     >
//                       Copy
//                     </button>
//                   </div>
//                 )}

//                 <ul className="reg-note-list">
//                   <li>Scan the QR and complete the payment.</li>
//                   <li>Note the UTR / Transaction ID.</li>
//                   <li>Upload the payment screenshot in the form.</li>
//                 </ul>
//               </div>
//             </section>

//             <section>
//               <form onSubmit={handleSubmit} className="reg-card" style={{ background: "#18181b" }}>
//                 <h2 className="reg-card-title" style={{ marginBottom: "30px" }}>Team Details</h2>

//                 <div className="reg-grid-2">
//                   <div>
//                     <label className="reg-label">Team Name <span className="req-star">*</span></label>
//                     <input name="teamName" placeholder="Enter team name" className="reg-input" pattern="[A-Za-z0-9\s]+" title="Special characters not allowed" onChange={handleChange} required />
//                   </div>
//                   <div>
//                     <label className="reg-label">Team Leader Name <span className="req-star">*</span></label>
//                     <input name="leaderName" placeholder="Full name" className="reg-input" pattern="[A-Za-z\s]+" title="Only alphabets are allowed" onChange={handleChange} required />
//                   </div>
//                 </div>

//                 <div className="reg-grid-2">
//                   <div>
//                     <label className="reg-label">Leader Email <span className="req-star">*</span></label>
//                     <input type="email" name="email" placeholder="name@domain.com" className="reg-input" onChange={handleChange} required />
//                   </div>
//                   <div>
//                     <label className="reg-label">Leader Phone <span className="req-star">*</span></label>
//                     <input type="tel" name="phone" placeholder="10-digit number" className="reg-input" pattern="[0-9]{10}" maxLength="10" title="Must be exactly 10 digits" onChange={handleChange} required />
//                   </div>
//                 </div>

//                 <div className="reg-grid-2">
//                   <div>
//                     <label className="reg-label">Leader College <span className="req-star">*</span></label>
//                     <input name="college" placeholder="College name" className="reg-input" pattern="[A-Za-z\s]+" title="Special characters not allowed" onChange={handleChange} required />
//                   </div>
//                   <div>
//                     <label className="reg-label">Leader Department <span className="req-star">*</span></label>
//                     <input name="department" placeholder="e.g. Computer Science" className="reg-input" pattern="[A-Za-z\s]+" title="Special characters not allowed" onChange={handleChange} required />
//                   </div>
//                 </div>

//                 <div className="reg-grid-2">
//                   <div>
//                     <label className="reg-label">Leader Year <span className="req-star">*</span></label>
//                     <input name="year" placeholder="e.g. TY, SY, FY" className="reg-input" onChange={handleChange} required />
//                   </div>
//                   <div>
//                     <label className="reg-label">Transaction (UTR) 12 digit <span className="req-star">*</span></label>
//                     <input name="transactionId" placeholder="12-digit UTR No." className="reg-input" minLength="8" onChange={handleChange} required />
//                   </div>
//                 </div>

//                 {maxAdditionalMembers > 0 && (
//                   <div className="reg-grid-2">
//                     <div>
//                       <label className="reg-label">
//                         Team Size (including leader, Max {maxTeamSize})
//                       </label>
//                       <select
//                         className="reg-input reg-select"
//                         value={1 + additionalMembersCount}
//                         onChange={(e) => {
//                           const size = Number(e.target.value);
//                           setAdditionalMembersCount(size - 1);
//                         }}
//                       >
//                         {Array.from({ length: maxTeamSize }, (_, i) => i + 1).map((n) => (
//                           <option key={n} value={n} style={{ background: "#18181b" }}>
//                             {n}
//                           </option>
//                         ))}
//                       </select>
//                     </div>
//                     <div></div>
//                   </div>
//                 )}

//                 {formData.teamMembersDetails.length > 0 && (
//                   <div style={{ marginTop: "30px" }}>
//                     <label className="reg-label" style={{ color: "#f97316", marginBottom: "15px" }}>
//                       Additional Team Members Info
//                     </label>
//                     {formData.teamMembersDetails.map((member, idx) => (
//                       <div key={idx} className="reg-member-box">
//                         <div className="reg-member-title">
//                           <Icons.User /> Member {idx + 2}
//                         </div>
//                         <div className="reg-grid-2">
//                           <div>
//                             <label className="reg-label">Full Name <span className="req-star">*</span></label>
//                             <input className="reg-input" value={member.name} pattern="[A-Za-z\s]+" title="Only alphabets" onChange={(e) => handleMemberChange(idx, "name", e.target.value)} placeholder="Full Name" required />
//                           </div>
//                           <div>
//                             <label className="reg-label">Email <span className="req-star">*</span></label>
//                             <input type="email" className="reg-input" value={member.email} onChange={(e) => handleMemberChange(idx, "email", e.target.value)} placeholder="Email Address" required />
//                           </div>
//                         </div>
//                         <div className="reg-grid-2">
//                           <div>
//                             <label className="reg-label">Phone <span className="req-star">*</span></label>
//                             <input type="tel" className="reg-input" value={member.phone} pattern="[0-9]{10}" maxLength="10" title="10-digit number" onChange={(e) => handleMemberChange(idx, "phone", e.target.value)} placeholder="Phone Number" required />
//                           </div>
//                           <div>
//                             <label className="reg-label">Year <span className="req-star">*</span></label>
//                             <input className="reg-input" value={member.year} onChange={(e) => handleMemberChange(idx, "year", e.target.value)} placeholder="Year (e.g. TY)" required />
//                           </div>
//                         </div>
//                         <div className="reg-grid-2" style={{ marginBottom: 0 }}>
//                           <div>
//                             <label className="reg-label">College <span className="req-star">*</span></label>
//                             <input className="reg-input" value={member.college} pattern="[A-Za-z\s]+" title="Only alphabets" onChange={(e) => handleMemberChange(idx, "college", e.target.value)} placeholder="College Name" required />
//                           </div>
//                           <div>
//                             <label className="reg-label">Department <span className="req-star">*</span></label>
//                             <input className="reg-input" value={member.department} pattern="[A-Za-z\s]+" title="Only alphabets" onChange={(e) => handleMemberChange(idx, "department", e.target.value)} placeholder="Department" required />
//                           </div>
//                         </div>
//                       </div>
//                     ))}
//                   </div>
//                 )}

//                 <div style={{ marginTop: "30px" }}>
//                   <label className="reg-label">Upload Payment Screenshot <span className="req-star">*</span></label>
//                   <p className="file-warning">⚠️ Must be strictly under 600KB.</p>
//                   <input type="file" className="reg-input reg-file-input" onChange={handleFileChange} required accept="image/*" />
//                 </div>

//                 <label className="reg-checkbox-wrapper">
//                   <input type="checkbox" className="reg-checkbox" checked={termsAccepted} onChange={(e) => setTermsAccepted(e.target.checked)} required />
//                   <span className="reg-checkbox-text">
//                     I confirm that the details provided above are correct, and I have completed the payment. I understand that the entry will be confirmed only after successful verification.
//                   </span>
//                 </label>

//                 <button type="submit" className="reg-submit-btn" disabled={submitting}>
//                   {submitting ? "Submitting..." : "Submit Registration"}
//                 </button>
//               </form>
//             </section>
//           </div>
//         </div>
//       </div>
//     </>
//   );
// }













import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import axios from "axios";
import qrImage from "../assets/qr.png"; // Path check kar lena
import API_BASE from "../config/apiBase";
import REGISTRATION_OPEN from "../config/registrationStatus";

// --- Clean SVG Icons ---
const Icons = {
  Calendar: () => <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="3" y="4" width="18" height="18" rx="2" ry="2"></rect><line x1="16" y1="2" x2="16" y2="6"></line><line x1="8" y1="2" x2="8" y2="6"></line><line x1="3" y1="10" x2="21" y2="10"></line></svg>,
  Clock: () => <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10"></circle><polyline points="12 6 12 12 16 14"></polyline></svg>,
  MapPin: () => <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"></path><circle cx="12" cy="10" r="3"></circle></svg>,
  User: () => <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"></path><circle cx="12" cy="7" r="4"></circle></svg>,
  Headset: () => <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M3 18v-6a9 9 0 0 1 18 0v6"></path><path d="M21 19a2 2 0 0 1-2 2h-1a2 2 0 0 1-2-2v-3a2 2 0 0 1 2-2h3zM3 19a2 2 0 0 0 2 2h1a2 2 0 0 0 2-2v-3a2 2 0 0 0-2-2H3z"></path></svg>,
  Phone: () => <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"></path></svg>,
  WhatsApp: () => <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z"></path></svg>,
  CheckCircle: () => <svg width="80" height="80" viewBox="0 0 24 24" fill="none" stroke="#22c55e" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"></path><polyline points="22 4 12 14.01 9 11.01"></polyline></svg>,
  ArrowLeft: () => <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><line x1="19" y1="12" x2="5" y2="12"></line><polyline points="12 19 5 12 12 5"></polyline></svg>
};

export default function Register() {
  const { slug } = useParams();
  const navigate = useNavigate();
  const [event, setEvent] = useState(null);

  // --- STRICT BACKEND LOGIC (UNTOUCHED) ---
  const [formData, setFormData] = useState({
    teamName: "", leaderName: "", email: "", phone: "",
    college: "", department: "", year: "", transactionId: "",
    teamMembersDetails: []
  });

  const [screenshot, setScreenshot] = useState(null);
  const [showSuccess, setShowSuccess] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [countdown, setCountdown] = useState(5);
  const [termsAccepted, setTermsAccepted] = useState(false);
  
  // --- NEW UI STATES ---
  const [supportOpen, setSupportOpen] = useState(false);
  const [progress, setProgress] = useState(0);
  const [showHeader, setShowHeader] = useState(true);
  const [lastScrollY, setLastScrollY] = useState(0);
  const [submitError, setSubmitError] = useState("");
  const [fieldErrors, setFieldErrors] = useState({});

  // --- API FETCH ---
  useEffect(() => {
    axios.get(`${API_BASE}/api/events/${slug}`)
      .then((res) => setEvent(res.data))
      .catch((err) => console.log(err));
  }, [slug]);

  const maxTeamSize =
    typeof event?.maxTeamSize === "number" && event.maxTeamSize > 0
      ? event.maxTeamSize
      : 1;
  const maxAdditionalMembers = Math.max(0, maxTeamSize - 1);
  const [additionalMembersCount, setAdditionalMembersCount] = useState(0);

  // Clamp additional members when admin changes maxTeamSize
  useEffect(() => {
    setAdditionalMembersCount((prev) =>
      Math.min(Math.max(0, prev), maxAdditionalMembers)
    );
  }, [maxAdditionalMembers]);

  // --- DYNAMIC MEMBERS LOGIC (UNTOUCHED) ---
  useEffect(() => {
    setFormData((prev) => {
      const curr = Array.isArray(prev.teamMembersDetails) ? prev.teamMembersDetails : [];
      const next = [...curr];
      next.length = additionalMembersCount;
      for (let i = 0; i < next.length; i += 1) {
        const m = next[i] || {};
        next[i] = {
          name: typeof m.name === "string" ? m.name : "",
          email: typeof m.email === "string" ? m.email : "",
          phone: typeof m.phone === "string" ? m.phone : "",
          college: typeof m.college === "string" ? m.college : "",
          department: typeof m.department === "string" ? m.department : "",
          year: typeof m.year === "string" ? m.year : "",
        };
      }
      return { ...prev, teamMembersDetails: next };
    });
  }, [additionalMembersCount]);

  // --- PROGRESS BAR LOGIC ---
  useEffect(() => {
    let filled = 0;
    let totalFields = 8 + 1 + 1; // 8 inputs + 1 file + 1 checkbox

    if (formData.teamName.trim()) filled++;
    if (formData.leaderName.trim()) filled++;
    if (formData.email.trim()) filled++;
    if (formData.phone.trim().length >= 10) filled++;
    if (formData.college.trim()) filled++;
    if (formData.department.trim()) filled++;
    if (formData.year.trim()) filled++;
    if (formData.transactionId.trim()) filled++;
    if (screenshot) filled++;
    if (termsAccepted) filled++;

    if (additionalMembersCount > 0) {
      totalFields += (additionalMembersCount * 6);
      formData.teamMembersDetails.forEach(m => {
        if (m.name.trim()) filled++;
        if (m.email.trim()) filled++;
        if (m.phone.trim().length >= 10) filled++;
        if (m.college.trim()) filled++;
        if (m.department.trim()) filled++;
        if (m.year.trim()) filled++;
      });
    }

    const percentage = Math.round((filled / totalFields) * 100);
    setProgress(percentage > 100 ? 100 : percentage);
  }, [formData, screenshot, termsAccepted, additionalMembersCount]);

  // --- SMART STICKY HEADER SCROLL LOGIC ---
  useEffect(() => {
    const handleScroll = () => {
      if (typeof window !== "undefined") {
        if (window.scrollY > lastScrollY && window.scrollY > 100) {
          setShowHeader(false); // Scroll down -> Hide
        } else {
          setShowHeader(true); // Scroll up -> Show
        }
        setLastScrollY(window.scrollY);
      }
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, [lastScrollY]);

  // --- HANDLERS ---
  const handleChange = (e) => setFormData({ ...formData, [e.target.name]: e.target.value });

  const handleMemberChange = (index, key, value) => {
    setFormData((prev) => {
      const next = Array.isArray(prev.teamMembersDetails) ? [...prev.teamMembersDetails] : [];
      const m = next[index] || {};
      next[index] = { ...m, [key]: value };
      return { ...prev, teamMembersDetails: next };
    });
  };

  const handleFileChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      if (file.size > 600 * 1024) {
        alert("⚠️ File size exceeds 600KB. Please compress the image and try again.");
        e.target.value = "";
        setScreenshot(null);
      } else {
        setScreenshot(file);
      }
    }
  };

  const getApiError = (err) => {
    const data = err?.response?.data;
    const message =
      (typeof data?.message === "string" && data.message.trim()) ||
      (typeof err?.message === "string" && err.message.trim()) ||
      "Registration failed. Please try again.";

    const fe =
      (data && typeof data.fieldErrors === "object" && data.fieldErrors) ||
      (data && typeof data.errors === "object" && data.errors) ||
      {};

    return { message, fieldErrors: fe };
  };

  const getFieldError = (key) => {
    const v = fieldErrors?.[key];
    return typeof v === "string" && v.trim() ? v : "";
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (submitting) return;
    if (!REGISTRATION_OPEN) {
      setSubmitError("Registrations are currently closed.");
      return;
    }
    setSubmitError("");
    setFieldErrors({});

    if (!screenshot) {
      setSubmitError("Please upload a valid payment screenshot.");
      setFieldErrors({ screenshot: "Payment screenshot is required." });
      return;
    }

    setSubmitting(true);
    setCountdown(5);

    const data = new FormData();
    data.append("slug", slug);
    Object.keys(formData).forEach((key) => {
      if (key === "teamMembersDetails") {
        data.append("teamMembersDetails", JSON.stringify(formData.teamMembersDetails));
      } else {
        data.append(key, formData[key]);
      }
    });
    data.append("screenshot", screenshot);

    try {
      const start = Date.now();
      const interval = setInterval(() => setCountdown((c) => (c > 1 ? c - 1 : 1)), 1000);
      
      await axios.post(`${API_BASE}/api/register`, data); // BACKEND CALL

      const elapsed = Date.now() - start;
      const remaining = Math.max(0, 5000 - elapsed);
      if (remaining > 0) await new Promise((r) => setTimeout(r, remaining));

      clearInterval(interval);
      setCountdown(1);
      setShowSuccess(true);

      setTimeout(() => {
        setShowSuccess(false);
        navigate(-1); // Go back after success
      }, 3000);
    } catch (err) {
      console.log("Registration Failed:", err);
      const parsed = getApiError(err);
      setSubmitError(parsed.message);
      setFieldErrors(parsed.fieldErrors || {});

      const firstKey = Object.keys(parsed.fieldErrors || {})[0];
      if (firstKey) {
        // Try to focus first errored field in the form
        try {
          const esc =
            typeof CSS !== "undefined" && typeof CSS.escape === "function"
              ? CSS.escape(firstKey)
              : firstKey;
          const el =
            document.querySelector(`[name="${esc}"]`) ||
            document.querySelector('input[type="file"]');
          if (el && typeof el.focus === "function") el.focus();
        } catch {
          // ignore
        }
      }
    } finally {
      setSubmitting(false);
    }
  };

  if (!event) {
    return (
      <div style={{ backgroundColor: "#0a0a0a", minHeight: "100vh", display: "flex", justifyContent: "center", alignItems: "center", color: "#f97316", fontSize: "1.5rem", fontWeight: "bold" }}>
        Loading Registration...
      </div>
    );
  }

  // Common QR Logic
  const qrSrc = event.upiQrUrl && event.upiQrUrl.trim() ? event.upiQrUrl : qrImage;

  return (
    <>
      <style>{`
        /* --- GLOBAL --- */
        .reg-page-wrapper { background-color: #0a0a0a; min-height: 100vh; color: #e5e5e5; font-family: 'Montserrat', 'Inter', system-ui, sans-serif; padding: 100px 20px 80px 20px; overflow-x: hidden; }
        
        /* --- SMART STICKY HEADER & PROGRESS BAR --- */
        .smart-header { position: fixed; top: 0; left: 0; width: 100%; background: rgba(10, 10, 10, 0.95); backdrop-filter: blur(10px); z-index: 50; transition: transform 0.4s cubic-bezier(0.175, 0.885, 0.32, 1.275); border-bottom: 1px solid #27272a; }
        .smart-header.hide { transform: translateY(-100%); }
        .smart-header-content { max-width: 1200px; margin: 0 auto; padding: 15px 20px; display: flex; align-items: center; justify-content: space-between; }
        
        .back-btn { display: flex; align-items: center; gap: 8px; background: transparent; border: 1px solid #3f3f46; color: #fff; padding: 8px 16px; border-radius: 8px; cursor: pointer; font-weight: 600; font-family: inherit; transition: all 0.3s; }
        .back-btn:hover { background: #27272a; border-color: #f97316; color: #f97316; }

        .progress-container { display: flex; align-items: center; gap: 12px; }
        .progress-text { font-size: 0.95rem; font-weight: 700; color: #a1a1aa; }
        .progress-text span { color: ${progress === 100 ? '#22c55e' : '#f97316'}; }
        .progress-bar-bg { width: 150px; height: 6px; background: #27272a; border-radius: 10px; overflow: hidden; }
        .progress-bar-fill { height: 100%; width: ${progress}%; background: ${progress === 100 ? '#22c55e' : 'linear-gradient(90deg, #f97316, #eab308)'}; transition: width 0.4s ease, background 0.4s ease; }

        @media (max-width: 600px) { .progress-bar-bg { width: 100px; } }

        /* --- CONTAINER --- */
        .reg-container { max-width: 1200px; margin: 0 auto; animation: slideUpFade 0.6s ease-out; }
        @keyframes slideUpFade { from { opacity: 0; transform: translateY(30px); } to { opacity: 1; transform: translateY(0); } }

        /* --- HEADER TEXT --- */
        .reg-header { text-align: center; margin-bottom: 50px; }
        .reg-tag { color: #f97316; font-size: 1rem; font-weight: 700; letter-spacing: 2px; text-transform: uppercase; margin-bottom: 8px; }
        .reg-title { font-size: clamp(2rem, 5vw, 3.5rem); font-weight: 900; margin: 0; background: linear-gradient(90deg, #f97316 0%, #eab308 100%); -webkit-background-clip: text; -webkit-text-fill-color: transparent; text-transform: uppercase; letter-spacing: 1px; }
        .reg-badge { display: inline-block; margin-top: 15px; background: rgba(249, 115, 22, 0.15); border: 1px solid rgba(249, 115, 22, 0.3); padding: 8px 20px; border-radius: 50px; font-size: 1.1rem; font-weight: 600; color: #f4f4f5; }
        .reg-badge span { color: #eab308; font-weight: 800; }

        /* --- LAYOUT & CARDS --- */
        .reg-layout { display: grid; grid-template-columns: 1fr 1.5fr; gap: 40px; align-items: flex-start; }
        @media (max-width: 900px) { .reg-layout { grid-template-columns: 1fr; } }
        .reg-card { background: #121214; border: 1px solid #27272a; border-radius: 16px; padding: 30px; margin-bottom: 24px; box-shadow: 0 10px 30px rgba(0,0,0,0.5); transition: border-color 0.3s ease; }
        .reg-card:hover { border-color: #3f3f46; }
        .reg-card-title { font-size: 1.5rem; color: #ffffff; margin-bottom: 15px; font-weight: 700; display: flex; align-items: center; gap: 10px; }
        .reg-card-title::before { content: ""; display: block; width: 8px; height: 24px; background: linear-gradient(180deg, #f97316, #eab308); border-radius: 4px; }
        .reg-card-text { color: #a1a1aa; font-size: 1.05rem; line-height: 1.6; margin-bottom: 20px; }
        
        .reg-pill-group { display: flex; flex-direction: column; gap: 12px; }
        .reg-pill { display: flex; align-items: center; gap: 12px; color: #d4d4d8; font-size: 1.05rem; font-weight: 500; background: #18181b; padding: 12px 16px; border-radius: 8px; border: 1px solid #27272a; }
        .reg-pill-icon { color: #f97316; display: flex; }
        .reg-qr-wrapper {  display: inline-block; margin: 10px 0 20px 0;  }
        .reg-qr { width: 220px; height: auto; display: block; }
        .reg-note-list { padding-left: 20px; color: #a1a1aa; font-size: 0.95rem; line-height: 1.8; }
        .reg-note-list li::marker { color: #f97316; }

        /* --- MOBILE SPECIFIC QR --- */
        .mobile-only-qr { display: none; text-align: center; margin-bottom: 25px; border-bottom: 1px dashed #3f3f46; padding-bottom: 20px; }
        @media (max-width: 768px) {
          .mobile-only-qr { display: block; }
          .desktop-only-qr { display: none; }
        }

        /* --- FORM FIELDS --- */
        .reg-grid-2 { display: grid; grid-template-columns: 1fr 1fr; gap: 20px; margin-bottom: 20px; }
        @media (max-width: 600px) { .reg-grid-2 { grid-template-columns: 1fr; gap: 15px; } }
        
        .reg-label { display: block; font-size: 0.9rem; color: #d4d4d8; margin-bottom: 8px; font-weight: 600; text-transform: uppercase; letter-spacing: 1px; }
        .req-star { color: #ef4444; margin-left: 4px; font-size: 1.1rem; }

        .reg-input { width: 100%; background: #09090b; border: 1px solid #27272a; color: #ffffff; padding: 14px 16px; border-radius: 8px; font-size: 1rem; transition: all 0.3s ease; box-sizing: border-box; font-family: inherit; }
        .reg-input:focus { outline: none; border-color: #f97316; box-shadow: 0 0 0 3px rgba(249, 115, 22, 0.15); }
        .reg-input::placeholder { color: #52525b; }
        .reg-input:invalid:not(:placeholder-shown) { border-color: #ef4444; }
        .reg-input.error { border-color: #ef4444; box-shadow: 0 0 0 3px rgba(239, 68, 68, 0.12); }
        .reg-error-box { background: rgba(239, 68, 68, 0.08); border: 1px solid rgba(239, 68, 68, 0.35); color: #fecaca; padding: 14px 16px; border-radius: 10px; margin-bottom: 18px; }
        .reg-error-title { font-weight: 900; color: #fff; margin-bottom: 6px; }
        .reg-error-text { font-size: 0.92rem; line-height: 1.4; color: #fca5a5; }
        .reg-field-error { margin-top: 8px; font-size: 0.85rem; color: #fb7185; font-weight: 700; }

        .reg-select { cursor: pointer; appearance: none; background-image: url("data:image/svg+xml;charset=UTF-8,%3csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none' stroke='%23f97316' stroke-width='2' stroke-linecap='round' stroke-linejoin='round'%3e%3cpolyline points='6 9 12 15 18 9'%3e%3c/polyline%3e%3c/svg%3e"); background-repeat: no-repeat; background-position: right 16px center; background-size: 16px; }
        .reg-member-box { background: rgba(255, 255, 255, 0.02); border: 1px dashed #3f3f46; padding: 20px; border-radius: 12px; margin-bottom: 20px; }
        .reg-member-title { font-size: 1.1rem; color: #f97316; font-weight: 700; margin-bottom: 15px; display: flex; align-items: center; gap: 8px; }

        .file-warning { color: #ef4444; font-size: 0.85rem; margin-bottom: 8px; display: flex; align-items: center; gap: 5px; font-weight: 600; }
        .reg-file-input { padding: 10px; }
        .reg-file-input::file-selector-button { background: #27272a; color: white; border: none; padding: 8px 16px; border-radius: 6px; margin-right: 15px; cursor: pointer; font-weight: 600; transition: background 0.3s; }
        .reg-file-input::file-selector-button:hover { background: #3f3f46; }

        /* --- CHECKBOX --- */
        .reg-checkbox-wrapper { display: flex; align-items: flex-start; gap: 12px; margin: 30px 0 20px 0; background: rgba(249, 115, 22, 0.05); padding: 15px; border-radius: 8px; border: 1px solid rgba(249, 115, 22, 0.2); }
        .reg-checkbox { appearance: none; background-color: #09090b; margin: 0; font: inherit; color: currentColor; width: 1.4em; height: 1.4em; border: 2px solid #52525b; border-radius: 4px; display: grid; place-content: center; cursor: pointer; transition: all 0.2s ease; flex-shrink: 0; margin-top: 2px; }
        .reg-checkbox::before { content: ""; width: 0.8em; height: 0.8em; transform: scale(0); transition: 120ms transform ease-in-out; box-shadow: inset 1em 1em #000; background-color: #000; transform-origin: center; clip-path: polygon(14% 44%, 0 65%, 50% 100%, 100% 16%, 80% 0%, 43% 62%); }
        .reg-checkbox:checked { background-color: #f97316; border-color: #f97316; }
        .reg-checkbox:checked::before { transform: scale(1); }
        .reg-checkbox-text { font-size: 0.95rem; color: #d4d4d8; line-height: 1.5; cursor: pointer; }

        /* --- SUBMIT BTN --- */
        .reg-submit-btn { width: 100%; padding: 20px; border-radius: 8px; background: linear-gradient(135deg, #f97316 0%, #eab308 100%); color: #000000; border: none; font-size: 1.2rem; font-weight: 800; cursor: pointer; text-transform: uppercase; letter-spacing: 2px; transition: all 0.3s ease; animation: pulse-glow 2s infinite; }
        .reg-submit-btn:hover { transform: translateY(-2px); box-shadow: 0 10px 25px rgba(249, 115, 22, 0.4); animation: none; }
        .reg-submit-btn:disabled { background: #3f3f46; color: #a1a1aa; cursor: not-allowed; animation: none; box-shadow: none; }
        @keyframes pulse-glow { 0% { box-shadow: 0 0 0 0 rgba(249, 115, 22, 0.4); } 70% { box-shadow: 0 0 0 15px rgba(249, 115, 22, 0); } 100% { box-shadow: 0 0 0 0 rgba(249, 115, 22, 0); } }

        /* --- OVERLAYS --- */
        .reg-overlay { position: fixed; inset: 0; background: rgba(0, 0, 0, 0.85); backdrop-filter: blur(8px); display: flex; align-items: center; justify-content: center; z-index: 9999; }
        .reg-loading-box { background: #18181b; border: 1px solid #3f3f46; padding: 40px; border-radius: 20px; text-align: center; box-shadow: 0 20px 40px rgba(0,0,0,0.8); width: min(90%, 400px); }
        .reg-spinner { width: 50px; height: 50px; border: 4px solid rgba(249, 115, 22, 0.2); border-top-color: #f97316; border-radius: 50%; animation: spin 1s linear infinite; margin: 0 auto 20px auto; }
        .success-card { background: #18181b; border: 2px solid #22c55e; padding: 50px 30px; border-radius: 24px; text-align: center; width: min(90%, 500px); animation: popIn 0.5s cubic-bezier(0.175, 0.885, 0.32, 1.275) forwards; box-shadow: 0 0 50px rgba(34, 197, 94, 0.2); }
        .success-icon-wrap { display: flex; justify-content: center; margin-bottom: 20px; animation: scaleUp 0.6s ease-out 0.2s both; }
        .success-title { color: #fff; font-size: 1.8rem; font-weight: 800; margin-bottom: 10px; }
        .success-text { color: #a1a1aa; font-size: 1.1rem; }
        @keyframes popIn { 0% { opacity: 0; transform: scale(0.8); } 100% { opacity: 1; transform: scale(1); } }
        @keyframes scaleUp { 0% { transform: scale(0); } 80% { transform: scale(1.2); } 100% { transform: scale(1); } }

        /* --- SUPPORT WIDGET --- */
        .support-widget { position: fixed; bottom: 30px; left: 30px; z-index: 60; display: flex; flex-direction: column; align-items: flex-start; gap: 15px; }
        .support-panel { background: #18181b; border: 1px solid #f97316; padding: 20px; border-radius: 16px; width: 280px; box-shadow: 0 10px 40px rgba(0,0,0,0.8); transform: translateY(120%); opacity: 0; transition: all 0.4s cubic-bezier(0.175, 0.885, 0.32, 1.275); pointer-events: none; position: absolute; bottom: 65px; left: 0; }
        .support-widget.open .support-panel { transform: translateY(0); opacity: 1; pointer-events: auto; }
        .support-links { display: flex; flex-direction: column; gap: 10px; }
        .support-btn { display: flex; align-items: center; justify-content: center; gap: 8px; width: 100%; padding: 12px; border-radius: 8px; text-decoration: none; font-weight: 600; font-size: 0.95rem; transition: transform 0.2s; }
        .btn-call { background: rgba(59, 130, 246, 0.1); color: #3b82f6; border: 1px solid #3b82f6; }
        .btn-wa { background: rgba(34, 197, 94, 0.1); color: #22c55e; border: 1px solid #22c55e; }
        .support-toggle { background: #06d24a; color: #fff;  padding: 12px 24px; border-radius: 50px; display: flex; align-items: center; gap: 10px; cursor: pointer; box-shadow: 0 5px 20px rgba(0,0,0,0.5); transition: all 0.3s ease; font-weight: 700; font-size: 1rem; }
        .support-toggle:hover { border-color: #1e1d1c; color: #000000; transform: translateY(-3px); }
      `}</style>
{/* border: 1px solid #3f3f46; */}
      {/* --- SMART STICKY HEADER --- */}
      <div className={`smart-header ${showHeader ? "" : "hide"}`}>
        <div className="smart-header-content">
          <button className="back-btn" onClick={() => navigate(-1)}>
            <Icons.ArrowLeft /> Back
          </button>
          <div className="progress-container">
            <div className="progress-text">Form: <span>{progress}%</span></div>
            <div className="progress-bar-bg">
              <div className="progress-bar-fill"></div>
            </div>
          </div>
        </div>
      </div>

      <div className="reg-page-wrapper">
        
        {/* --- OVERLAYS --- */}
        {submitting && (
          <div className="reg-overlay">
            <div className="reg-loading-box">
              <div className="reg-spinner"></div>
              <div style={{ fontWeight: 800, fontSize: "1.2rem", color: "#fff", marginBottom: "8px" }}>Processing Registration...</div>
              <div style={{ color: "#a1a1aa", fontSize: "0.95rem" }}>Please wait {countdown} seconds</div>
            </div>
          </div>
        )}

        {showSuccess && (
          <div className="reg-overlay">
            <div className="success-card">
              <div className="success-icon-wrap"><Icons.CheckCircle /></div>
              <h2 className="success-title">Registration Successful!</h2>
              <p className="success-text">🎉 Your team is confirmed. Redirecting...</p>
            </div>
          </div>
        )}

        {/* --- SUPPORT WIDGET --- */}
        <div className={`support-widget ${supportOpen ? "open" : ""}`}>
          <div className="support-panel">
            <h4>Having Trouble?</h4>
            <p>Contact <strong>Mr. Rishi Shinde</strong></p>
            <div className="support-links">
              <a href="tel:9834732508" className="support-btn btn-call"><Icons.Phone /> Call Now</a>
              <a href="https://wa.me/919834732508" target="_blank" rel="noopener noreferrer" className="support-btn btn-wa"><Icons.WhatsApp /> WhatsApp</a>
            </div>
          </div>
          <button className="support-toggle" onClick={() => setSupportOpen(!supportOpen)}>
            <Icons.Headset /> Help & Support
          </button>
        </div>

        <div className="reg-container">
          <header className="reg-header">
            <p className="reg-tag">Tech Parikrama 2K26</p>
            <h1 className="reg-title">{event.title}</h1>
            <div className="reg-badge">
              Entry Fee: <span>₹{event.fee}</span> per head
            </div>
          </header>

          <div className="reg-layout">
            <section>
              {/* <div className="reg-card">
                <h2 className="reg-card-title">Event Overview</h2>
                {event.description && <p className="reg-card-text">{event.description}</p>}
                <div className="reg-pill-group">
                  {event.date && <div className="reg-pill"><span className="reg-pill-icon"><Icons.Calendar /></span>{event.date}</div>}
                  {event.time && <div className="reg-pill"><span className="reg-pill-icon"><Icons.Clock /></span>{event.time}</div>}
                  {event.venue && <div className="reg-pill"><span className="reg-pill-icon"><Icons.MapPin /></span>{event.venue}</div>}
                </div>
              </div> */}

              {/* --- DESKTOP ONLY QR --- */}
              <div className="reg-card desktop-only-qr">
                <h2 className="reg-card-title">Scan &amp; Pay</h2>
                <p className="reg-card-text">Pay using any UPI app and keep the payment screenshot handy.</p>
                <div style={{ textAlign: "center" }}>
                    <div className="reg-qr-wrapper">
                      <img src={qrSrc} alt="QR Code" className="reg-qr" />
                    </div>
                </div>

                {typeof event.fee === "number" && event.fee > 0 && (
                  <div style={{ marginBottom: "12px" }}>
                    <p className="reg-card-text" style={{ marginBottom: 4 }}>₹{event.fee} per head.</p>
                    <p className="reg-card-text" style={{ fontSize: "0.95rem", marginBottom: 4 }}>
                      Current team size: {1 + additionalMembersCount} members = ₹{event.fee * (1 + additionalMembersCount)}
                    </p>
                  </div>
                )}

                {event.upiId && (
                  <div style={{ display: "flex", alignItems: "center", gap: "8px" }}>
                    <p className="reg-card-text" style={{ fontSize: "0.95rem", fontWeight: 600 }}>
                      UPI ID: <span style={{ color: "#eab308" }}>{event.upiId}</span>
                    </p>
                    <button type="button" style={{ padding: "4px 10px", fontSize: "0.75rem", borderRadius: "999px", border: "1px solid #f97316", background: "transparent", color: "#f97316", cursor: "pointer" }} onClick={() => navigator.clipboard.writeText(event.upiId)}>Copy</button>
                  </div>
                )}
              </div>
            </section>

            <section>
              <form onSubmit={handleSubmit} className="reg-card" style={{ background: "#18181b" }}>
                <h2 className="reg-card-title" style={{ marginBottom: "30px" }}>Team Details</h2>

                {(submitError || Object.keys(fieldErrors || {}).length > 0) && (
                  <div className="reg-error-box" role="alert" aria-live="polite">
                    <div className="reg-error-title">Registration failed</div>
                    <div className="reg-error-text">
                      {submitError || "Please check the highlighted fields and try again."}
                    </div>
                  </div>
                )}

                <div className="reg-grid-2">
                  <div>
                    <label className="reg-label">Team Name <span className="req-star">*</span></label>
                    <input name="teamName" placeholder="Enter Team Name" className={`reg-input ${getFieldError("teamName") ? "error" : ""}`} pattern="[A-Za-z0-9\s]+" onChange={handleChange} required />
                    {getFieldError("teamName") && <div className="reg-field-error">{getFieldError("teamName")}</div>}
                  </div>
                  <div>
                    <label className="reg-label">Team Leader Name <span className="req-star">*</span></label>
                    <input name="leaderName" placeholder="Full Name" className={`reg-input ${getFieldError("leaderName") ? "error" : ""}`} pattern="[A-Za-z\s]+" onChange={handleChange} required />
                    {getFieldError("leaderName") && <div className="reg-field-error">{getFieldError("leaderName")}</div>}
                  </div>
                </div>

                {/* (Rest of Lead Info Grid remains same...) */}
                <div className="reg-grid-2">
                  <div>
                    <label className="reg-label">Leader Email <span className="req-star">*</span></label>
                    <input type="email" name="email" placeholder="ex-rishi@gmail.com" className={`reg-input ${getFieldError("email") ? "error" : ""}`} onChange={handleChange} required />
                    {getFieldError("email") && <div className="reg-field-error">{getFieldError("email")}</div>}
                  </div>
                  <div>
                    <label className="reg-label">Leader Phone <span className="req-star">*</span></label>
                    <input type="tel" name="phone" placeholder="Phone Number" className={`reg-input ${getFieldError("phone") ? "error" : ""}`} pattern="[0-9]{10}" maxLength="10" onChange={handleChange} required />
                    {getFieldError("phone") && <div className="reg-field-error">{getFieldError("phone")}</div>}
                  </div>
                </div>

                <div className="reg-grid-2">
                  <div>
                    <label className="reg-label">Leader College <span className="req-star">*</span></label>
                    <input name="college" className={`reg-input ${getFieldError("college") ? "error" : ""}`} placeholder="Clg Name" onChange={handleChange} required />
                    {getFieldError("college") && <div className="reg-field-error">{getFieldError("college")}</div>}
                  </div>
                  <div>
                    <label className="reg-label">Leader Department <span className="req-star">*</span></label>
                    <input name="department" className={`reg-input ${getFieldError("department") ? "error" : ""}`} placeholder="Department" onChange={handleChange} required />
                    {getFieldError("department") && <div className="reg-field-error">{getFieldError("department")}</div>}
                  </div>
                </div>

                <div className="reg-grid-2">
                  <div>
                    <label className="reg-label">Leader Year <span className="req-star">*</span></label>
                    <input name="year" className={`reg-input ${getFieldError("year") ? "error" : ""}`} placeholder="Year of Study" onChange={handleChange} required />
                    {getFieldError("year") && <div className="reg-field-error">{getFieldError("year")}</div>}
                  </div>
                  <div>
                    <label className="reg-label">Transaction (UTR) 12 digit <span className="req-star">*</span></label>
                    <input name="transactionId" placeholder="UTR ~12 Digit" className={`reg-input ${getFieldError("transactionId") ? "error" : ""}`} minLength="8" onChange={handleChange} required />
                    {getFieldError("transactionId") && <div className="reg-field-error">{getFieldError("transactionId")}</div>}
                  </div>
                </div>

                {maxAdditionalMembers > 0 && (
                <div className="reg-grid-2">
                  <div>
                    <label className="reg-label">
                      Team Size (including leader, Max {maxTeamSize})
                    </label>
                    <select
                      className="reg-input reg-select"
                      value={1 + additionalMembersCount}
                      onChange={(e) =>
                        setAdditionalMembersCount(Number(e.target.value) - 1)
                      }
                    >
                      {Array.from({ length: maxTeamSize }, (_, i) => i + 1).map(
                        (n) => (
                          <option
                            key={n}
                            value={n}
                            style={{ background: "#18181b" }}
                          >
                            {n}
                          </option>
                        )
                      )}
                    </select>
                  </div>
                </div>
                )}

              {/* Dynamic Members Mapping */}
{formData.teamMembersDetails.map((member, idx) => (
  <div key={idx} className="reg-member-box">

    <div className="reg-member-title">
      <Icons.User /> Member {idx + 2}
    </div>

    <div className="reg-grid-2">
      <div>
        <label className="reg-label">
          Full Name <span className="req-star">*</span>
        </label>
        <input
          className="reg-input"
          value={member.name}
          pattern="[A-Za-z\s]+"
          title="Only alphabets"
          onChange={(e) => handleMemberChange(idx, "name", e.target.value)}
          placeholder="Full Name"
          required
        />
      </div>

      <div>
        <label className="reg-label">
          Email <span className="req-star">*</span>
        </label>
        <input
          type="email"
          className="reg-input"
          value={member.email}
          onChange={(e) => handleMemberChange(idx, "email", e.target.value)}
          placeholder="Email Address"
          required
        />
      </div>
    </div>

    <div className="reg-grid-2">
      <div>
        <label className="reg-label">
          Phone <span className="req-star">*</span>
        </label>
        <input
          type="tel"
          className="reg-input"
          value={member.phone}
          pattern="[0-9]{10}"
          maxLength="10"
          title="10-digit number"
          onChange={(e) => handleMemberChange(idx, "phone", e.target.value)}
          placeholder="Phone Number"
          required
        />
      </div>

      <div>
        <label className="reg-label">
          Year <span className="req-star">*</span>
        </label>
        <input
          className="reg-input"
          value={member.year}
          onChange={(e) => handleMemberChange(idx, "year", e.target.value)}
          placeholder="Year (e.g. TY)"
          required
        />
      </div>
    </div>

    <div className="reg-grid-2" style={{ marginBottom: 0 }}>
      <div>
        <label className="reg-label">
          College <span className="req-star">*</span>
        </label>
        <input
          className="reg-input"
          value={member.college}
          pattern="[A-Za-z\s]+"
          title="Only alphabets"
          onChange={(e) => handleMemberChange(idx, "college", e.target.value)}
          placeholder="College Name"
          required
        />
      </div>

      <div>
        <label className="reg-label">
          Department <span className="req-star">*</span>
        </label>
        <input
          className="reg-input"
          value={member.department}
          pattern="[A-Za-z\s]+"
          title="Only alphabets"
          onChange={(e) =>
            handleMemberChange(idx, "department", e.target.value)
          }
          placeholder="Department"
          required
        />
      </div>
    </div>

  </div>
))}

                {/* --- MOBILE ONLY QR SECTION (Above Screenshot) --- */}
                <div className="mobile-only-qr">
                   <h2 className="reg-card-title" style={{ justifyContent: 'center' }}>Scan & Pay</h2>
                   <div className="reg-qr-wrapper">
                      <img src={qrSrc} alt="Mobile QR" className="reg-qr" />
                   </div>
                   {event.upiId && (
                     <div style={{ marginTop: '10px' }}>
                        <p className="reg-card-text" style={{ fontSize: '0.9rem', marginBottom: '8px' }}>
                          UPI ID: <span style={{ color: "#eab308" }}>{event.upiId}</span>
                        </p>
                        <button type="button" className="back-btn" style={{ margin: '0 auto', fontSize: '0.8rem', padding: '5px 15px' }} onClick={() => navigator.clipboard.writeText(event.upiId)}>Copy UPI ID</button>
                     </div>
                   )}
                </div>

                {/* --- SCREENSHOT UPLOAD --- */}
                <div style={{ marginTop: "30px" }}>
                  <label className="reg-label">Upload Payment Screenshot <span className="req-star">*</span></label>
                  <p className="file-warning">⚠️ Must be strictly under 600KB.</p>
                  <input type="file" name="screenshot" className={`reg-input reg-file-input ${getFieldError("screenshot") ? "error" : ""}`} onChange={handleFileChange} required accept="image/*" />
                  {getFieldError("screenshot") && <div className="reg-field-error">{getFieldError("screenshot")}</div>}
                </div>

                <label className="reg-checkbox-wrapper">
                  <input type="checkbox" className="reg-checkbox" checked={termsAccepted} onChange={(e) => setTermsAccepted(e.target.checked)} required />
                  <span className="reg-checkbox-text">I confirm that the details provided are correct.</span>
                </label>

                <button type="submit" className="reg-submit-btn" disabled={submitting || !REGISTRATION_OPEN}>
                  {!REGISTRATION_OPEN
                    ? "Registrations Closed"
                    : submitting
                      ? "Submitting..."
                      : "Submit Registration"}
                </button>
              </form>
            </section>
          </div>
        </div>
      </div>
    </>
  );
}
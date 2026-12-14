// import { useCallback, useEffect, useState } from "react";
// import axios from "axios";
// import { useNavigate } from "react-router-dom";
// import API_BASE from "../config/apiBase";

// export default function AdminDashboard() {
//   const navigate = useNavigate();

//   const [teams, setTeams] = useState([]);
//   const [stats, setStats] = useState(null);

//   const [searchTerm, setSearchTerm] = useState("");
//   const [statusFilter, setStatusFilter] = useState("ALL");
//   const [eventFilter, setEventFilter] = useState("ALL");

//   const token = localStorage.getItem("adminToken");

//   const fetchTeams = useCallback(async () => {
//     try {
//       const res = await axios.get(
//         `${API_BASE}/api/admin/registrations`,
//         {
//           headers: { Authorization: `Bearer ${token}` },
//         }
//       );
//       setTeams(Array.isArray(res.data) ? res.data : []);
//     } catch (err) {
//       console.log("Fetch Teams Error:", err);
//       setTeams([]);
//     }
//   }, [token]);

//   const fetchStats = useCallback(async () => {
//     try {
//       const res = await axios.get(
//         `${API_BASE}/api/admin/stats`,
//         {
//           headers: { Authorization: `Bearer ${token}` },
//         }
//       );
//       setStats(res.data || null);
//     } catch (err) {
//       console.log("Fetch Stats Error:", err);
//       setStats(null);
//     }
//   }, [token]);

//   useEffect(() => {
//     if (!token) {
//       navigate("/admin/login");
//       return;
//     }

//     fetchTeams();
//     fetchStats();
//   }, [fetchTeams, fetchStats, navigate, token]);

//   const updateStatus = async (id, status) => {
//     try {
//       await axios.put(
//         `${API_BASE}/api/admin/status/${id}`,
//         { status },
//         { headers: { Authorization: `Bearer ${token}` } }
//       );
//       fetchTeams();
//       fetchStats();
//     } catch (err) {
//       console.log("Update Error:", err);
//     }
//   };

//   const deleteTeam = async (id) => {
//     try {
//       await axios.delete(
//         `${API_BASE}/api/admin/${id}`,
//         { headers: { Authorization: `Bearer ${token}` } }
//       );
//       fetchTeams();
//       fetchStats();
//     } catch (err) {
//       console.log("Delete Error:", err);
//     }
//   };

//   // 🔥 FULLY SAFE FILTER LOGIC
//   const filteredTeams = (teams || []).filter((team) => {
//     const name =
//       typeof team?.teamName === "string" ? team.teamName : "";

//     const search =
//       typeof searchTerm === "string" ? searchTerm : "";

//     const matchesSearch =
//       name.toLowerCase().includes(search.toLowerCase());

//     const matchesStatus =
//       statusFilter === "ALL" ||
//       team?.paymentStatus === statusFilter;

//     const matchesEvent =
//       eventFilter === "ALL" ||
//       team?.eventName === eventFilter;

//     return matchesSearch && matchesStatus && matchesEvent;
//   });

//   const uniqueEvents = [
//     ...new Set(
//       (teams || [])
//         .map((team) => team?.eventName)
//         .filter((event) => typeof event === "string")
//     ),
//   ];

//   return (
//     <div className="page">
//       <div className="background-overlay" />
//       <div className="content-layer container">
//         <h1 className="page-title">Admin Dashboard ⚔️</h1>

//         <div style={{ display: "flex", gap: 12, marginBottom: 16 }}>
//           <button
//             type="button"
//             className="btn-primary"
//             onClick={() => navigate("/admin/events")}
//           >
//             Edit Event Info
//           </button>
//         </div>

//         {stats && (
//           <div className="stats-grid">
//             <div className="panel stat">
//               <div className="stat__label">Total Teams</div>
//               <div className="stat__value">{stats.totalTeams || 0}</div>
//             </div>
//             <div className="panel stat">
//               <div className="stat__label">Pending</div>
//               <div className="stat__value">{stats.totalPending || 0}</div>
//             </div>
//             <div className="panel stat">
//               <div className="stat__label">Verified</div>
//               <div className="stat__value">{stats.totalVerified || 0}</div>
//             </div>
//             <div className="panel stat">
//               <div className="stat__label">Revenue</div>
//               <div className="stat__value">₹{stats.totalRevenue || 0}</div>
//             </div>
//           </div>
//         )}

//         <div className="filters panel">
//           <input
//             type="text"
//             placeholder="Search Team..."
//             className="field"
//             value={searchTerm}
//             onChange={(e) => setSearchTerm(e.target.value)}
//           />

//           <select
//             className="field"
//             value={statusFilter}
//             onChange={(e) => setStatusFilter(e.target.value)}
//           >
//             <option value="ALL">All Status</option>
//             <option value="PENDING">Pending</option>
//             <option value="VERIFIED">Verified</option>
//             <option value="REJECTED">Rejected</option>
//           </select>

//           <select
//             className="field"
//             value={eventFilter}
//             onChange={(e) => setEventFilter(e.target.value)}
//           >
//             <option value="ALL">All Events</option>
//             {uniqueEvents.map((event, index) => (
//               <option key={index} value={event}>
//                 {event}
//               </option>
//             ))}
//           </select>
//           <button
//             type="button"
//             className="btn-primary"
//             onClick={async () => {
//               try {
//                 const response = await axios.get(
//                   `${API_BASE}/api/admin/export`,
//                   {
//                     headers: { Authorization: `Bearer ${token}` },
//                     responseType: "blob",
//                   }
//                 );

//                 const url = window.URL.createObjectURL(
//                   new Blob([response.data])
//                 );
//                 const link = document.createElement("a");
//                 link.href = url;
//                 link.setAttribute("download", "verified_teams.xlsx");
//                 document.body.appendChild(link);
//                 link.click();
//                 link.remove();
//                 window.URL.revokeObjectURL(url);
//               } catch (err) {
//                 console.log("Export Error:", err);
//               }
//             }}
//           >
//             Download Verified Teams Excel
//           </button>
//         </div>

//         <div className="panel table-wrap">
//           <div className="table-scroll">
//             <table className="table">
//               <thead>
//                 <tr>
//                   <th>Team</th>
//                   <th>Event</th>
//                   <th>UTR</th>
//                   <th>Status</th>
//                   <th>Screenshot</th>
//                   <th>Actions</th>
//                 </tr>
//               </thead>

//               <tbody>
//                 {filteredTeams.length > 0 ? (
//                   filteredTeams.map((team) => (
//                     <tr key={team._id}>
//                       <td>{team.teamName || "-"}</td>
//                       <td>{team.eventName || "-"}</td>
//                       <td>{team.transactionId || "-"}</td>
//                       <td>{team.paymentStatus || "-"}</td>
//                       <td>
//                         {team.screenshot ? (
//                           <a
//                             href={team.screenshot}
//                             target="_blank"
//                             rel="noreferrer"
//                             className="link"
//                           >
//                             View
//                           </a>
//                         ) : (
//                           "-"
//                         )}
//                       </td>
//                       <td className="actions">
//                         <button
//                           onClick={() =>
//                             updateStatus(team._id, "VERIFIED")
//                           }
//                           className="action-btn approve"
//                         >
//                           Approve
//                         </button>
//                         <button
//                           onClick={() =>
//                             updateStatus(team._id, "REJECTED")
//                           }
//                           className="action-btn reject"
//                         >
//                           Reject
//                         </button>
//                         <button
//                           onClick={() => deleteTeam(team._id)}
//                           className="action-btn danger"
//                         >
//                           Delete
//                         </button>
//                       </td>
//                     </tr>
//                   ))
//                 ) : (
//                   <tr>
//                     <td colSpan="6" style={{ textAlign: "center" }}>
//                       No registrations found
//                     </td>
//                   </tr>
//                 )}
//               </tbody>
//             </table>
//           </div>
//         </div>
//       </div>
//     </div>
//   );
// }   

























// import { useCallback, useEffect, useState } from "react";
// import axios from "axios";
// import { useNavigate } from "react-router-dom";

// export default function AdminDashboard() {
//   const navigate = useNavigate();

//   const [teams, setTeams] = useState([]);
//   const [stats, setStats] = useState(null);

//   const [searchTerm, setSearchTerm] = useState("");
//   const [statusFilter, setStatusFilter] = useState("ALL");
//   const [eventFilter, setEventFilter] = useState("ALL");

//   const token = localStorage.getItem("adminToken");

//   const fetchTeams = useCallback(async () => {
//     const res = await axios.get(
//       "https://parikirama-2k26-1.onrender.com/api/admin/registrations",
//       {
//         headers: { Authorization: `Bearer ${token}` },
//       }
//     );
//     setTeams(res.data);
//   }, [token]);

//   const fetchStats = useCallback(async () => {
//     const res = await axios.get("https://parikirama-2k26-1.onrender.com/api/admin/stats", {
//       headers: { Authorization: `Bearer ${token}` },
//     });
//     setStats(res.data);
//   }, [token]);

//   useEffect(() => {
//     if (!token) {
//       navigate("/admin/login");
//       return;
//     }

//     /* eslint-disable react-hooks/set-state-in-effect */
//     fetchTeams();
//     fetchStats();
//     /* eslint-enable react-hooks/set-state-in-effect */
//   }, [fetchStats, fetchTeams, navigate, token]);

//   const updateStatus = async (id, status) => {
//     await axios.put(
//       `https://parikirama-2k26-1.onrender.com/api/admin/status/${id}`,
//       { status },
//       { headers: { Authorization: `Bearer ${token}` } }
//     );

//     await fetchTeams();
//     await fetchStats();
//   };

//   const deleteTeam = async (id) => {
//     await axios.delete(
//       `https://parikirama-2k26-1.onrender.com/api/admin/${id}`,
//       { headers: { Authorization: `Bearer ${token}` } }
//     );

//     await fetchTeams();
//     await fetchStats();
//   };

//   // 🎯 FILTER LOGIC
//   const filteredTeams = teams.filter(team => {

//     const matchesSearch =
//       team.teamName.toLowerCase().includes(searchTerm.toLowerCase());

//     const matchesStatus =
//       statusFilter === "ALL" || team.paymentStatus === statusFilter;

//     const matchesEvent =
//       eventFilter === "ALL" || team.eventName === eventFilter;

//     return matchesSearch && matchesStatus && matchesEvent;
//   });

//   // Unique event list for dropdown
//   const uniqueEvents = [...new Set(teams.map(team => team.eventName))];

//   return (
//     <div className="page">
//       <div className="background-overlay" />

//       <div className="content-layer container">
//         <h1 className="page-title">Admin Dashboard ⚔️</h1>

//         {stats && (
//           <div className="stats-grid">
//             <div className="panel stat">
//               <div className="stat__label">Total Teams</div>
//               <div className="stat__value">{stats.totalTeams}</div>
//             </div>
//             <div className="panel stat">
//               <div className="stat__label">Pending</div>
//               <div className="stat__value">{stats.totalPending}</div>
//             </div>
//             <div className="panel stat">
//               <div className="stat__label">Verified</div>
//               <div className="stat__value">{stats.totalVerified}</div>
//             </div>
//             <div className="panel stat">
//               <div className="stat__label">Revenue</div>
//               <div className="stat__value">₹{stats.totalRevenue}</div>
//             </div>
//           </div>
//         )}

//         <div className="filters panel">
//           <input
//             type="text"
//             placeholder="Search Team..."
//             className="field"
//             value={searchTerm}
//             onChange={(e) => setSearchTerm(e.target.value)}
//           />

//           <select
//             className="field"
//             value={statusFilter}
//             onChange={(e) => setStatusFilter(e.target.value)}
//           >
//             <option value="ALL">All Status</option>
//             <option value="PENDING">Pending</option>
//             <option value="VERIFIED">Verified</option>
//             <option value="REJECTED">Rejected</option>
//           </select>

//           <select
//             className="field"
//             value={eventFilter}
//             onChange={(e) => setEventFilter(e.target.value)}
//           >
//             <option value="ALL">All Events</option>
//             {uniqueEvents.map((event, index) => (
//               <option key={index} value={event}>
//                 {event}
//               </option>
//             ))}
//           </select>

//           <button
//             type="button"
//             className="btn-primary"
//             onClick={async () => {
//               const response = await axios.get(
//                 "https://parikirama-2k26-1.onrender.com/api/admin/export",
//                 {
//                   headers: { Authorization: `Bearer ${token}` },
//                   responseType: "blob",
//                 }
//               );

//               const url = window.URL.createObjectURL(new Blob([response.data]));
//               const link = document.createElement("a");
//               link.href = url;
//               link.setAttribute("download", "verified_teams.xlsx");
//               document.body.appendChild(link);
//               link.click();
//               link.remove();
//               window.URL.revokeObjectURL(url);
//             }}
//           >
//             Download Verified Teams Excel
//           </button>
//         </div>

//         <div className="panel table-wrap">
//           <div className="table-scroll">
//             <table className="table">
//               <thead>
//                 <tr>
//                   <th>Team</th>
//                   <th>Event</th>
//                   <th>UTR</th>
//                   <th>Status</th>
//                   <th>Screenshot</th>
//                   <th>Actions</th>
//                 </tr>
//               </thead>

//               <tbody>
//                 {filteredTeams.map((team) => (
//                   <tr key={team._id}>
//                     <td>{team.teamName}</td>
//                     <td>{team.eventName}</td>
//                     <td>{team.transactionId}</td>
//                     <td className="status">{team.paymentStatus}</td>
//                     <td>
//                       <a
//                         href={`https://parikirama-2k26-1.onrender.com/${team.screenshot}`}
//                         target="_blank"
//                         rel="noreferrer"
//                         className="link"
//                       >
//                         View
//                       </a>
//                     </td>
//                     <td className="actions">
//                       <button
//                         type="button"
//                         onClick={() => updateStatus(team._id, "VERIFIED")}
//                         className="action-btn approve"
//                       >
//                         Approve
//                       </button>
//                       <button
//                         type="button"
//                         onClick={() => updateStatus(team._id, "REJECTED")}
//                         className="action-btn reject"
//                       >
//                         Reject
//                       </button>
//                       <button
//                         type="button"
//                         onClick={() => deleteTeam(team._id)}
//                         className="action-btn danger"
//                       >
//                         Delete
//                       </button>
//                     </td>
//                   </tr>
//                 ))}
//               </tbody>
//             </table>
//           </div>
//         </div>
//       </div>
//     </div>
//   );

  
// }
   





import { useCallback, useEffect, useState } from "react";
import axios from "axios";
import { useLocation, useNavigate } from "react-router-dom";
import API_BASE from "../config/apiBase";

const Icons = {
  Stats: () => <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><line x1="18" y1="20" x2="18" y2="10"></line><line x1="12" y1="20" x2="12" y2="4"></line><line x1="6" y1="20" x2="6" y2="14"></line></svg>,
  Download: () => <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"></path><polyline points="7 10 12 15 17 10"></polyline><line x1="12" y1="15" x2="12" y2="3"></line></svg>,
  Close: () => <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><line x1="18" y1="6" x2="6" y2="18"></line><line x1="6" y1="6" x2="18" y2="18"></line></svg>
};

export default function AdminDashboard() {
  const navigate = useNavigate();
  const location = useLocation();
  const [teams, setTeams] = useState([]);
  const [stats, setStats] = useState(null);
  const [searchTerm, setSearchTerm] = useState("");
  const [statusFilter, setStatusFilter] = useState("ALL");
  const [eventFilter, setEventFilter] = useState("ALL");
  
  // Screenshot Modal State
  const [viewImg, setViewImg] = useState(null);

  const token = localStorage.getItem("adminToken");

  // Preselect event when coming from event editor (query params)
  useEffect(() => {
    try {
      const sp = new URLSearchParams(location.search || "");
      const qEventName = sp.get("eventName");
      if (qEventName && qEventName.trim()) {
        setEventFilter(qEventName.trim());
      }
    } catch {
      // ignore
    }
  }, [location.search]);

  const fetchTeams = useCallback(async () => {
    try {
      const res = await axios.get(`${API_BASE}/api/vairagi/registrations`, {
        headers: { Authorization: `Bearer ${token}` },
      });
      setTeams(Array.isArray(res.data) ? res.data : []);
    } catch (err) { setTeams([]); }
  }, [token]);

  const fetchStats = useCallback(async () => {
    try {
      const params =
        eventFilter && eventFilter !== "ALL" ? { eventName: eventFilter } : {};

      const res = await axios.get(`${API_BASE}/api/vairagi/stats`, {
        headers: { Authorization: `Bearer ${token}` },
        params,
      });
      setStats(res.data || null);
    } catch (err) { setStats(null); }
  }, [eventFilter, token]);

  useEffect(() => {
    if (!token) { navigate("/vairagi/login"); return; }
    fetchTeams();
    fetchStats();
  }, [fetchTeams, fetchStats, navigate, token]);

  // FIX: Export Excel Logic
  const handleExport = async () => {
    try {
      const response = await axios.get(`${API_BASE}/api/vairagi/export`, {
        headers: { Authorization: `Bearer ${token}` },
        responseType: "blob",
      });
      const blob = new Blob([response.data], { type: "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet" });
      const url = window.URL.createObjectURL(blob);
      const link = document.createElement("a");
      link.href = url;
      link.setAttribute("download", `Verified_Teams_${new Date().toLocaleDateString()}.xlsx`);
      document.body.appendChild(link);
      link.click();
      link.remove();
      window.URL.revokeObjectURL(url);
    } catch (err) { alert("Export Error: " + err.message); }
  };

  const updateStatus = async (id, status) => {
    if(!window.confirm(`Update status to ${status}?`)) return;
    try {
      await axios.put(`${API_BASE}/api/vairagi/status/${id}`, { status }, { headers: { Authorization: `Bearer ${token}` } });
      fetchTeams(); fetchStats();
    } catch (err) { console.log(err); }
  };

  const deleteTeam = async (id) => {
    if(!window.confirm("Delete registration?")) return;
    try {
      await axios.delete(`${API_BASE}/api/vairagi/${id}`, { headers: { Authorization: `Bearer ${token}` } });
      fetchTeams(); fetchStats();
    } catch (err) { console.log(err); }
  };

  const filteredTeams = (teams || []).filter((team) => {
    const name = typeof team?.teamName === "string" ? team.teamName : "";
    return name.toLowerCase().includes(searchTerm.toLowerCase()) &&
           (statusFilter === "ALL" || team?.paymentStatus === statusFilter) &&
           (eventFilter === "ALL" || team?.eventName === eventFilter);
  });

  const uniqueEvents = [...new Set((teams || []).map((t) => t?.eventName).filter(e => e))];

  return (
    <div className="admin-page-wrapper">
      <style>{`
        .admin-page-wrapper { background: #050508; min-height: 100vh; color: #fff; font-family: 'Inter', sans-serif; padding: 120px 20px 60px; }
        .dashboard-container { max-width: 1400px; margin: 0 auto; }
        .dash-header { display: flex; justify-content: space-between; align-items: center; margin-bottom: 40px; flex-wrap: wrap; gap: 20px; }
        .dash-title { font-size: 2rem; font-weight: 900; text-transform: uppercase; background: linear-gradient(135deg, #f97316, #eab308); -webkit-background-clip: text; -webkit-text-fill-color: transparent; }
        
        .stats-row { display: grid; grid-template-columns: repeat(auto-fit, minmax(200px, 1fr)); gap: 15px; margin-bottom: 30px; }
        .stat-card { background: #111; padding: 20px; border-radius: 5px; border: 1px solid #222; text-align: center; }
        .stat-value { font-size: 1.8rem; font-weight: 900; color: #f97316; }

        .filter-bar { background: #111; padding: 15px; border-radius: 5px; border: 1px solid #222; display: flex; gap: 12px; flex-wrap: wrap; margin-bottom: 25px; }
        .admin-field { background: #000; border: 1px solid #333; color: #fff; padding: 10px; border-radius: 5px; flex: 1; min-width: 150px; }
        
        .btn-action { background: #f97316; color: #000; border: none; padding: 10px 20px; border-radius: 5px; font-weight: 800; cursor: pointer; display: flex; align-items: center; gap: 8px; }

        .table-panel { background: #111; border-radius: 5px; border: 1px solid #222; overflow-x: auto; }
        .modern-table { width: 100%; border-collapse: collapse; min-width: 1100px; }
        .modern-table th { background: #1a1a1e; padding: 15px; text-align: left; color: #f97316; font-size: 0.8rem; text-transform: uppercase; }
        .modern-table td { padding: 15px; border-bottom: 1px solid #222; font-size: 0.9rem; }

        .badge { padding: 4px 8px; border-radius: 3px; font-size: 0.7rem; font-weight: 900; }
        .badge-VERIFIED { background: rgba(34, 197, 94, 0.2); color: #22c55e; }
        .badge-PENDING { background: rgba(234, 179, 8, 0.2); color: #eab308; }

        .view-btn { color: #f97316; cursor: pointer; font-weight: 700; text-decoration: underline; background: none; border: none; padding: 0; }

        /* Screenshot Modal */
        .ss-modal-backdrop { position: fixed; inset: 0; background: rgba(0,0,0,0.9); z-index: 10000; display: flex; align-items: center; justify-content: center; padding: 40px; }
        .ss-modal-content { position: relative; max-width: 90%; max-height: 90%; }
        .ss-img { max-width: 100%; max-height: 80vh; border-radius: 5px; border: 2px solid #f97316; }
        .ss-close { position: absolute; top: -50px; right: 0; color: #fff; cursor: pointer; background: none; border: none; }
      `}</style>

      <div className="dashboard-container">
        <header className="dash-header">
          <h1 className="dash-title">Dashboard <Icons.Stats /></h1>
          <button className="btn-action" onClick={() => navigate("/vairagi/events")}>Edit Events</button>
        </header>

        {stats && (
          <div className="stats-row">
            <div className="stat-card"><div>Total</div><div className="stat-value">{stats.totalTeams}</div></div>
            <div className="stat-card"><div>Pending</div><div className="stat-value">{stats.totalPending}</div></div>
            <div className="stat-card"><div>Verified</div><div className="stat-value" style={{color:'#22c55e'}}>{stats.totalVerified}</div></div>
            <div className="stat-card"><div>Revenue</div><div className="stat-value" style={{color:'#eab308'}}>₹{stats.totalRevenue}</div></div>
          </div>
        )}

        <div className="filter-bar">
          <input type="text" placeholder="Search..." className="admin-field" value={searchTerm} onChange={(e) => setSearchTerm(e.target.value)} />
          <select className="admin-field" value={statusFilter} onChange={(e) => setStatusFilter(e.target.value)}>
            <option value="ALL">All Status</option><option value="PENDING">Pending</option><option value="VERIFIED">Verified</option>
          </select>
          <select className="admin-field" value={eventFilter} onChange={(e) => setEventFilter(e.target.value)}>
            <option value="ALL">All Events</option>
            {uniqueEvents.map((ev, i) => (
              <option key={i} value={ev}>
                {ev}
              </option>
            ))}
          </select>
          <button className="btn-action" style={{background: '#22c55e'}} onClick={handleExport}><Icons.Download /> Export Excel</button>
        </div>

        <div className="table-panel">
          <table className="modern-table">
            <thead>
              <tr>
                <th>Team</th>
                <th>Event</th>
                <th>Members</th>
                <th>Leader</th>
                <th>Member Names</th>
                <th>UTR</th>
                <th>Status</th>
                <th>Screenshot</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {filteredTeams.map((team) => {
                const membersArray = Array.isArray(team.teamMembers)
                  ? team.teamMembers
                  : [];
                const memberCount = 1 + membersArray.length; // leader + members
                const memberNamesDisplay =
                  membersArray.length > 0 ? membersArray.join(", ") : "-";
                return (
                  <tr key={team._id}>
                    <td>{team.teamName}</td>
                    <td>{team.eventName}</td>
                    <td>{memberCount}</td>
                    <td>{team.leaderName || "-"}</td>
                    <td>{memberNamesDisplay}</td>
                    <td>{team.transactionId}</td>
                    <td>
                      <span className={`badge badge-${team.paymentStatus}`}>
                        {team.paymentStatus}
                      </span>
                    </td>
                    <td>
                      {team.screenshot ? (
                        <button
                          className="view-btn"
                          onClick={() => setViewImg(team.screenshot)}
                        >
                          View Screenshot
                        </button>
                      ) : (
                        "-"
                      )}
                    </td>
                    <td>
                      <button
                        onClick={() => updateStatus(team._id, "VERIFIED")}
                        style={{
                          color: "#22c55e",
                          marginRight: "10px",
                          background: "none",
                          border: "none",
                          cursor: "pointer",
                          fontWeight: "800"
                        }}
                      >
                        Approve
                      </button>
                      <button
                        onClick={() => updateStatus(team._id, "REJECTED")}
                        style={{
                          color: "#eab308",
                          marginRight: "10px",
                          background: "none",
                          border: "none",
                          cursor: "pointer",
                          fontWeight: "800"
                        }}
                      >
                        Reject
                      </button>
                      <button
                        onClick={() => deleteTeam(team._id)}
                        style={{
                          color: "#ef4444",
                          background: "none",
                          border: "none",
                          cursor: "pointer",
                          fontWeight: "800"
                        }}
                      >
                        Delete
                      </button>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>

      {/* --- SCREENSHOT OVERLAY --- */}
      {viewImg && (
        <div className="ss-modal-backdrop" onClick={() => setViewImg(null)}>
          <div className="ss-modal-content" onClick={(e) => e.stopPropagation()}>
            <button className="ss-close" onClick={() => setViewImg(null)}><Icons.Close /></button>
            <img src={viewImg} alt="Payment Proof" className="ss-img" />
            <div style={{textAlign:'center', marginTop:'15px'}}><a href={viewImg} download className="btn-action" style={{display:'inline-flex'}}>Download Original</a></div>
          </div>
        </div>
      )}
    </div>
  );
}
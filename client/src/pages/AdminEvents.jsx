// import { useEffect, useMemo, useState } from "react";
// import axios from "axios";
// import { useNavigate } from "react-router-dom";
// import API_BASE from "../config/apiBase";
// import Loading from "../components/Loading";


// const emptyCoordinator = { name: "", phone: "" };

// export default function AdminEvents() {
//   const navigate = useNavigate();
//   const token = localStorage.getItem("adminToken");

//   const [events, setEvents] = useState([]);
//   const [selectedId, setSelectedId] = useState("");
//   const [saving, setSaving] = useState(false);
//   const [statusMsg, setStatusMsg] = useState("");
//   const [createForm, setCreateForm] = useState({
//     title: "",
//     slug: "",
//     fee: 0,
//     maxTeamSize: 1,
//   });

//   const selectedEvent = useMemo(
//     () => events.find((e) => e._id === selectedId) || null,
//     [events, selectedId]
//   );

//   const [form, setForm] = useState(null);

//   useEffect(() => {
//     if (!token) {
//       navigate("/admin/login");
//       return;
//     }

//     axios
//       .get(`${API_BASE}/api/admin/events`, {
//         headers: { Authorization: `Bearer ${token}` },
//       })
//       .then((res) => {
//         const list = Array.isArray(res.data) ? res.data : [];
//         setEvents(list);
//         if (list.length > 0) setSelectedId(list[0]._id);
//       })
//       .catch((err) => {
//         console.log("Fetch Events Error:", err);
//         setEvents([]);
//       });
//   }, [navigate, token]);

//   useEffect(() => {
//     if (!selectedEvent) return;

//     setForm({
//       _id: selectedEvent._id,
//       title: selectedEvent.title || "",
//       slug: selectedEvent.slug || "",
//       fee: selectedEvent.fee ?? 0,
//       maxTeamSize: selectedEvent.maxTeamSize ?? 1,

//       departmentName: selectedEvent.departmentName || "",
//       tagline: selectedEvent.tagline || "",
//       description: selectedEvent.description || "",

//       schedule: selectedEvent.schedule || "",
//       duration: selectedEvent.duration || "",
//       location: selectedEvent.location || "",
//       date: selectedEvent.date || "",
//       time: selectedEvent.time || "",
//       venue: selectedEvent.venue || "",

//       teamSize: selectedEvent.teamSize || "",

//       rulesText: Array.isArray(selectedEvent.rules)
//         ? selectedEvent.rules.join("\n")
//         : "",

//       facultyCoordinator: selectedEvent.facultyCoordinator || emptyCoordinator,
//       studentCoordinator: selectedEvent.studentCoordinator || emptyCoordinator,
//       contact: selectedEvent.contact || "",
//     });

//     setStatusMsg("");
//   }, [selectedEvent]);

//   const updateField = (key, value) => {
//     setForm((prev) => ({ ...prev, [key]: value }));
//   };

//   const updateCoordinator = (key, subKey, value) => {
//     setForm((prev) => ({
//       ...prev,
//       [key]: { ...(prev?.[key] || emptyCoordinator), [subKey]: value },
//     }));
//   };

//   const save = async () => {
//     if (!form?._id) return;
//     setSaving(true);
//     setStatusMsg("");

//     try {
//       const payload = {
//         title: form.title,
//         slug: form.slug,
//         fee: Number(form.fee),
//         maxTeamSize: Number(form.maxTeamSize),

//         departmentName: form.departmentName,
//         tagline: form.tagline,
//         description: form.description,

//         schedule: form.schedule,
//         duration: form.duration,
//         location: form.location,
//         date: form.date,
//         time: form.time,
//         venue: form.venue,

//         teamSize: form.teamSize,
//         rules: form.rulesText, // server splits by newline

//         facultyCoordinator: form.facultyCoordinator,
//         studentCoordinator: form.studentCoordinator,
//         contact: form.contact,
//       };

//       const res = await axios.put(
//         `${API_BASE}/api/admin/events/${form._id}`,
//         payload,
//         { headers: { Authorization: `Bearer ${token}` } }
//       );

//       setEvents((prev) => prev.map((e) => (e._id === form._id ? res.data : e)));
//       setStatusMsg("Saved ✅");
//     } catch (err) {
//       console.log("Save Event Error:", err);
//       setStatusMsg("Save failed ❌");
//     } finally {
//       setSaving(false);
//     }
//   };

//   const createEvent = async () => {
//     setStatusMsg("");
//     try {
//       const res = await axios.post(
//         `${API_BASE}/api/admin/events`,
//         {
//           title: createForm.title,
//           slug: createForm.slug,
//           fee: Number(createForm.fee),
//           maxTeamSize: Number(createForm.maxTeamSize),
//         },
//         { headers: { Authorization: `Bearer ${token}` } }
//       );

//       const created = res.data;
//       setEvents((prev) => [created, ...prev]);
//       setSelectedId(created._id);
//       setCreateForm({ title: "", slug: "", fee: 0, maxTeamSize: 1 });
//       setStatusMsg("Event created ✅");
//     } catch (err) {
//       console.log("Create Event Error:", err);
//       setStatusMsg("Create failed ❌ (check slug unique)");
//     }
//   };

//   const deleteEvent = async () => {
//     if (!form?._id) return;
//     const ok = window.confirm(
//       `Delete this event?\n\n${form.title}\n\nThis cannot be undone.`
//     );
//     if (!ok) return;

//     setStatusMsg("");
//     try {
//       await axios.delete(`${API_BASE}/api/admin/events/${form._id}`, {
//         headers: { Authorization: `Bearer ${token}` },
//       });

//       const deletedId = form._id;
//       setEvents((prev) => prev.filter((e) => e._id !== deletedId));
//       setSelectedId((prevSelected) => (prevSelected === deletedId ? "" : prevSelected));
//       setForm(null);
//       setStatusMsg("Event deleted ✅");
//     } catch (err) {
//       console.log("Delete Event Error:", err);
//       setStatusMsg("Delete failed ❌");
//     }
//   };

//   if (!token) return null;

//   return (
//     <div className="page">
//       <div className="background-overlay" />
//       <div className="content-layer container">
//         <div style={{ display: "flex", gap: 12, alignItems: "center" }}>
//           <h1 className="page-title" style={{ margin: 0 }}>
//             Admin • Event Info Editor
//           </h1>
//           <button
//             type="button"
//             className="btn-primary"
//             onClick={() => navigate("/admin/dashboard")}
//           >
//             Back to Dashboard
//           </button>
//         </div>

//         <div className="panel" style={{ marginTop: 16 }}>
//           <div
//             style={{
//               display: "grid",
//               gridTemplateColumns: "280px 1fr",
//               gap: 16,
//             }}
//           >
//             <div>
//               <div style={{ fontWeight: 700, marginBottom: 8 }}>Add New Event</div>
//               <div className="stack">
//                 <input
//                   className="field"
//                   value={createForm.title}
//                   onChange={(e) =>
//                     setCreateForm((p) => ({ ...p, title: e.target.value }))
//                   }
//                   placeholder="Event Title"
//                 />
//                 <input
//                   className="field"
//                   value={createForm.slug}
//                   onChange={(e) =>
//                     setCreateForm((p) => ({ ...p, slug: e.target.value }))
//                   }
//                   placeholder="Slug (unique, e.g. rune-of-algorithms)"
//                 />
//                 <input
//                   className="field"
//                   value={createForm.fee}
//                   onChange={(e) =>
//                     setCreateForm((p) => ({ ...p, fee: e.target.value }))
//                   }
//                   placeholder="Fee"
//                 />
//                 <input
//                   className="field"
//                   value={createForm.maxTeamSize}
//                   onChange={(e) =>
//                     setCreateForm((p) => ({ ...p, maxTeamSize: e.target.value }))
//                   }
//                   placeholder="Max Team Size (number)"
//                 />
//                 <button type="button" className="btn-primary" onClick={createEvent}>
//                   Add Event
//                 </button>
//               </div>

//               <hr style={{ margin: "16px 0", opacity: 0.2 }} />

//               <div style={{ fontWeight: 700, marginBottom: 8 }}>Events</div>
//               <select
//                 className="field"
//                 value={selectedId}
//                 onChange={(e) => setSelectedId(e.target.value)}
//               >
//                 {events.map((e) => (
//                   <option key={e._id} value={e._id}>
//                     {e.title}
//                   </option>
//                 ))}
//               </select>
//               <p style={{ marginTop: 10, opacity: 0.8 }}>
//                 Select event, type info, then Save.
//               </p>
//             </div>

//             {!form ? (
//               <Loading />
              
//             ) : (
//               <div className="stack">
//                 <div style={{ display: "flex", gap: 12, alignItems: "center" }}>
//                   <button type="button" className="btn-primary" onClick={save} disabled={saving}>
//                     {saving ? "Saving..." : "Save"}
//                   </button>
//                   <button
//                     type="button"
//                     className="action-btn danger"
//                     onClick={deleteEvent}
//                     disabled={saving}
//                   >
//                     Delete Event
//                   </button>
//                   {statusMsg && <span style={{ opacity: 0.9 }}>{statusMsg}</span>}
//                 </div>

//                 <div
//                   style={{
//                     display: "grid",
//                     gridTemplateColumns: "1fr 1fr",
//                     gap: 12,
//                   }}
//                 >
//                   <input
//                     className="field"
//                     value={form.title}
//                     onChange={(e) => updateField("title", e.target.value)}
//                     placeholder="Event Name (Title)"
//                   />
//                   <input
//                     className="field"
//                     value={form.departmentName}
//                     onChange={(e) => updateField("departmentName", e.target.value)}
//                     placeholder="Department Name"
//                   />
//                 </div>

//                 <div
//                   style={{
//                     display: "grid",
//                     gridTemplateColumns: "1fr 1fr",
//                     gap: 12,
//                   }}
//                 >
//                   <input
//                     className="field"
//                     value={form.slug}
//                     onChange={(e) => updateField("slug", e.target.value)}
//                     placeholder="Slug (do not change unless needed)"
//                   />
//                   <input
//                     className="field"
//                     value={form.tagline}
//                     onChange={(e) => updateField("tagline", e.target.value)}
//                     placeholder="Tagline"
//                   />
//                 </div>

//                 <textarea
//                   className="field"
//                   value={form.description}
//                   onChange={(e) => updateField("description", e.target.value)}
//                   placeholder="Event Description"
//                   rows={4}
//                 />

//                 <div
//                   style={{
//                     display: "grid",
//                     gridTemplateColumns: "1fr 1fr 1fr",
//                     gap: 12,
//                   }}
//                 >
//                   <input
//                     className="field"
//                     value={form.schedule}
//                     onChange={(e) => updateField("schedule", e.target.value)}
//                     placeholder="Schedule (e.g. 6 March 10am)"
//                   />
//                   <input
//                     className="field"
//                     value={form.duration}
//                     onChange={(e) => updateField("duration", e.target.value)}
//                     placeholder="Duration (e.g. 2 hours)"
//                   />
//                   <input
//                     className="field"
//                     value={form.location}
//                     onChange={(e) => updateField("location", e.target.value)}
//                     placeholder="Location (e.g. Seminar Hall)"
//                   />
//                 </div>

//                 <div
//                   style={{
//                     display: "grid",
//                     gridTemplateColumns: "1fr 1fr 1fr",
//                     gap: 12,
//                   }}
//                 >
//                   <input
//                     className="field"
//                     value={form.teamSize}
//                     onChange={(e) => updateField("teamSize", e.target.value)}
//                     placeholder="Team Size (e.g. 1-3)"
//                   />
//                   <input
//                     className="field"
//                     value={form.fee}
//                     onChange={(e) => updateField("fee", e.target.value)}
//                     placeholder="Fee"
//                   />
//                   <input
//                     className="field"
//                     value={form.maxTeamSize}
//                     onChange={(e) => updateField("maxTeamSize", e.target.value)}
//                     placeholder="Max Team Size (number)"
//                   />
//                 </div>

//                 <textarea
//                   className="field"
//                   value={form.rulesText}
//                   onChange={(e) => updateField("rulesText", e.target.value)}
//                   placeholder={"Event Rules (one rule per line)\n1) ...\n2) ..."}
//                   rows={6}
//                 />

//                 <div
//                   style={{
//                     display: "grid",
//                     gridTemplateColumns: "1fr 1fr",
//                     gap: 12,
//                   }}
//                 >
//                   <div className="panel">
//                     <div style={{ fontWeight: 700, marginBottom: 8 }}>
//                       Faculty Co-ordinator
//                     </div>
//                     <input
//                       className="field"
//                       value={form.facultyCoordinator?.name || ""}
//                       onChange={(e) =>
//                         updateCoordinator("facultyCoordinator", "name", e.target.value)
//                       }
//                       placeholder="Name"
//                     />
//                     <input
//                       className="field"
//                       value={form.facultyCoordinator?.phone || ""}
//                       onChange={(e) =>
//                         updateCoordinator("facultyCoordinator", "phone", e.target.value)
//                       }
//                       placeholder="Contact"
//                       style={{ marginTop: 10 }}
//                     />
//                   </div>

//                   <div className="panel">
//                     <div style={{ fontWeight: 700, marginBottom: 8 }}>
//                       Student Co-ordinator
//                     </div>
//                     <input
//                       className="field"
//                       value={form.studentCoordinator?.name || ""}
//                       onChange={(e) =>
//                         updateCoordinator("studentCoordinator", "name", e.target.value)
//                       }
//                       placeholder="Name"
//                     />
//                     <input
//                       className="field"
//                       value={form.studentCoordinator?.phone || ""}
//                       onChange={(e) =>
//                         updateCoordinator("studentCoordinator", "phone", e.target.value)
//                       }
//                       placeholder="Contact"
//                       style={{ marginTop: 10 }}
//                     />
//                   </div>
//                 </div>

//                 <input
//                   className="field"
//                   value={form.contact}
//                   onChange={(e) => updateField("contact", e.target.value)}
//                   placeholder="Other Contact (optional)"
//                 />
//               </div>
//             )}
//           </div>
//         </div>
//       </div>
//     </div>
//   );
// }










import { useEffect, useMemo, useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import API_BASE from "../config/apiBase";
import Loading from "../components/Loading";

const emptyCoordinator = { name: "", phone: "" };

const Icons = {
  Back: () => <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><line x1="19" y1="12" x2="5" y2="12"></line><polyline points="12 19 5 12 12 5"></polyline></svg>,
  Plus: () => <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><line x1="12" y1="5" x2="12" y2="19"></line><line x1="5" y1="12" x2="19" y2="12"></line></svg>,
  Save: () => <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M19 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11l5 5v11a2 2 0 0 1-2 2z"></path><polyline points="17 21 17 13 7 13 7 21"></polyline><polyline points="7 3 7 8 15 8"></polyline></svg>
};

export default function AdminEvents() {
  const navigate = useNavigate();
  const token = localStorage.getItem("adminToken");

  const [events, setEvents] = useState([]);
  const [selectedId, setSelectedId] = useState("");
  const [loadingEvents, setLoadingEvents] = useState(true);
  const [loadErr, setLoadErr] = useState("");
  const [saving, setSaving] = useState(false);
  const [statusMsg, setStatusMsg] = useState("");
  const [createForm, setCreateForm] = useState({
    title: "",
    slug: "",
    fee: 0,
    maxTeamSize: 1
  });
  const [form, setForm] = useState(null);

  const selectedEvent = useMemo(
    () => events.find((e) => e._id === selectedId) || null,
    [events, selectedId]
  );

  // --- ORIGINAL LOGIC: FETCHING ---
  useEffect(() => {
    if (!token) { navigate("/vairagi/login"); return; }
    let ignore = false;
    setLoadingEvents(true);
    setLoadErr("");
    axios
      .get(`${API_BASE}/api/vairagi/events`, {
        headers: { Authorization: `Bearer ${token}` }
      })
      .then((res) => {
        if (ignore) return;
        const list = Array.isArray(res.data) ? res.data : [];
        setEvents(list);
        setSelectedId((prev) => {
          if (prev && list.some((e) => e._id === prev)) return prev;
          return list.length > 0 ? list[0]._id : "";
        });
      })
      .catch((err) => {
        if (ignore) return;
        const msg =
          err?.response?.status === 404
            ? "Events API route not found (404). Backend route mismatch."
            : err?.response?.data?.message || err?.message || "Failed to load events.";
        setEvents([]);
        setSelectedId("");
        setLoadErr(msg);
      })
      .finally(() => {
        if (ignore) return;
        setLoadingEvents(false);
      });

    return () => {
      ignore = true;
    };
  }, [navigate, token]);

  // --- ORIGINAL LOGIC: FORM POPULATION ---
  useEffect(() => {
    if (!selectedEvent) return;
    setForm({
      _id: selectedEvent._id,
      title: selectedEvent.title || "",
      slug: selectedEvent.slug || "",
      fee: selectedEvent.fee ?? 0,
      maxTeamSize: selectedEvent.maxTeamSize ?? 1,
      departmentName: selectedEvent.departmentName || "",
      tagline: selectedEvent.tagline || "",
      description: selectedEvent.description || "",
      schedule: selectedEvent.schedule || "",
      duration: selectedEvent.duration || "",
      location: selectedEvent.location || "",
      date: selectedEvent.date || "",
      time: selectedEvent.time || "",
      venue: selectedEvent.venue || "",
      teamSize: selectedEvent.teamSize || "",
      rulesText: Array.isArray(selectedEvent.rules) ? selectedEvent.rules.join("\n") : "",
      facultyCoordinator: selectedEvent.facultyCoordinator || emptyCoordinator,
      studentCoordinator: selectedEvent.studentCoordinator || emptyCoordinator,
      contact: selectedEvent.contact || "",
      // New per–event payment config fields
      upiId: selectedEvent.upiId || "",
      upiQrUrl: selectedEvent.upiQrUrl || ""
    });
    setStatusMsg("");
  }, [selectedEvent]);

  const updateField = (key, value) => setForm(p => ({ ...p, [key]: value }));
  const updateCoordinator = (k, sk, v) => setForm(p => ({ ...p, [k]: { ...(p?.[k] || emptyCoordinator), [sk]: v } }));

  // --- ORIGINAL LOGIC: SAVE/CREATE/DELETE ---
  const save = async () => {
    if (!form?._id) return;
    setSaving(true);
    try {
      const rulesArr = String(form.rulesText || "")
        .split("\n")
        .map((s) => s.trim())
        .filter(Boolean);
      const payload = {
        ...form,
        fee: Number(form.fee) || 0,
        rules: rulesArr
      };

      const res = await axios.put(
        `${API_BASE}/api/vairagi/events/${form._id}`,
        payload,
        { headers: { Authorization: `Bearer ${token}` } }
      );
      setEvents(p => p.map(e => (e._id === form._id ? res.data : e)));
      setStatusMsg("Saved ✅");
    } catch (err) { setStatusMsg("Error ❌"); } finally { setSaving(false); }
  };

  const createEvent = async () => {
    try {
      const res = await axios.post(`${API_BASE}/api/vairagi/events`, createForm, { headers: { Authorization: `Bearer ${token}` } });
      setEvents(p => [res.data, ...p]);
      setSelectedId(res.data._id);
      setCreateForm({ title: "", slug: "", fee: 0, maxTeamSize: 1 });
      setStatusMsg("Created ✅");
    } catch (err) { setStatusMsg("Failed ❌"); }
  };

  const deleteEvent = async () => {
    if (!form?._id || !window.confirm("Delete this event?")) return;
    try {
      await axios.delete(`${API_BASE}/api/vairagi/events/${form._id}`, { headers: { Authorization: `Bearer ${token}` } });
      setEvents(p => p.filter(e => e._id !== form._id));
      setForm(null);
    } catch (err) { setStatusMsg("Error ❌"); }
  };

  return (
    <div className="admin-editor-page">
      <style>{`
        .admin-editor-page { background: #050508; min-height: 100vh; color: #fff; font-family: 'Inter', sans-serif; padding: 120px 4% 60px; }
        .editor-container { max-width: 1400px; margin: 0 auto; }
        .header-nav { display: flex; justify-content: space-between; align-items: center; margin-bottom: 30px; }
        .title-glow { font-size: 1.8rem; font-weight: 900; text-transform: uppercase; background: linear-gradient(90deg, #f97316, #eab308); -webkit-background-clip: text; -webkit-text-fill-color: transparent; }
        
        .dash-btn { background: #111; border: 1px solid #333; color: #fff; padding: 10px 20px; border-radius: 5px; cursor: pointer; display: flex; align-items: center; gap: 8px; font-weight: 700; transition: 0.3s; }
        .dash-btn:hover { background: #fff; color: #000; }

        .editor-grid { display: grid; grid-template-columns: 300px 1fr; gap: 25px; align-items: start; }
        @media (max-width: 900px) { .editor-grid { grid-template-columns: 1fr; } }

        /* Left Panel: Selection */
        .side-panel { background: #111; padding: 20px; border-radius: 5px; border: 1px solid #222; }
        .panel-label { color: #f97316; font-size: 0.75rem; text-transform: uppercase; font-weight: 800; margin-bottom: 15px; display: block; }
        
        .input-box { background: #000; border: 1px solid #333; color: #fff; padding: 10px 12px; border-radius: 5px; width: 100%; margin-bottom: 10px; outline: none; }
        .input-box:focus { border-color: #f97316; }

        /* Right Panel: Form */
        .main-form { background: #111; padding: 30px; border-radius: 5px; border: 1px solid #222; }
        .form-grid { display: grid; grid-template-columns: repeat(auto-fit, minmax(200px, 1fr)); gap: 15px; margin-bottom: 15px; }

        .save-bar { display: flex; gap: 12px; align-items: center; margin-bottom: 25px; border-bottom: 1px solid #222; padding-bottom: 15px; }
        .btn-s { background: #22c55e; color: #000; border: none; padding: 10px 25px; border-radius: 5px; font-weight: 800; cursor: pointer; display: flex; align-items: center; gap: 8px; }
        .btn-d { background: #ef4444; color: #fff; border: none; padding: 10px 20px; border-radius: 5px; font-weight: 800; cursor: pointer; }

        .coord-box { background: #08080a; padding: 15px; border-radius: 5px; border: 1px solid #222; }
      `}</style>

      <div className="editor-container">
        <header className="header-nav">
          <h1 className="title-glow">Arena Editor •</h1>
          <button
            className="dash-btn"
            onClick={() => {
              const eventName = form?.title ? encodeURIComponent(String(form.title)) : "";
              navigate(eventName ? `/vairagi/dashboard?eventName=${eventName}` : "/vairagi/dashboard");
            }}
          >
            <Icons.Back /> Dashboard
          </button>
        </header>

        <div className="editor-grid">
          {/* Create & Select Panel */}
          <aside className="side-panel">
            <span className="panel-label">New Competition</span>
            <input
              className="input-box"
              placeholder="Title"
              value={createForm.title}
              onChange={e => setCreateForm(p => ({ ...p, title: e.target.value }))}
            />
            <input
              className="input-box"
              placeholder="Slug"
              value={createForm.slug}
              onChange={e => setCreateForm(p => ({ ...p, slug: e.target.value }))}
            />
            <input
              className="input-box"
              type="number"
              min="1"
              placeholder="Max Team Size (including leader)"
              value={createForm.maxTeamSize}
              onChange={e =>
                setCreateForm(p => ({
                  ...p,
                  maxTeamSize: Number(e.target.value) || 1
                }))
              }
            />
            <button
              className="dash-btn"
              style={{
                width: "100%",
                justifyContent: "center",
                background: "#f97316",
                color: "#000",
                border: "none",
                marginBottom: "20px"
              }}
              onClick={createEvent}
            >
              <Icons.Plus /> Create
            </button>
            
            <span className="panel-label">Load Event</span>
            <select className="input-box" value={selectedId} onChange={e => setSelectedId(e.target.value)}>
              {events.map(e => <option key={e._id} value={e._id}>{e.title}</option>)}
            </select>
          </aside>

          {/* Edit Panel */}
          <main className="main-form">
            {loadingEvents ? (
              <Loading />
            ) : loadErr ? (
              <div style={{ background: "#0b0b10", border: "1px solid #ef4444", borderRadius: 8, padding: 16 }}>
                <div style={{ fontWeight: 900, marginBottom: 6 }}>Couldn’t load events</div>
                <div style={{ opacity: 0.9, fontSize: 14, marginBottom: 12 }}>{loadErr}</div>
                <button
                  className="dash-btn"
                  onClick={() => window.location.reload()}
                  style={{ borderColor: "#ef4444" }}
                >
                  Retry
                </button>
              </div>
            ) : !form ? (
              <div style={{ background: "#0b0b10", border: "1px solid #222", borderRadius: 8, padding: 16 }}>
                <div style={{ fontWeight: 900, marginBottom: 6 }}>No event selected</div>
                <div style={{ opacity: 0.9, fontSize: 14 }}>
                  Create a new competition from the left panel, or select one to edit.
                </div>
              </div>
            ) : (
              <>
                <div className="save-bar">
                  <button className="btn-s" onClick={save} disabled={saving}>{saving ? "Saving..." : <><Icons.Save /> Save</>}</button>
                  <button className="btn-d" onClick={deleteEvent}>Delete</button>
                  {statusMsg && <span style={{fontSize:'0.8rem', fontWeight:800, color:'#f97316'}}>{statusMsg}</span>}
                </div>

                <div className="form-grid">
                  <input
                    className="input-box"
                    value={form.title}
                    onChange={e => updateField("title", e.target.value)}
                    placeholder="Title"
                  />
                  <input
                    className="input-box"
                    value={form.departmentName}
                    onChange={e => updateField("departmentName", e.target.value)}
                    placeholder="Dept"
                  />
                </div>
                
                <input
                  className="input-box"
                  value={form.tagline}
                  onChange={e => updateField("tagline", e.target.value)}
                  placeholder="Tagline"
                />
                <textarea
                  className="input-box"
                  rows={4}
                  value={form.description}
                  onChange={e => updateField("description", e.target.value)}
                  placeholder="Description"
                />
                
                <div className="form-grid">
                  <input
                    className="input-box"
                    value={form.schedule}
                    onChange={e => updateField("schedule", e.target.value)}
                    placeholder="Date/Time"
                  />
                  <input
                    className="input-box"
                    value={form.location}
                    onChange={e => updateField("location", e.target.value)}
                    placeholder="Venue"
                  />
                  <input
                    className="input-box"
                    value={form.fee}
                    onChange={e => updateField("fee", e.target.value)}
                    placeholder="Fee per head (₹)"
                  />
                  <input
                    className="input-box"
                    type="number"
                    min="1"
                    value={form.maxTeamSize}
                    onChange={e =>
                      updateField(
                        "maxTeamSize",
                        Number(e.target.value) > 0 ? Number(e.target.value) : 1
                      )
                    }
                    placeholder="Max team size (including leader)"
                  />
                </div>

                {/* Per–event payment configuration (used on Register page) */}
                <div className="form-grid">
                  <input
                    className="input-box"
                    value={form.upiId}
                    onChange={e => updateField("upiId", e.target.value)}
                    placeholder="UPI ID (e.g. name@upi)"
                  />
                  <input
                    className="input-box"
                    value={form.upiQrUrl}
                    onChange={e => updateField("upiQrUrl", e.target.value)}
                    placeholder="QR Image URL or path"
                  />
                </div>

                <span className="panel-label">Rules (NewLine for each)</span>
                <textarea className="input-box" rows={6} style={{borderLeft:'3px solid #f97316'}} value={form.rulesText} onChange={e => updateField("rulesText", e.target.value)} />

                <div className="form-grid" style={{marginTop:'15px'}}>
                  <div className="coord-box">
                    <span className="panel-label">Faculty Head</span>
                    <input className="input-box" value={form.facultyCoordinator.name} onChange={e => updateCoordinator("facultyCoordinator", "name", e.target.value)} placeholder="Name" />
                    <input className="input-box" style={{marginBottom:0}} value={form.facultyCoordinator.phone} onChange={e => updateCoordinator("facultyCoordinator", "phone", e.target.value)} placeholder="Phone" />
                  </div>
                  <div className="coord-box">
                    <span className="panel-label">Student Head</span>
                    <input className="input-box" value={form.studentCoordinator.name} onChange={e => updateCoordinator("studentCoordinator", "name", e.target.value)} placeholder="Name" />
                    <input className="input-box" style={{marginBottom:0}} value={form.studentCoordinator.phone} onChange={e => updateCoordinator("studentCoordinator", "phone", e.target.value)} placeholder="Phone" />
                  </div>
                </div>
              </>
            )}
          </main>
        </div>
      </div>
    </div>
  );
}
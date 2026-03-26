import { useState, useEffect } from "react";
import Dashboard from "./Dashboard";
import Students from "./Students";
import Payments from "./Payments";

function App() {
  const [activePage, setActivePage] = useState("dashboard");

  // 🔹 Global students state
  const [students, setStudents] = useState(() => {
    const saved = localStorage.getItem("students");
    return saved ? JSON.parse(saved) : [];
  });

  const [archive, setArchive] = useState(() => {
    const saved = localStorage.getItem("archive");
    return saved ? JSON.parse(saved) : [];
  });

  const today = new Date();
  const currentMonth = today.getMonth() + 1;

  // 🔹 Oy tugaganda avtomatik arxivga o'tkazish
  useEffect(() => {
    const lastSavedMonth = localStorage.getItem("lastMonth") || currentMonth;
    if (parseInt(lastSavedMonth) !== currentMonth) {
      // Arxivga o'tkazish
      const monthReport = students.map((s) => ({
        ...s,
        month: parseInt(lastSavedMonth),
      }));
      setArchive([...archive, ...monthReport]);

      // Hammasini resetlash
      setStudents(students.map((s) => ({ ...s, paidAmount: 0 })));
      localStorage.setItem("lastMonth", currentMonth);
    }
  }, []);

  useEffect(() => {
    localStorage.setItem("students", JSON.stringify(students));
    localStorage.setItem("archive", JSON.stringify(archive));
  }, [students, archive]);

  const sahifaNomi = {
    dashboard: "Bosh sahifa",
    students: "O‘quvchilar",
    payments: "To‘lovlar",
    archive: "Arxiv",
  };

  return (
    <div className="app">
      {/* Sidebar */}
      <div className="sidebar">
        <h2 className="logo">EduPay</h2>
        <div className="menu">
          {Object.keys(sahifaNomi).map((key) => (
            <button
              key={key}
              className={activePage === key ? "active" : ""}
              onClick={() => setActivePage(key)}
            >
              {key === "dashboard"
                ? "🏠 "
                : key === "students"
                ? "👨‍🎓 "
                : key === "payments"
                ? "💰 "
                : "📦 "}
              {sahifaNomi[key]}
            </button>
          ))}
        </div>
      </div>

      {/* Main */}
      <div className="main">
        <div className="topbar">
          <h1>{sahifaNomi[activePage]}</h1>
        </div>

        <div className="content">
          {activePage === "dashboard" && <Dashboard students={students} />}
          {activePage === "students" && (
            <Students students={students} setStudents={setStudents} />
          )}
          {activePage === "payments" && (
            <Payments students={students} setStudents={setStudents} />
          )}
          {activePage === "archive" && (
            <div>
              <h3>📦 Arxiv</h3>
              {archive.length > 0 ? (
                <ul>
                  {archive.map((s, idx) => (
                    <li key={idx}>
                      {s.name} - {s.course} - {s.fee} so‘m - To‘langan:{" "}
                      {s.paidAmount || 0} so‘m - Oy: {s.month}
                    </li>
                  ))}
                </ul>
              ) : (
                <p>Arxivda ma’lumot yo‘q</p>
              )}
            </div>
          )}
        </div>
      </div>

      {/* CSS */}
      <style>{`
        .app {
          display:flex;
          min-height:100vh;
          background:#0f172a;
          color:white;
          font-family:sans-serif;
        }
        .sidebar {
          width:220px;
          background:#1e293b;
          padding:20px;
        }
        .sidebar .logo {
          margin-bottom:20px;
        }
        .sidebar .menu button {
          display:block;
          width:100%;
          padding:10px;
          margin-bottom:10px;
          border:none;
          background:#334155;
          color:white;
          border-radius:6px;
          cursor:pointer;
          text-align:left;
          transition:0.3s;
        }
        .sidebar .menu button.active,
        .sidebar .menu button:hover {
          background:linear-gradient(90deg,#38bdf8,#6366f1);
        }
        .main {
          flex:1;
          padding:20px;
          overflow-y:auto;
        }
        .topbar h1 {
          margin-bottom:20px;
        }
      `}</style>
    </div>
  );
}

export default App;
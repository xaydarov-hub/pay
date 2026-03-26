import React, { useState } from "react"; // ✅ Bu qatorni qo‘shish kerak

function Dashboard({ students, setStudents }) {
  const [filterPaid, setFilterPaid] = useState("all"); // all, paid, debt
  const today = new Date().getDate();

  // Bugun to‘lov qiladiganlar
  const dueToday = students.filter(
    (s) => parseInt(s.paymentDay) === today && !s.paid
  );

  // Qarzdorlar
  const debtors = students.filter(
    (s) => !s.paid && today > parseInt(s.paymentDay)
  );

  // Umumiy statistika
  const todayIncome = students
    .filter((s) => parseInt(s.paymentDay) === today && s.paid)
    .reduce((acc, s) => acc + Number(s.fee), 0);

  const monthIncome = students
    .filter((s) => s.paid)
    .reduce((acc, s) => acc + Number(s.fee), 0);

  // Students filtered
  const filteredStudents = students.filter((s) => {
    if (filterPaid === "all") return true;
    if (filterPaid === "paid") return s.paid;
    if (filterPaid === "debt") return !s.paid;
    return true;
  });

  // Toggle paid status
  const togglePaid = (id) => {
    const updated = students.map((s) =>
      s.id === id ? { ...s, paid: !s.paid } : s
    );
    setStudents(updated);
  };

  return (
    <div className="dashboard">
      {/* Statistik Cards */}
      <div className="cards">
        <div className="card">
          💰 Bugungi tushum: <strong>{todayIncome} so‘m</strong>
        </div>
        <div className="card">
          📅 Oylik tushum: <strong>{monthIncome} so‘m</strong>
        </div>
        <div className="card">
          👨‍🎓 O‘quvchilar: <strong>{students.length} ta</strong>
        </div>
        <div className="card">
          ❌ Qarzdorlar: <strong>{debtors.length} ta</strong>
        </div>
      </div>

      {/* Bugun to‘lov qiladiganlar */}
      <div className="section">
        <h3>🔔 Bugun to‘lov qiladiganlar</h3>
        {dueToday.length > 0 ? (
          <ul>
            {dueToday.map((s) => (
              <li key={s.id}>
                {s.name} - {s.course} - {s.fee} so‘m
              </li>
            ))}
          </ul>
        ) : (
          <p>Bugun to‘lov qiladigan yo‘q</p>
        )}
      </div>

      {/* Qarzdorlar */}
      <div className="section">
        <h3>⚠️ Qarzdorlar</h3>
        {debtors.length > 0 ? (
          <ul>
            {debtors.map((s) => (
              <li key={s.id}>
                {s.name} - {s.course} - {s.fee} so‘m
              </li>
            ))}
          </ul>
        ) : (
          <p>Qarzdor yo‘q</p>
        )}
      </div>

      {/* Students Filter va List */}
      <div className="section">
        <h3>👨‍🎓 O‘quvchilar ro‘yxati</h3>
        <div className="filters">
          <button
            onClick={() => setFilterPaid("all")}
            className={filterPaid === "all" ? "active" : ""}
          >
            Barchasi
          </button>
          <button
            onClick={() => setFilterPaid("paid")}
            className={filterPaid === "paid" ? "active" : ""}
          >
            To‘lov qilganlar
          </button>
          <button
            onClick={() => setFilterPaid("debt")}
            className={filterPaid === "debt" ? "active" : ""}
          >
            Qarzdorlar
          </button>
        </div>
        <div className="students-list">
          {filteredStudents.length > 0 ? (
            filteredStudents.map((s) => (
              <div
                key={s.id}
                className={`student-card ${s.paid ? "paid" : "debt"}`}
              >
                <div>
                  <strong>{s.name}</strong> - {s.course} - {s.fee} so‘m -{" "}
                  {s.paymentDay}-kun
                </div>
                <button onClick={() => togglePaid(s.id)}>
                  {s.paid ? "✅ To‘lov belgilangan" : "❌ To‘lov qilmagan"}
                </button>
              </div>
            ))
          ) : (
            <p>O‘quvchi yo‘q</p>
          )}
        </div>
      </div>

      {/* CSS */}
      <style>{`
        .dashboard .cards {
          display: grid;
          grid-template-columns: repeat(auto-fit,minmax(200px,1fr));
          gap:15px;
          margin-bottom:20px;
        }
        .dashboard .card {
          background: rgba(255,255,255,0.05);
          padding:20px;
          border-radius:12px;
          transition:0.3s;
          cursor:pointer;
        }
        .dashboard .card:hover {
          transform: translateY(-5px) scale(1.02);
          background: rgba(56,189,248,0.15);
        }
        .dashboard .section {
          background: rgba(255,255,255,0.05);
          padding:20px;
          border-radius:12px;
          margin-bottom:20px;
        }
        .dashboard .section h3 {
          margin-bottom:10px;
        }
        .dashboard .filters {
          display:flex;
          gap:10px;
          margin-bottom:10px;
        }
        .dashboard .filters button {
          padding:5px 12px;
          border:none;
          border-radius:6px;
          cursor:pointer;
          background: #1e293b;
          color:#94a3b8;
          transition:0.3s;
        }
        .dashboard .filters button.active,
        .dashboard .filters button:hover {
          background: linear-gradient(90deg,#38bdf8,#6366f1);
          color:white;
        }
        .students-list .student-card {
          display:flex;
          justify-content:space-between;
          padding:10px 15px;
          margin-bottom:10px;
          border-radius:8px;
          transition:0.3s;
          background: rgba(255,255,255,0.05);
        }
        .students-list .student-card:hover {
          background: rgba(56,189,248,0.1);
        }
        .students-list .student-card.paid {
          border-left: 4px solid #22c55e;
        }
        .students-list .student-card.debt {
          border-left: 4px solid #ef4444;
        }
        .students-list button {
          background:#38bdf8;
          border:none;
          border-radius:6px;
          color:white;
          cursor:pointer;
          padding:4px 10px;
          transition:0.3s;
        }
        .students-list button:hover {
          background:#0ea5e9;
        }
        ul {
          margin-left:20px;
          list-style: disc;
        }
      `}</style>
    </div>
  );
}

export default Dashboard;
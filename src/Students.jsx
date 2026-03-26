// Students.jsx
import React, { useState } from "react";

function Students({ students, setStudents }) {
  const [newStudent, setNewStudent] = useState({
    name: "",
    course: "",
    fee: "",
    paymentDay: "",
  });

  // O‘quvchi qo‘shish
  const addStudent = (e) => {
    e.preventDefault();
    if (!newStudent.name || !newStudent.course || !newStudent.fee || !newStudent.paymentDay) {
      alert("Iltimos barcha maydonlarni to‘ldiring!");
      return;
    }
    setStudents([...students, { ...newStudent, id: Date.now(), paid: false }]);
    setNewStudent({ name: "", course: "", fee: "", paymentDay: "" });
  };

  // O‘quvchini o‘chirish
  const deleteStudent = (id) => {
    if (window.confirm("O‘quvchini o‘chirmoqchimisiz?")) {
      setStudents(students.filter((s) => s.id !== id));
    }
  };

  // To‘lov belgilash
  const togglePaid = (id) => {
    setStudents(students.map((s) => (s.id === id ? { ...s, paid: !s.paid } : s)));
  };

  return (
    <div className="students">
      {/* Qo‘shish formasi */}
      <form onSubmit={addStudent} className="student-form">
        <input
          placeholder="Ism"
          value={newStudent.name}
          onChange={(e) => setNewStudent({ ...newStudent, name: e.target.value })}
        />
        <input
          placeholder="Kurs"
          value={newStudent.course}
          onChange={(e) => setNewStudent({ ...newStudent, course: e.target.value })}
        />
        <input
          type="number"
          placeholder="Oylik to‘lov"
          value={newStudent.fee}
          onChange={(e) => setNewStudent({ ...newStudent, fee: e.target.value })}
        />
        <input
          type="number"
          placeholder="To‘lov kuni"
          min="1"
          max="31"
          value={newStudent.paymentDay}
          onChange={(e) => setNewStudent({ ...newStudent, paymentDay: e.target.value })}
        />
        <button type="submit">➕ Qo‘shish</button>
      </form>

      {/* O‘quvchilar ro‘yxati */}
      <div className="students-list">
        {students.length > 0 ? (
          students.map((s) => (
            <div key={s.id} className={`student-card ${s.paid ? "paid" : "debt"}`}>
              <div>
                <strong>{s.name}</strong> - {s.course} - {s.fee} so‘m - {s.paymentDay}-kun
              </div>
              <div className="card-buttons">
                <button onClick={() => togglePaid(s.id)}>
                  {s.paid ? "✅ To‘lov qilgan" : "❌ To‘lov qilmagan"}
                </button>
                <button className="delete" onClick={() => deleteStudent(s.id)}>
                  🗑 O‘chirish
                </button>
              </div>
            </div>
          ))
        ) : (
          <p>Hozircha o‘quvchi yo‘q</p>
        )}
      </div>

      {/* CSS */}
      <style>{`
        .student-form {
          display:flex;
          gap:10px;
          flex-wrap:wrap;
          margin-bottom:20px;
        }
        .student-form input {
          padding:8px 12px;
          border-radius:6px;
          border:1px solid #94a3b8;
          background:#1e293b;
          color:white;
        }
        .student-form input:focus {
          outline:none;
          border-color:#38bdf8;
        }
        .student-form button {
          padding:8px 14px;
          border:none;
          border-radius:6px;
          background:linear-gradient(90deg,#38bdf8,#6366f1);
          color:white;
          cursor:pointer;
          transition:0.3s;
        }
        .student-form button:hover {
          transform: scale(1.05);
        }
        .students-list .student-card {
          display:flex;
          justify-content:space-between;
          align-items:center;
          padding:12px 15px;
          margin-bottom:10px;
          border-radius:8px;
          transition:0.3s;
          background: rgba(255,255,255,0.05);
        }
        .students-list .student-card:hover {
          background: rgba(56,189,248,0.1);
          transform: translateY(-2px);
        }
        .students-list .student-card.paid {
          border-left:4px solid #22c55e;
        }
        .students-list .student-card.debt {
          border-left:4px solid #ef4444;
        }
        .card-buttons {
          display:flex;
          gap:10px;
        }
        .card-buttons button {
          padding:4px 10px;
          border:none;
          border-radius:6px;
          cursor:pointer;
          transition:0.3s;
        }
        .card-buttons button.delete {
          background:#ef4444;
          color:white;
        }
        .card-buttons button.delete:hover {
          background:#dc2626;
        }
        .card-buttons button:not(.delete) {
          background:#38bdf8;
          color:white;
        }
        .card-buttons button:not(.delete):hover {
          background:#0ea5e9;
        }
      `}</style>
    </div>
  );
}

export default Students;
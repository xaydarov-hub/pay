import { useState } from "react";

function Payments({ students, setStudents }) {
  const [selectedId, setSelectedId] = useState("");
  const [amount, setAmount] = useState("");
  const [message, setMessage] = useState("");

  const today = new Date();
  const currentDay = today.getDate();
  const currentMonth = today.getMonth() + 1;

  const handlePayment = (e) => {
    e.preventDefault();
    if (!selectedId || !amount) {
      alert("Iltimos, o‘quvchi va summani kiriting!");
      return;
    }

    const updatedStudents = students.map((s) => {
      if (s.id === parseInt(selectedId)) {
        const paidAmount = (s.paidAmount || 0) + Number(amount);
        return {
          ...s,
          paidAmount,
          paid: paidAmount >= Number(s.fee), // to‘liq to‘lov qilgan bo‘lsa true
        };
      }
      return s;
    });

    setStudents(updatedStudents);
    setMessage("✅ To‘lov muvaffaqiyatli qo‘shildi!");
    setTimeout(() => setMessage(""), 3000);

    setAmount("");
    setSelectedId("");
  };

  return (
    <div className="payments">
      <h3>💰 To‘lov qo‘shish</h3>
      <form onSubmit={handlePayment} className="payment-form">
        <select value={selectedId} onChange={(e) => setSelectedId(e.target.value)}>
          <option value="">O‘quvchini tanlang</option>
          {students.map((s) => (
            <option key={s.id} value={s.id}>
              {s.name} - {s.course} - {s.fee} so‘m
            </option>
          ))}
        </select>
        <input
          type="number"
          placeholder="To‘lov summasi"
          value={amount}
          onChange={(e) => setAmount(e.target.value)}
        />
        <button type="submit">💳 To‘lov qo‘shish</button>
      </form>

      {message && <p className="message">{message}</p>}

      <div className="payments-list">
        <h4>📝 To‘lov holati</h4>
        {students.length > 0 ? (
          students.map((s) => (
            <div key={s.id} className={`payment-card ${s.paid ? "paid" : "debt"}`}>
              <div>
                {s.name} - {s.course} - {s.fee} so‘m
              </div>
              <div>
                To‘langan: {s.paidAmount || 0} so‘m -{" "}
                {s.paid ? "✅ To‘lov qilgan" : "❌ To‘lov qilmagan"}
              </div>
            </div>
          ))
        ) : (
          <p>Hozircha o‘quvchi yo‘q</p>
        )}
      </div>

      <style>{`
        .payment-form {
          display:flex;
          gap:10px;
          flex-wrap:wrap;
          margin-bottom:20px;
        }
        .payment-form select, .payment-form input {
          padding:8px 12px;
          border-radius:6px;
          border:1px solid #94a3b8;
          background:#1e293b;
          color:white;
        }
        .payment-form select:focus, .payment-form input:focus {
          outline:none;
          border-color:#38bdf8;
        }
        .payment-form button {
          padding:8px 14px;
          border:none;
          border-radius:6px;
          background:linear-gradient(90deg,#38bdf8,#6366f1);
          color:white;
          cursor:pointer;
          transition:0.3s;
        }
        .payment-form button:hover {
          transform:scale(1.05);
        }
        .message {
          margin:10px 0;
          color:#22c55e;
        }
        .payments-list .payment-card {
          display:flex;
          justify-content:space-between;
          padding:12px 15px;
          margin-bottom:10px;
          border-radius:8px;
          transition:0.3s;
          background: rgba(255,255,255,0.05);
        }
        .payments-list .payment-card:hover {
          background: rgba(56,189,248,0.1);
          transform:translateY(-2px);
        }
        .payments-list .payment-card.paid {
          border-left: 4px solid #22c55e;
        }
        .payments-list .payment-card.debt {
          border-left: 4px solid #ef4444;
        }
      `}</style>
    </div>
  );
}

export default Payments;
import { useState } from "react";

function PeriodForm({ onAddPeriod }) {
  const [date, setDate] = useState("");
  const [nextPeriod, setNextPeriod] = useState(null);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!date) return;

    // Save period date
    onAddPeriod(date);

    // Calculate next expected date (28-day cycle)
    const startDate = new Date(date);
    startDate.setDate(startDate.getDate() + 28);
    setNextPeriod(startDate.toISOString().split("T")[0]);

    setDate("");
  };

  return (
    <div>
      <form onSubmit={handleSubmit}>
        <label>Period start date:</label>
        <input
          type="date"
          value={date}
          onChange={(e) => setDate(e.target.value)}
        />
        <button type="submit">Add</button>
      </form>

      {nextPeriod && (
        <p>
          ✅ Next expected period: <strong>{nextPeriod}</strong>
        </p>
      )}
    </div>
  );
}

export default PeriodForm;

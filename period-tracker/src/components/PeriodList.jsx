import "./PeriodList.css";

function PeriodList({ periods }) {
  if (periods.length === 0) {
    return (
      <div className="period-list">
        <p>No periods logged yet.</p>
      </div>
    );
  }

  // helper to calculate next expected period
  const getNextPeriod = (date) => {
    const d = new Date(date);
    d.setDate(d.getDate() + 28);
    return d.toISOString().split("T")[0];
  };

  return (
    <div className="period-list">
      <h3>Logged Periods</h3>
      <ul>
        {periods.map((p, index) => (
          <li key={p.id}>
            <div>
              <span className="period-date">Start: {p.date}</span>
              <br />
              <span className="next-period">
                Next: {getNextPeriod(p.date)}
              </span>
            </div>
            <span className="period-index">Cycle {index + 1}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default PeriodList;

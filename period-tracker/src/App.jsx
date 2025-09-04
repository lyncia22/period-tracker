import { useState } from "react";
import PeriodForm from "./components/PeriodForm";
import PeriodList from "./components/PeriodList";
import "./App.css";  // ✅ import styles

function App() {
  const [periods, setPeriods] = useState([]);

  const addPeriod = (date) => {
    setPeriods([...periods, { id: Date.now(), date }]);
  };

  return (
    <div className="app">
      <h1>Period Tracker</h1>
      <PeriodForm onAddPeriod={addPeriod} />
      <PeriodList periods={periods} />
    </div>
  );
}

export default App;

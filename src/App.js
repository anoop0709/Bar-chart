import React, { useState } from 'react';
import './App.css';
import { chartData } from './data';
import BarChart from './BarChart';

function App() {
  const [showChart, setShowChart] = useState(false);
  return (
    <div className="container">
      <button onClick={() => setShowChart((prev) => !prev)}>
        Toggle chart
      </button>
      {showChart && <BarChart data={chartData} />}
    </div>
  );
}

export default App;

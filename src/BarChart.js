import { useMemo } from 'react';
import { motion } from 'framer-motion';

const Bar = ({ height, color, name, ticketCount }) => {
  return (
    <motion.div
      className="bar"
      initial={{ height: 0 }}
      animate={{ height: `${height}%` }}
      transition={{ duration: 0.5 }}
      style={{ backgroundColor: `${color}` }}
    >
      <div className="toolTip">
        {name} - {ticketCount}
      </div>
    </motion.div>
  );
};

export default function BarChart({ data }) {
  const maxChartHeight = useMemo(
    () =>
      data.map((item) => item.ticketCount).reduce((a, b) => Math.max(a, b), 0),
    [data]
  );
  return (
    <motion.div className="chart-container" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.5 }}>
      <div className="bar-chart">
        {data.map((item) => (
          <Bar
            key={item.id}
            height={(item.ticketCount / maxChartHeight) * 100}
            {...item}
          />
        ))}
      </div>
      <div className="y-axis-label">Number of Tickets</div>
      <div className="x-axis-label">Departments</div>
    </motion.div>
  );
}

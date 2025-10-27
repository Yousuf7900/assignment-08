import React from "react";
import {
  ComposedChart,
  Line,
  Area,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from "recharts";

const data = [
  { name: "Page A", uv: 590, pv: 800, amt: 1400, cnt: 490 },
  { name: "Page B", uv: 868, pv: 967, amt: 1506, cnt: 590 },
  { name: "Page C", uv: 1397, pv: 1098, amt: 989, cnt: 350 },
  { name: "Page D", uv: 1480, pv: 1200, amt: 1228, cnt: 480 },
  { name: "Page E", uv: 1520, pv: 1108, amt: 1100, cnt: 460 },
  { name: "Page F", uv: 1400, pv: 680, amt: 1700, cnt: 380 },
];

const BarChart = () => {
  return (
    <div className="flex flex-col items-center justify-center bg-gray-50 py-16 px-4">
      <h2 className="text-3xl font-bold text-gray-800 mb-4">
        Statistics Overview
      </h2>

      <div className="w-full max-w-[1200px] h-[500px] bg-white shadow-lg rounded-2xl p-6">
        <ResponsiveContainer width="100%" height="100%">
          <ComposedChart
            data={data}
            margin={{ top: 20, right: 20, bottom: 20, left: 0 }}
          >
            <CartesianGrid stroke="#f3f3f3" />
            <XAxis dataKey="name" tick={{ fill: "#555" }} />
            <YAxis tick={{ fill: "#555" }} />
            <Tooltip
              contentStyle={{
                backgroundColor: "#fff",
                borderRadius: "8px",
                border: "1px solid #eee",
              }}
            />
            <Legend />
            <Area
              type="monotone"
              dataKey="amt"
              fill="#A78BFA"
              stroke="#7C3AED"
            />
            <Bar dataKey="pv" barSize={30} fill="#6D28D9" radius={[4, 4, 0, 0]} />
            <Line type="monotone" dataKey="uv" stroke="#10B981" />
          </ComposedChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
};

export default BarChart;

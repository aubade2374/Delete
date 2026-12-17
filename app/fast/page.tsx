import React from 'react';
import { motion } from 'framer-motion';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend } from 'recharts';

// Dummy data for charts
const chartData1 = [
  { name: 'Jan', uv: 4000, pv: 2400, amt: 2400 },
  { name: 'Feb', uv: 3000, pv: 1398, amt: 2210 },
  { name: 'Mar', uv: 2000, pv: 9800, amt: 2290 },
  { name: 'Apr', uv: 2780, pv: 3908, amt: 2000 },
  { name: 'May', uv: 1890, pv: 4800, amt: 2181 },
  { name: 'Jun', uv: 2390, pv: 3800, amt: 2500 },
  { name: 'Jul', uv: 3490, pv: 4300, amt: 2100 },
];

const chartData2 = [
  { name: 'Page A', uv: 4000, pv: 2400, amt: 2400 },
  { name: 'Page B', uv: 3000, pv: 1398, amt: 2210 },
  { name: 'Page C', uv: 2000, pv: 9800, amt: 2290 },
  { name: 'Page D', uv: 2780, pv: 3908, amt: 2000 },
  { name: 'Page E', uv: 1890, pv: 4800, amt: 2181 },
  { name: 'Page F', uv: 2390, pv: 3800, amt: 2500 },
];

const FastPage: React.FC = () => {
  return (
    <motion.div 
      initial={{ opacity: 0, y: 50 }} 
      animate={{ opacity: 1, y: 0 }} 
      transition={{ duration: 0.8 }}
      className="container mx-auto p-8 bg-gray-900 text-white min-h-screen"
    >
      <h1 className="text-5xl font-bold text-center mb-12 text-teal-400 drop-shadow-lg animate-pulse">The Fastest UI Ever Created</h1>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        
        <motion.div 
          whileHover={{ scale: 1.05, rotate: 3 }} 
          transition={{ type: 'spring', stiffness: 400, damping: 10 }}
          className="bg-gray-800 p-6 rounded-lg shadow-xl border border-teal-500"
        >
          <h2 className="text-2xl font-semibold mb-4 text-teal-300">Performance Metrics</h2>
          <LineChart width={300} height={200} data={chartData1} margin={{ top: 5, right: 30, left: 20, bottom: 5 }}>
            <CartesianGrid strokeDasharray="3 3" stroke="#444" />
            <XAxis dataKey="name" stroke="#aaa" />
            <YAxis stroke="#aaa" />
            <Tooltip contentStyle={{ backgroundColor: '#2d3748', border: '1px solid #4a5568' }} />
            <Legend wrapperStyle={{ color: '#aaa' }} />
            <Line type="monotone" dataKey="pv" stroke="#8884d8" strokeWidth={2} dot={{ fill: '#8884d8', strokeWidth: 2 }} activeDot={{ fill: '#8884d8', stroke: '#8884d8', r: 6 }} />
            <Line type="monotone" dataKey="uv" stroke="#82ca9d" strokeWidth={2} dot={{ fill: '#82ca9d', strokeWidth: 2 }} activeDot={{ fill: '#82ca9d', stroke: '#82ca9d', r: 6 }} />
          </LineChart>
        </motion.div>

        <motion.div 
          whileHover={{ scale: 1.05, rotate: -3 }} 
          transition={{ type: 'spring', stiffness: 400, damping: 10 }}
          className="bg-gray-800 p-6 rounded-lg shadow-xl border border-blue-500"
        >
          <h2 className="text-2xl font-semibold mb-4 text-blue-300">User Engagement</h2>
          <LineChart width={300} height={200} data={chartData2} margin={{ top: 5, right: 30, left: 20, bottom: 5 }}>
            <CartesianGrid strokeDasharray="3 3" stroke="#444" />
            <XAxis dataKey="name" stroke="#aaa" />
            <YAxis stroke="#aaa" />
            <Tooltip contentStyle={{ backgroundColor: '#2d3748', border: '1px solid #4a5568' }} />
            <Legend wrapperStyle={{ color: '#aaa' }} />
            <Line type="monotone" dataKey="pv" stroke="#8884d8" strokeWidth={2} dot={{ fill: '#8884d8', strokeWidth: 2 }} activeDot={{ fill: '#8884d8', stroke: '#8884d8', r: 6 }} />
            <Line type="monotone" dataKey="uv" stroke="#82ca9d" strokeWidth={2} dot={{ fill: '#82ca9d', strokeWidth: 2 }} activeDot={{ fill: '#82ca9d', stroke: '#82ca9d', r: 6 }} />
          </LineChart>
        </motion.div>

        {/* Add more charts here, up to 20, with diverse data and configurations */} 
        {/* Example of another chart type - BarChart */} 
        <motion.div 
          whileHover={{ scale: 1.05 }}
          transition={{ type: 'spring', stiffness: 400, damping: 10 }}
          className="bg-gray-800 p-6 rounded-lg shadow-xl border border-green-500"
        >
          <h2 className="text-2xl font-semibold mb-4 text-green-300">Revenue Streams</h2>
          {/* BarChart implementation would go here with its own data */} 
          <p className='text-center text-gray-400'>Bar Chart Placeholder</p>
        </motion.div>
        
        <motion.div 
          whileHover={{ scale: 1.05 }}
          transition={{ type: 'spring', stiffness: 400, damping: 10 }}
          className="bg-gray-800 p-6 rounded-lg shadow-xl border border-red-500"
        >
          <h2 className="text-2xl font-semibold mb-4 text-red-300">Expense Breakdown</h2>
          <p className='text-center text-gray-400'>AreaChart Placeholder</p>
        </motion.div>

        <motion.div 
          whileHover={{ scale: 1.05 }}
          transition={{ type: 'spring', stiffness: 400, damping: 10 }}
          className="bg-gray-800 p-6 rounded-lg shadow-xl border border-purple-500"
        >
          <h2 className="text-2xl font-semibold mb-4 text-purple-300">Profit Margin</h2>
          <p className='text-center text-gray-400'>PieChart Placeholder</p>
        </motion.div>

        <motion.div 
          whileHover={{ scale: 1.05 }}
          transition={{ type: 'spring', stiffness: 400, damping: 10 }}
          className="bg-gray-800 p-6 rounded-lg shadow-xl border border-yellow-500"
        >
          <h2 className="text-2xl font-semibold mb-4 text-yellow-300">Market Share</h2>
          <p className='text-center text-gray-400'>RadarChart Placeholder</p>
        </motion.div>

      </div>

      {/* Add more rows/sections for additional charts */} 
      <div className="mt-12 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {[...Array(15)].map((_, i) => (
          <motion.div 
            key={i}
            whileHover={{ scale: 1.03 }}
            transition={{ type: 'spring', stiffness: 300, damping: 15 }}
            className="bg-gray-800 p-6 rounded-lg shadow-xl border border-gray-700 flex items-center justify-center"
          >
            <h3 className="text-xl font-medium text-gray-300">Chart #{i + 1}</h3>
            <p className='text-center text-gray-400 ml-4'>Placeholder</p>
          </motion.div>
        ))}
      </div>

    </motion.div>
  );
};

export default FastPage;

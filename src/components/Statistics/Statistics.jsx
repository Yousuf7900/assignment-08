import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';

const data = [
  { category: 'Smartphone', products: 3 },
  { category: 'Laptop', products: 3 },
  { category: 'Accessories', products: 1 },
  { category: 'Wearable', products: 3 },
  { category: 'MacBook', products: 3 },
  { category: 'iPhone', products: 1 },
];

const Statistics = () => {
  return (
    <>
      <div className="bg-[#9538E2]">
        <div className="text-center pt-10 pb-20">
          <h2 className="font-bold text-3xl text-white mb-4">Statistics Details</h2>
          <p className="text-white mb-8 max-w-2xl mx-auto">
            Explore the latest gadgets that will take your experience to the next
            level. From smart devices to the coolest accessories, we have it all!
          </p>
        </div>
      </div>

      <div className="max-w-5xl mx-auto p-4">
        <ResponsiveContainer width="100%" height={400}>
          <BarChart data={data} margin={{ top: 20, right: 30, left: 0, bottom: 5 }}>
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis dataKey="category" />
            <YAxis />
            <Tooltip />
            <Bar dataKey="products" fill="#9538E2" />
          </BarChart>
        </ResponsiveContainer>
      </div>
    </>
  );
};

export default Statistics;

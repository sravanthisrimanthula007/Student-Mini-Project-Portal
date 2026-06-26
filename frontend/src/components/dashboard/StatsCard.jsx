function StatsCard({ title, count, color }) {
  return (
    <div className="bg-gray-900 border border-gray-800 rounded-xl p-6 shadow-lg hover:shadow-cyan-500/10 hover:border-cyan-500 transition-all duration-300">
      <h3 className="text-gray-400 text-sm uppercase tracking-wide">
        {title}
      </h3>

      <h1 className={`text-5xl font-bold mt-4 ${color}`}>
        {count}
      </h1>
    </div>
  );
}

export default StatsCard;
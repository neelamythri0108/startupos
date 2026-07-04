const stats = [
  {
    title: "Company Balance",
    value: "$125,400",
    color: "from-cyan-500 to-blue-500",
  },
  {
    title: "Revenue",
    value: "$18,250",
    color: "from-green-500 to-emerald-500",
  },
  {
    title: "Startup Health",
    value: "92%",
    color: "from-purple-500 to-pink-500",
  },
  {
    title: "Employees",
    value: "18",
    color: "from-orange-500 to-red-500",
  },
];

export default function StatsCards() {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-6">
      {stats.map((card) => (
        <div
          key={card.title}
          className={`bg-gradient-to-r ${card.color} rounded-2xl p-6 shadow-xl`}
        >
          <p className="text-white/80">{card.title}</p>
          <h2 className="text-3xl font-bold text-white mt-2">
            {card.value}
          </h2>
        </div>
      ))}
    </div>
  );
}
const stats = [
    { id: 1, value:"245", label: "Total Producs" },
    { id: 2, value: "N1,250,000", label: "Monthly Revenue"},
    { id: 3, value: "8", label: "Low Stock Alerts"},
];

const StatCards =( ) => {
    return (
        <section className="grid gap-4 p-4 md:grid-cols-3">
            {stats.map((stat) => (
            <div key={stat.id} className="rounded-xl border border-stone-200 bg-white p-4">
            <p className="text-2xl font-bold">{stat.value}</p>
            <p className="text-sm text-stone-500">{stat.label}</p>
            </div>
            ))}
        </section>
    );
};

export default StatCards;
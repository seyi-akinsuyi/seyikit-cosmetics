const menuItems= [
    {id:1, label:"Dashboard", active: true},
    {id:2, label:"Products"},
    {id:3, label:"Orders"},
    {id:4, label:"Customers"},
    {id:5, label:"Analytics"},
    {id:6, label:"Setting"},
];

const Sidebar = ( ) => {
    return (
        <aside className="bg-orange-100 p-4">
        <h2 className="text-xl font-bold">GlowKit</h2>
        <nav className="mt-4 flex gap-4 overflow-x-auto">
        {menuItems.map((item) => (
            <p key={item.id} className={`whitespace-nowrap rounded-lg px-3
                py-2 hover:bg-orange-200 ${item.active ? "bg-orange-200" : ""}`}>{item.label}</p>
        ))}
        </nav>
        </aside>
    );
};

export default Sidebar;
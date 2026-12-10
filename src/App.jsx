import { useState } from "react";
import Sidebar from "./components/Sidebar";
import StatCards from "./components/StatCards";
import ProductList from "./components/ProductList";
import AddProductForm from "./components/AddProductForm";



const App =( ) =>{
  const [refreshKey, setRefreshKey] =useState(0);

  return (
    <div className="min-h-screen bg-orange-50 md:flex">
      <Sidebar />
      <main className="flex-1">
      <h1 className="px-4 pt-4 text-2xl font-bold">SeyiKit Cosmetics Admin Dashboard</h1>
      <StatCards />
      <div className="lg:grid lg:grid-cols-[1fr_20rem] lg:items-start">
      <ProductList refreshKey={refreshKey} />
      <AddProductForm onProductAdded={() => setRefreshKey(refreshKey + 1)} />
      </div>
      </main>
    </div>
  );
};

export default App;
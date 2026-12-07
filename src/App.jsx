import { useState } from "react";
import Sidebar from "./components/Sidebar";
import StatCards from "./components/StatCards";
import ProductList from "./components/ProductList";
import AddProductForm from "./components/AddProductForm";



const App =( ) =>{
  const [refreshKey, setRefreshKey] =useState(0);

  return (
    <div className="min-h-screen bg-orange-50">
      <Sidebar />
      <h1 className="px-4 pt-4 text-2xl font-bold">GlowKit Admin Dashboard</h1>
      <StatCards />
      <ProductList refreshKey={refreshKey} />
      <AddProductForm onProductAdded={() => setRefreshKey(refreshKey + 1)} />
    </div>
  );
};

export default App;
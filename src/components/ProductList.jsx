import { useState, useEffect } from "react";
import BASE_URL, { authHeaders } from "../api";


const ProductList = ({ refreshKey } ) => {
    const [items, setItems ] =useState([]);

    const [editingId, setEditingId] =useState(null);
    const [priceInput, setPriceInput] =useState("");
    const [error, setError] =useState(null);

    useEffect(() => {
        const getProducts = async ( ) => {
            const response = await fetch(`${BASE_URL}/products`, { headers: authHeaders,
            });
            const data =await response.json();
            setItems(data);
        };

        getProducts();
         }, [refreshKey]);
        

           const handleDelete = async (id) => {
            const response = await fetch(`${BASE_URL}/products/${id}`, {
                method:"DELETE",
                headers: authHeaders,
            });

            if (response.ok) {
                setItems(items.filter((item) => item.id !== id));
                setError(null);
            } else {
                setError("Could not delete the product.Please try again");
            }
            };
         
          const handleUpdate = async (id, newPrice) => {
            const response =await fetch(`${BASE_URL}/products/${id}`, {
                method: "PUT",
                headers: {
                    "Content-Type": "application/json",
                    ...authHeaders,
                },
                body: JSON.stringify({ price: Number(newPrice) }),
            });

            if (response.ok) {
                setItems(
                    items.map((item) =>
                        item.id === id ? { ...item, price: Number(newPrice) } : item
                    )
                );
                setError(null);
            } else {
                setError("Could not update the price. Please try again.");
            }
          };

         return (
        <section className="flex flex-col gap-4 p-4">
          {error && (
            <p className="rounded-lg bg-red-100 p-3 text-sm text-red-800">{error}</p>
          )} 
         {items.map((product) => (
            <div key={product.id}
             className="rounded-xl border border-stone-200 bg-white p-4 md:grid md:grid-cols-5
             md:items-center md:gap-4">
            <img
            src={product.image}
            alt={product.name}
            className="mb-2 h-16 w-16 rounded-lg object-cover md:mb-0"
            />
            <p className="font-bold">{product.name}</p>
            <p className="text-sm text-stone-500">
            {Number(product.price).toLocaleString("en-NG", {
                style:"currency",
                currency: "NGN"
            })}
            </p>
            <p className="text-sm text-stone-500">{product.stock} units</p>
           {editingId === product.id ? (
            <div className="mt-3 flex gap-2 md:mt-0">
                <input
                type="number"
                value={priceInput}
                onChange={(e) => setPriceInput(e.target.value)}
                placeholder="New price"
                className="w-full rounded-lg border border-stone-300 p-2 text-sm"
                />
                <button
                type="button"
                onClick={() => {
                    handleUpdate(product.id, priceInput);
                    setEditingId(null);
                    setPriceInput("");
                } }
                className="rounded-lg bg-green-100 px-3 py-1 text-sm font-bold text-green-800"
                >
                    Save
                </button>
                </div>
           ) : (
            <div className="mt-3 flex gap-2 md:mt-0">
                <button
                type="button"
                onClick={()=> setEditingId(product.id)}
                className="rounded-lg bg-orange-100 px-3 py-1 text-sm font-bold text-orange-800
                md:bg-transparent md:bg-transparent md:font-normal md:text-stone-500
                md:hover:bg-orange-100"
                >
                    Edit
                </button>
                <button
                type="button"
                onClick={() => handleDelete(product.id)}
                className="rounded-lg bg-red-100 px-3 py-1 text-sm font-bold text-red-700
                md:bg-transparent md:font-normal md:text-stone-500 md:hover:bg-red-100
                md:hover:text-red-700"
                >
                    Delete
                </button>
                </div>
           )}

            </div>
         ))}
        </section>
    );
};

export default ProductList;
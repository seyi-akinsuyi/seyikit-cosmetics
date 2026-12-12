import BASE_URL, { authHeaders } from "../api";
import { useState } from "react";

const fields = [
 { id: "name", label: "Product Name", type:"text", placeholder: "Charcoal Mask" },
 { id: "price", label: "Price", type: "number", placeholder: "18000" },
 { id: "stock", label: "Stock Level", type: "number", placeholder: "50" },
];


const AddProductForm = ({ onProductAdded } ) => {

    const [formData, setFormData ] = useState({name:"", price:"", stock: "", category:"Skincare"});

    const [message, setMessage] =useState(null);

    const handleSubmit = async ( ) => {
    const payload = {
    ...formData,
    price: Number(formData.price),
    stock: Number(formData.stock),
    image:"https://placehold.co/100x100/fed7aa/444444?text=New",
    };

    console.log("Sending:", payload);

    const response =await fetch(`${BASE_URL}/products` , {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        ...authHeaders,
      },
      body: JSON.stringify(payload), 
    });
      
    if (response.ok) {
        setMessage({ type: "success", text: "Item sucessfully added." });

        setFormData({
            name: "",
            price: "",
            stock: "",
            category: "Skincare",
        });
        onProductAdded();

    } else {
        setMessage({
            type:"error",
            text:"Something went wrong. Please try again.",
        });
    }
    };
    return (
        <form className="m-4 rounded-xl border border-stone-200 bg-white p-4">
            <h2 className="text-lg font-bold">Add New Product</h2>
            {message && (
            <p
            className={`mt-4 rounded-lg p-3 text-sm ${
                message.type === "success"
                ? "bg-green-100 text-green-800"
                : "bg-red-100 text-red-800"
            }`}
            >
                {message.text}
            </p>
            )}

           {fields.map((field) => (
           <div key={field.id}>
            <label htmlFor={field.id} className="mt-4 block text-sm">{field.label}</label>
            <input id={field.id} type={field.type} placeholder={field.placeholder}
            value={formData[field.id]} 
            onChange={(e) => setFormData({...formData, [field.id]: e.target.value})}
            className="mt-1 w-full rounded-lg border border-stone-300 p-2" />
           </div>
           ))} 

            
            <label
            htmlFor="category"
             className="mt-4 block text-sm">Category</label>
            <select
            id="category"
             value={formData.category}
             onChange={(e) => setFormData({ ...formData, category: e.target.value })}
             className="mt-1 w-full rounded-lg border border-stone-300 p-2">
              <option>Skincare</option>
              <option>Makeup</option>
              <option>Haircare</option>
            </select>

            
             <button 
             type="button" 
             onClick={handleSubmit}
             className="mt-6 w-full rounded-lg bg-red-400
             p-3 font-bold text-white hover:bg-red-500">
                Save Product
             </button>
        </form>
    );
};

export default AddProductForm;
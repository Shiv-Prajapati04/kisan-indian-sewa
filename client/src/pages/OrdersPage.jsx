import React, { useEffect, useState } from "react";
import { ToastContainer, toast } from "react-toastify";
const OrderPage = () => {
  const apiUrl = ' http://localhost:3000/seepage';
  const token = localStorage.getItem("user");
  const tokenparse = JSON.parse(token)._id
  // console.log(token);
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchOrders = async () => {
      try {
        const response = await fetch(apiUrl, {
          method: "GET",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${tokenparse}`,
          },
        });

        const result = await response.json();

        if(result.success){
          toast.success(result.message);
          setOrders(result.data); 
        }else{
            toast.error(result.message);
        }
        
      } catch (err) {
        console.error(err);
        setError(err.message || "Failed to fetch orders");
      } finally {
        setLoading(false);
      }
    };

    fetchOrders();
  }, [apiUrl, token]);

  if (loading) return <p className="text-center p-4">Loading orders...</p>;
  if (error) return <p className="text-red-600 text-center">{error}</p>;

  return (
    <div className="p-6 max-w-6xl mx-auto">
      <h1 className="text-2xl font-bold mb-4 text-center">Your Orders</h1>

      {orders.length === 0 ? (
        <p className="text-gray-500 text-center">No orders found.</p>
      ) : (
        <div className="overflow-x-auto">
          <table className="min-w-full bg-white border border-gray-200 shadow-md rounded-xl">
            <thead className="bg-green-100">
              <tr>
                <th className="py-2 px-4 border-b">#</th>
                <th className="py-2 px-4 border-b">Buyer ID</th>
                <th className="py-2 px-4 border-b">GEM ID</th>
                <th className="py-2 px-4 border-b">Name</th>
                <th className="py-2 px-4 border-b">Category</th>
                <th className="py-2 px-4 border-b">Organic</th>
                <th className="py-2 px-4 border-b">Price (₹)</th>
                <th className="py-2 px-4 border-b">Quantity</th>
              </tr>
            </thead>
            <tbody>
              {orders.map((order, index) => (
                <tr
                  key={order.GEMID || index}
                  className="hover:bg-gray-100 transition"
                >
                  <td className="py-2 px-4 border-b text-center">{index + 1}</td>
                  <td className="py-2 px-4 border-b text-center">{order.buyerId}</td>
                  <td className="py-2 px-4 border-b text-center">{order.GEMID}</td>
                  <td className="py-2 px-4 border-b text-center">{order.name}</td>
                  <td className="py-2 px-4 border-b text-center">
                    {order.category?.name || order.category}
                  </td>
                  <td className="py-2 px-4 border-b text-center">
                    {order.isOrganic ? "Yes" : "No"}
                  </td>
                  <td className="py-2 px-4 border-b text-center">{order.price}</td>
                  <td className="py-2 px-4 border-b text-center">{order.quantity}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
};

export default OrderPage;

import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import "./OrderPage.css"; // ✅ Import CSS

export default function OrderPage() {
  const { tableId } = useParams();
  const [orders, setOrders] = useState([]);

  useEffect(() => {
    fetch(`http://54.162.232.122:8000/api/orders?table_id=${tableId}`)
      .then((res) => res.json())
      .then((data) => setOrders(data));
  }, [tableId]);

  return (
    <div className="order-page-container">
      <h2>Orders for Table {tableId}</h2>

      {orders.length === 0 && <p className="no-orders">No orders yet.</p>}

      <div className="orders-grid">
        {orders.map((order) => (
          <div key={order.id} className="order-card">
            <p className="order-header">
              Order #{order.id} -{" "}
              <span
                className={`status ${
                  order.status === "pending" ? "pending" : "completed"
                }`}
              >
                {order.status}
              </span>
            </p>

            <ul className="items-list">
              {order.items.map((item) => (
                <li key={item.id}>
                  <span>{item.product?.name} × {item.quantity}</span>
                  <span>₹{item.product?.price * item.quantity}</span>
                </li>
              ))}
            </ul>

            <p className="total">
              Total: ₹
              {order.items.reduce(
                (sum, item) => sum + item.product?.price * item.quantity,
                0
              )}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
}

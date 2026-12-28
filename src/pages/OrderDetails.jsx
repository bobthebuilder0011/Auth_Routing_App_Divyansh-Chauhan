import { useParams } from "react-router-dom";

function OrderDetails() {
  const { orderId } = useParams();
  return (
    <section className="card">
      <h2>Order Details</h2>
      <p>Dynamic route parameter — <strong>Order ID: {orderId}</strong></p>
      <p className="muted">Status: Confirmed &bull; Payment: Paid</p>
    </section>
  );
}

export default OrderDetails;

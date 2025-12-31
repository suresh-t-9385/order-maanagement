import React, { useEffect, useState } from "react";
import OrderService from "../services/OrderService";
import { useNavigate, useParams } from "react-router-dom";

function UpdateOrder() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [order, setOrder] = useState({
    productName: "",
    quantity: "",
    price: "",
    status: "",
  });

  useEffect(() => {
    OrderService.getOrderById(id).then((res) => {
      setOrder(res.data);
    });
  }, [id]);

  const handleChange = (e) => {
    setOrder({ ...order, [e.target.name]: e.target.value });
  };

  const updateOrder = (e) => {
    e.preventDefault();
    OrderService.updateOrder(id, order).then(() => {
      navigate("/");
    });
  };

  return (
    <div className="container mt-4">
      <h2>Update Order</h2>
      <form>
        <input
          name="productName"
          placeholder="Product Name"
          value={order.productName}
          className="form-control mb-2"
          onChange={handleChange}
        />
        <input
          name="quantity"
          placeholder="Qty"
          value={order.quantity}
          className="form-control mb-2"
          onChange={handleChange}
        />
        <input
          name="price"
          placeholder="Price"
          value={order.price}
          className="form-control mb-2"
          onChange={handleChange}
        />
        <input
          name="status"
          value={order.status}
          className="form-control mb-2"
          onChange={handleChange}
        />
        <button className="btn btn-primary" onClick={updateOrder}>
          Update
        </button>
      </form>
    </div>
  );
}

export default UpdateOrder;

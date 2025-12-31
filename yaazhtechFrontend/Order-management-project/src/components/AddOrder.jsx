import React, { useState } from "react";
import OrderService from "../services/OrderService";
import { useNavigate } from "react-router-dom";

function AddOrder() {
  // redirect the another page
  const navigate = useNavigate();

  const [customerName, setCustomerName] = useState("");
  const [customerPhoneNo, setCustomerPhoneNo] = useState("");
  const [status, setStatus] = useState("CONFORM");

  const [orderItems, setOrderItems] = useState([
    { productName: "", quantity: "", price: "" },
  ]);

  const handleItemChange = (index, e) => {
    const items = [...orderItems];
    items[index][e.target.name] = e.target.value;
    setOrderItems(items);
  };

  const addItem = () => {
    setOrderItems([
      ...orderItems,
      { productName: "", quantity: "", price: "" },
    ]);
  };

  const removeItem = (index) => {
    const items = [...orderItems];
    items.splice(index, 1);
    setOrderItems(items);
  };

  const saveOrder = (e) => {
    e.preventDefault();

    const orderData = {
      customerName,
      customerPhoneNo,
      status,
      orderItems,
    };

    OrderService.createOrder(orderData)
      .then(() => navigate("/"))
      .catch((err) => console.error(err));
  };

  return (
    <div className="container mt-4">
      <h2>Add Order</h2>

      <form onSubmit={saveOrder}>
        <input
          placeholder="Customer Name"
          className="form-control mb-2"
          value={customerName}
          onChange={(e) => setCustomerName(e.target.value)}
          required
        />

        <input
          placeholder="Customer Phone No"
          className="form-control mb-2"
          value={customerPhoneNo}
          onChange={(e) => setCustomerPhoneNo(e.target.value)}
          required
        />

        <select
          className="form-control mb-3"
          value={status}
          onChange={(e) => setStatus(e.target.value)}
        >
          <option value="CREATED">CONFORM</option>
          <option value="PROCESSING">PROCESSING</option>
          <option value="SHIPPED">SHIPPED</option>
          <option value="DELIVERED">DELIVERED</option>
        </select>

        <h5>Order Items</h5>

        {orderItems.map((item, index) => (
          <div key={index} className="row mb-2">
            <div className="col">
              <input
                name="productName"
                placeholder="Product Name"
                className="form-control"
                value={item.productName}
                onChange={(e) => handleItemChange(index, e)}
                required
              />
            </div>

            <div className="col">
              <input
                name="quantity"
                placeholder="Qty"
                type="number"
                className="form-control"
                value={item.quantity}
                onChange={(e) => handleItemChange(index, e)}
                required
              />
            </div>

            <div className="col">
              <input
                name="price"
                placeholder="Price"
                type="number"
                className="form-control"
                value={item.price}
                onChange={(e) => handleItemChange(index, e)}
                required
              />
            </div>

            <div className="col-1">
              <button
                type="button"
                className="btn btn-danger"
                onClick={() => removeItem(index)}
              >
                ×
              </button>
            </div>
          </div>
        ))}

        <button
          type="button"
          className="btn btn-secondary mb-3"
          onClick={addItem}
        >
          + Add Item
        </button>

        <br />

        <button type="submit" className="btn btn-primary">
          Save Order
        </button>
      </form>
    </div>
  );
}

export default AddOrder;

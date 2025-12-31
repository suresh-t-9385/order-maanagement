import React, { useEffect, useState } from "react";
import OrderService from "../services/OrderService";
import { Link } from "react-router-dom";

// useState → store order list, form data
// useEffect → fetch orders from Spring Boot API
function OrderList() {
  const [orders, setOrders] = useState([]);

  useEffect(() => {
    getAllOrders();
  }, []);

  const getAllOrders = () => {
    OrderService.getOrders()
      .then((res) => {
        setOrders(res.data);
      })
      .catch((err) => {
        console.error("Error fetching orders", err);
      });
  };

  const deleteOrder = (id) => {
    OrderService.deleteOrder(id).then(() => {
      getAllOrders();
    });
  };

  return (
    <div className="container mt-4">
      <h1>Order Management System</h1>
      <h2>Order List</h2>

      <Link to="/add" className="btn btn-success mb-3">
        Add Order
      </Link>

      <table className="table table-bordered table-striped">
        <thead className="table-dark">
          <tr>
            <th>ID</th>
            <th>Customer Name</th>
            <th>Customer Phone No</th>
            <th>Product(s)</th>
            <th>Qty</th>
            <th>Price</th>
            <th>Status</th>
            <th>Actions</th>
          </tr>
        </thead>

        <tbody>
          {orders.length === 0 ? (
            <tr>
              <td colSpan="8" className="text-center">
                No Orders Found
              </td>
            </tr>
          ) : (
            orders.map((order) => (
              <tr key={order.id}>
                <td>{order.id}</td>
                <td>{order.customerName}</td>
                <td>{order.customerPhoneNo}</td>

                {/* Product Names */}
                <td>
                  {order.orderItems && order.orderItems.length > 0 ? (
                    order.orderItems.map((item, index) => (
                      <div key={index}>{item.productName}</div>
                    ))
                  ) : (
                    <span className="text-muted">No Items</span>
                  )}
                </td>

                {/* Quantities */}
                <td>
                  {order.orderItems && order.orderItems.length > 0 ? (
                    order.orderItems.map((item, index) => (
                      <div key={index}>{item.quantity}</div>
                    ))
                  ) : (
                    <span className="text-muted">-</span>
                  )}
                </td>

                {/* Prices */}
                <td>
                  {order.orderItems && order.orderItems.length > 0 ? (
                    order.orderItems.map((item, index) => (
                      <div key={index}>₹{item.price}</div>
                    ))
                  ) : (
                    <span className="text-muted">-</span>
                  )}
                </td>

                <td>{order.status}</td>

                <td>
                  <Link
                    to={`/edit/${order.id}`}
                    className="btn btn-info btn-sm"
                  >
                    Edit
                  </Link>
                  <button
                    onClick={() => deleteOrder(order.id)}
                    className="btn btn-danger btn-sm ms-2"
                  >
                    Delete
                  </button>
                </td>
              </tr>
            ))
          )}
        </tbody>
      </table>
    </div>
  );
}

export default OrderList;

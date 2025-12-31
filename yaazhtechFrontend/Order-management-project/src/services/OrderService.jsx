import axios from "axios";

const BASE_URL = "http://localhost:8080/api/orders";

const getOrders = () => axios.get(BASE_URL);
const getOrderById = (id) => axios.get(`${BASE_URL}/${id}`);
const createOrder = (orders) => axios.post(BASE_URL, orders);
const updateOrder = (id, orders) => axios.put(`${BASE_URL}/${itemId}`, orders);
const deleteOrder = (id) => axios.delete(`${BASE_URL}/${id}`);

export default {
  getOrders,
  getOrderById,
  createOrder,
  updateOrder,
  deleteOrder,
};

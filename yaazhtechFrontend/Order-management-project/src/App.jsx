import { BrowserRouter, Routes, Route } from "react-router-dom";
import OrderList from "./components/OrderList";
import AddOrder from "./components/AddOrder";
import UpdateOrder from "./components/UpdateOrder";
import "bootstrap/dist/css/bootstrap.min.css";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<OrderList />} />

        <Route path="/add" element={<AddOrder />} />
        <Route path="/edit/:id" element={<UpdateOrder />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;

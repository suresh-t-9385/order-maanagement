package com.yaazhtech.demo.HomeCotroller;

import com.yaazhtech.demo.Model.Order;
import com.yaazhtech.demo.Model.OrderItem;
import com.yaazhtech.demo.ServiceLayer.OrderService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import java.util.List;

@RestController
@RequestMapping("/api/orders")
@CrossOrigin(origins = "http://localhost:5173")

public class OrderController {

    @Autowired
    OrderService orderService;

    // crate
    @PostMapping
    public Order createOrder(@RequestBody Order order) {
        return orderService.createOrder(order);
    }
    // get order all
    @GetMapping
    public List<Order> getOrders() {
        return orderService.getAllOrders();
    }

    // get id
    @GetMapping("/{id}")
    public Order getOrder(@PathVariable Long id) {
        return orderService.getOrderById(id);
    }

    //update
    @PutMapping("/order-items/{itemId}")
    public ResponseEntity<Order> updateStatus(@PathVariable Long itemId, @RequestBody OrderItem orderItem) {

        Order updatedOrder = orderService. updateOrderItem(itemId, orderItem);

        return ResponseEntity.ok(updatedOrder);
    }

    // delete
    @DeleteMapping("/{id}")
    public String deleteOrder(@PathVariable Long id) {
        orderService.deleteOrder(id);
        return "Order deleted successfully";
    }
}

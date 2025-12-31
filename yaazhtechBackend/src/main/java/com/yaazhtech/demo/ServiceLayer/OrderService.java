package com.yaazhtech.demo.ServiceLayer;


import com.yaazhtech.demo.Model.Order;
import com.yaazhtech.demo.Model.OrderItem;
import com.yaazhtech.demo.Model.OrderStatus;
import com.yaazhtech.demo.Repository.OrderItemRepo;
import com.yaazhtech.demo.Repository.OrderRepository;
import jakarta.transaction.Transactional;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import java.time.LocalDateTime;
import java.util.List;

@Service
@Transactional
public class OrderService {
    @Autowired
    private  OrderRepository orderRepository;
    @Autowired
    private OrderItemRepo orderItemRepo;

    public Order createOrder(Order order) {

        order.setOrderDate(LocalDateTime.now());
        order.setStatus(OrderStatus.CONFORM);
        if (order.getOrderItems() != null) {
            for (OrderItem item : order.getOrderItems()) {
                item.setOrder(order);
            }
        }
        return orderRepository.save(order);
    }

    public List<Order> getAllOrders() {
        return orderRepository.findAll();
    }

    public Order getOrderById(Long id) {
        return orderRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Order not found"));
    }
    public Order updateOrderItem(Long itemId, OrderItem input) {

        OrderItem existingItem = orderItemRepo.findById(itemId)
                .orElseThrow(() ->
                        new RuntimeException("OrderItem not found with id: " + itemId));

        existingItem.setProductName(input.getProductName());
        existingItem.setQuantity(input.getQuantity());
        existingItem.setPrice(input.getPrice());

        orderItemRepo.save(existingItem);

        return existingItem.getOrder();
    }
//    public  Order updateOrderStatus(Long id, OrderItem orderItem) {
//        OrderItem existingItem = orderItemRepo.findById(orderItem.getItemId())
//                .orElseThrow(() -> new RuntimeException(
//                        "OrderItem not found with id: " + id));
//
//        existingItem.setProductName(orderItem.getProductName());
//        existingItem.setQuantity(orderItem.getQuantity());
//        existingItem.setPrice(orderItem.getPrice());
//        orderItemRepo.save(existingItem);
//        return existingItem.getOrder();
//    }
    public void deleteOrder(Long id) {
        orderRepository.deleteById(id);
    }
}

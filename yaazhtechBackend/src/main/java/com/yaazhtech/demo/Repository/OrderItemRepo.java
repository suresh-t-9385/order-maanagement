package com.yaazhtech.demo.Repository;

import com.yaazhtech.demo.Model.OrderItem;
import org.springframework.data.jpa.repository.JpaRepository;

public interface OrderItemRepo extends JpaRepository<OrderItem,Long> {
}

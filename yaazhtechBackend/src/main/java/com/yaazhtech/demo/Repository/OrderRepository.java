package com.yaazhtech.demo.Repository;

import com.yaazhtech.demo.Model.Order;
import org.springframework.data.jpa.repository.JpaRepository;

public interface OrderRepository extends JpaRepository<Order, Long> {

}

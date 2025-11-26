package com.bookstore.controller;

import com.bookstore.model.Order;
import com.bookstore.model.OrderItem;
import com.bookstore.service.OrderService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;
import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/api/orders")
@CrossOrigin(origins = "*")
public class OrderController {

    @Autowired
    private OrderService orderService;

    /**
     * 从购物车创建订单
     */
    @PostMapping
    public Order createOrder(@RequestBody Map<String, Object> request) {
        System.out.println("Received order request: " + request);
        Integer userId = (Integer) request.get("userId");
        String shippingAddress = (String) request.get("shippingAddress");
        return orderService.createOrderFromCart(userId, shippingAddress);
    }

    /**
     * 获取用户订单列表
     */
    @GetMapping("/user/{userId}")
    public List<Order> getUserOrders(@PathVariable Integer userId) {
        return orderService.getUserOrders(userId);
    }

    /**
     * 获取订单详情
     */
    @GetMapping("/{orderId}")
    public Order getOrderById(@PathVariable Integer orderId) {
        return orderService.getOrderById(orderId);
    }

    /**
     * 获取订单商品列表
     */
    @GetMapping("/{orderId}/items")
    public List<OrderItem> getOrderItems(@PathVariable Integer orderId) {
        return orderService.getOrderItems(orderId);
    }

    /**
     * 更新订单状态（管理员功能）
     */
    @PutMapping("/{orderId}/status")
    public Order updateOrderStatus(@PathVariable Integer orderId, @RequestBody Map<String, String> request) {
        String status = request.get("status");
        return orderService.updateOrderStatus(orderId, Order.OrderStatus.valueOf(status));
    }

    /**
     * 获取所有订单（管理员功能）
     */
    @GetMapping
    public List<Order> getAllOrders() {
        return orderService.getAllOrders();
    }
}

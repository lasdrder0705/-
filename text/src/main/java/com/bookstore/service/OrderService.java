package com.bookstore.service;

import com.bookstore.model.Book;
import com.bookstore.model.Cart;
import com.bookstore.model.Order;
import com.bookstore.model.OrderItem;
import com.bookstore.repository.BookRepository;
import com.bookstore.repository.CartRepository;
import com.bookstore.repository.OrderItemRepository;
import com.bookstore.repository.OrderRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import java.math.BigDecimal;
import java.time.LocalDateTime;
import java.time.format.DateTimeFormatter;
import java.util.List;
import java.util.Optional;

@Service
public class OrderService {

    @Autowired
    private OrderRepository orderRepository;

    @Autowired
    private OrderItemRepository orderItemRepository;

    @Autowired
    private CartRepository cartRepository;

    @Autowired
    private BookRepository bookRepository;

    @Autowired
    private CartService cartService;

    /**
     * 生成订单号
     */
    private String generateOrderNumber() {
        DateTimeFormatter formatter = DateTimeFormatter.ofPattern("yyyyMMddHHmmss");
        return "ORD" + LocalDateTime.now().format(formatter) + String.format("%04d", (int) (Math.random() * 10000));
    }

    /**
     * 从购物车创建订单
     */
    @Transactional
    public Order createOrderFromCart(Integer userId, String shippingAddress) {
        // 获取购物车商品
        List<Cart> cartItems = cartRepository.findByUserId(userId);
        if (cartItems.isEmpty()) {
            throw new RuntimeException("购物车为空");
        }

        // 计算总金额
        BigDecimal totalAmount = BigDecimal.ZERO;
        for (Cart item : cartItems) {
            Optional<Book> book = bookRepository.findById(item.getBookId());
            if (book.isPresent()) {
                BigDecimal itemTotal = book.get().getPrice().multiply(BigDecimal.valueOf(item.getQuantity()));
                totalAmount = totalAmount.add(itemTotal);
            }
        }

        // 创建订单
        Order order = new Order();
        order.setUserId(userId);
        order.setOrderNumber(generateOrderNumber());
        order.setTotalAmount(totalAmount);
        order.setShippingAddress(shippingAddress);
        order.setStatus(Order.OrderStatus.pending);
        Order savedOrder = orderRepository.save(order);

        // 创建订单详情
        for (Cart item : cartItems) {
            Optional<Book> book = bookRepository.findById(item.getBookId());
            if (book.isPresent()) {
                OrderItem orderItem = new OrderItem();
                orderItem.setOrderId(savedOrder.getOrderId());
                orderItem.setBookId(item.getBookId());
                orderItem.setQuantity(item.getQuantity());
                orderItem.setUnitPrice(book.get().getPrice());
                orderItemRepository.save(orderItem);

                // 更新库存
                Book b = book.get();
                b.setStock(b.getStock() - item.getQuantity());
                bookRepository.save(b);
            }
        }

        // 清空购物车
        cartService.clearCart(userId);

        return savedOrder;
    }

    /**
     * 获取用户订单列表
     */
    public List<Order> getUserOrders(Integer userId) {
        return orderRepository.findByUserIdOrderByCreatedAtDesc(userId);
    }

    /**
     * 获取订单详情
     */
    public Order getOrderById(Integer orderId) {
        return orderRepository.findById(orderId).orElse(null);
    }

    /**
     * 获取订单商品列表
     */
    public List<OrderItem> getOrderItems(Integer orderId) {
        List<OrderItem> items = orderItemRepository.findByOrderId(orderId);
        // 填充图书信息
        for (OrderItem item : items) {
            Optional<Book> book = bookRepository.findById(item.getBookId());
            book.ifPresent(b -> {
                item.setBookTitle(b.getTitle());
                item.setBookAuthor(b.getAuthor());
            });
        }
        return items;
    }

    /**
     * 更新订单状态（管理员功能）
     */
    public Order updateOrderStatus(Integer orderId, Order.OrderStatus status) {
        Optional<Order> orderOpt = orderRepository.findById(orderId);
        if (orderOpt.isPresent()) {
            Order order = orderOpt.get();
            order.setStatus(status);
            return orderRepository.save(order);
        }
        return null;
    }

    /**
     * 获取所有订单（管理员功能）
     */
    public List<Order> getAllOrders() {
        return orderRepository.findAll();
    }
}

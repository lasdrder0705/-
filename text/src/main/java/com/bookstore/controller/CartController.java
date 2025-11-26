package com.bookstore.controller;

import com.bookstore.model.Cart;
import com.bookstore.service.CartService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;
import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/api/cart")
@CrossOrigin(origins = "*")
public class CartController {

    @Autowired
    private CartService cartService;

    /**
     * 获取用户购物车
     */
    @GetMapping("/{userId}")
    public List<Cart> getUserCart(@PathVariable Integer userId) {
        return cartService.getUserCart(userId);
    }

    /**
     * 添加图书到购物车
     */
    @PostMapping
    public Cart addToCart(@RequestBody Map<String, Integer> request) {
        Integer userId = request.get("userId");
        Integer bookId = request.get("bookId");
        Integer quantity = request.getOrDefault("quantity", 1);
        return cartService.addToCart(userId, bookId, quantity);
    }

    /**
     * 更新购物车商品数量
     */
    @PutMapping("/{cartId}")
    public Cart updateCartQuantity(@PathVariable Integer cartId, @RequestBody Map<String, Integer> request) {
        Integer quantity = request.get("quantity");
        return cartService.updateCartQuantity(cartId, quantity);
    }

    /**
     * 删除购物车商品
     */
    @DeleteMapping("/{cartId}")
    public void removeFromCart(@PathVariable Integer cartId) {
        cartService.removeFromCart(cartId);
    }

    /**
     * 清空购物车
     */
    @DeleteMapping("/clear/{userId}")
    public void clearCart(@PathVariable Integer userId) {
        System.out.println("Received request to clear cart for user: " + userId);
        cartService.clearCart(userId);
        System.out.println("Cart cleared successfully for user: " + userId);
    }
}

package com.bookstore.service;

import com.bookstore.model.Book;
import com.bookstore.model.Cart;
import com.bookstore.repository.BookRepository;
import com.bookstore.repository.CartRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import java.util.List;
import java.util.Optional;

@Service
public class CartService {

    @Autowired
    private CartRepository cartRepository;

    @Autowired
    private BookRepository bookRepository;

    /**
     * 获取用户购物车
     */
    public List<Cart> getUserCart(Integer userId) {
        List<Cart> cartItems = cartRepository.findByUserId(userId);
        // 填充图书信息
        for (Cart item : cartItems) {
            Optional<Book> book = bookRepository.findById(item.getBookId());
            book.ifPresent(b -> {
                item.setBookTitle(b.getTitle());
                item.setBookAuthor(b.getAuthor());
                item.setBookPrice(b.getPrice());
                item.setCoverImage(b.getCoverImage());
            });
        }
        return cartItems;
    }

    /**
     * 添加图书到购物车
     */
    public Cart addToCart(Integer userId, Integer bookId, Integer quantity) {
        // 检查购物车中是否已有该图书
        Optional<Cart> existingCart = cartRepository.findByUserIdAndBookId(userId, bookId);

        if (existingCart.isPresent()) {
            // 如果已存在，增加数量
            Cart cart = existingCart.get();
            cart.setQuantity(cart.getQuantity() + quantity);
            return cartRepository.save(cart);
        } else {
            // 如果不存在，创建新记录
            Cart cart = new Cart();
            cart.setUserId(userId);
            cart.setBookId(bookId);
            cart.setQuantity(quantity);
            return cartRepository.save(cart);
        }
    }

    /**
     * 更新购物车商品数量
     */
    public Cart updateCartQuantity(Integer cartId, Integer quantity) {
        Optional<Cart> cartOpt = cartRepository.findById(cartId);
        if (cartOpt.isPresent()) {
            Cart cart = cartOpt.get();
            cart.setQuantity(quantity);
            return cartRepository.save(cart);
        }
        return null;
    }

    /**
     * 删除购物车商品
     */
    public void removeFromCart(Integer cartId) {
        cartRepository.deleteById(cartId);
    }

    /**
     * 清空购物车
     */
    @Transactional
    public void clearCart(Integer userId) {
        cartRepository.deleteByUserId(userId);
    }
}

package com.bookstore.model;

import jakarta.persistence.*;
import lombok.Data;
import java.time.LocalDateTime;

@Data
@Entity
@Table(name = "cart")
public class Cart {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    @Column(name = "cart_id")
    private Integer cartId;

    @Column(name = "user_id", nullable = false)
    private Integer userId;

    @Column(name = "book_id", nullable = false)
    private Integer bookId;

    @Column
    private Integer quantity;

    @Column(name = "added_at", updatable = false)
    private LocalDateTime addedAt;

    @PrePersist
    protected void onCreate() {
        if (quantity == null) {
            quantity = 1;
        }
        if (addedAt == null) {
            addedAt = LocalDateTime.now();
        }
    }

    @Transient
    private String bookTitle;

    @Transient
    private String bookAuthor;

    @Transient
    private java.math.BigDecimal bookPrice;

    @Transient
    private String coverImage;
}

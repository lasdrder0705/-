package com.bookstore.config;

import com.bookstore.model.Book;
import com.bookstore.repository.BookRepository;
import org.springframework.boot.CommandLineRunner;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;

import java.math.BigDecimal;
import java.util.List;

@Configuration
public class DataInitializer {

    @Bean
    public CommandLineRunner initData(BookRepository bookRepository,
            com.bookstore.repository.UserRepository userRepository) {
        return args -> {
            // Initialize Books
            if (bookRepository.count() == 0) {
                Book book1 = new Book();
                book1.setTitle("Java Programming Masterclass");
                book1.setAuthor("John Doe");
                book1.setPrice(new BigDecimal("59.99"));
                book1.setStock(100);
                book1.setCategoryId(1);
                book1.setDescription("Comprehensive guide to Java programming.");
                book1.setCoverImage("images/books/book1.png");
                book1.setPublisher("Tech Books Publishing");

                Book book2 = new Book();
                book2.setTitle("The Galaxy Frontier");
                book2.setAuthor("Jane Smith");
                book2.setPrice(new BigDecimal("29.99"));
                book2.setStock(50);
                book2.setCategoryId(2);
                book2.setDescription("An epic sci-fi adventure.");
                book2.setCoverImage("images/books/book2.png");
                book2.setPublisher("Sci-Fi World");

                Book book3 = new Book();
                book3.setTitle("Gourmet Kitchen Secrets");
                book3.setAuthor("Chef Gordon");
                book3.setPrice(new BigDecimal("39.99"));
                book3.setStock(75);
                book3.setCategoryId(3);
                book3.setDescription("Delicious recipes for home cooks.");
                book3.setCoverImage("images/books/book3.png");
                book3.setPublisher("Culinary Arts");

                bookRepository.saveAll(List.of(book1, book2, book3));
                System.out.println("Initialized 3 sample books with images.");
            }

            // Initialize Users
            if (userRepository.count() == 0) {
                com.bookstore.model.User admin = new com.bookstore.model.User();
                admin.setUsername("admin");
                admin.setPassword("123456");
                admin.setEmail("admin@bookstore.com");
                admin.setRole(com.bookstore.model.User.Role.admin);
                userRepository.save(admin);
                System.out.println("Created default admin user: admin / 123456");
            }
        };
    }
}

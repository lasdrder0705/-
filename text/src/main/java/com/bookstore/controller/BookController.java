package com.bookstore.controller;

import com.bookstore.model.Book;
import com.bookstore.model.Category;
import com.bookstore.service.BookService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;
import java.util.List;

@RestController
@RequestMapping("/api/books")
@CrossOrigin(origins = "*")
public class BookController {

    @Autowired
    private BookService bookService;

    /**
     * 获取所有图书
     */
    @GetMapping
    public List<Book> getAllBooks() {
        return bookService.getAllBooks();
    }

    /**
     * 根据ID获取图书
     */
    @GetMapping("/{id}")
    public Book getBookById(@PathVariable Integer id) {
        return bookService.getBookById(id).orElse(null);
    }

    /**
     * 根据分类获取图书
     */
    @GetMapping("/category/{categoryId}")
    public List<Book> getBooksByCategory(@PathVariable Integer categoryId) {
        return bookService.getBooksByCategory(categoryId);
    }

    /**
     * 搜索图书
     */
    @GetMapping("/search")
    public List<Book> searchBooks(@RequestParam String keyword) {
        return bookService.searchBooks(keyword);
    }

    /**
     * 添加图书（管理员功能）
     */
    @PostMapping
    public Book addBook(@RequestBody Book book) {
        return bookService.addBook(book);
    }

    /**
     * 更新图书（管理员功能）
     */
    @PutMapping("/{id}")
    public Book updateBook(@PathVariable Integer id, @RequestBody Book book) {
        book.setBookId(id);
        return bookService.updateBook(book);
    }

    /**
     * 删除图书（管理员功能）
     */
    @DeleteMapping("/{id}")
    public void deleteBook(@PathVariable Integer id) {
        bookService.deleteBook(id);
    }

    /**
     * 获取所有分类
     */
    @GetMapping("/categories")
    public List<Category> getAllCategories() {
        return bookService.getAllCategories();
    }
}

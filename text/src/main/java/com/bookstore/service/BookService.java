package com.bookstore.service;

import com.bookstore.model.Book;
import com.bookstore.model.Category;
import com.bookstore.repository.BookRepository;
import com.bookstore.repository.CategoryRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import java.util.List;
import java.util.Optional;

@Service
public class BookService {

    @Autowired
    private BookRepository bookRepository;

    @Autowired
    private CategoryRepository categoryRepository;

    /**
     * 获取所有图书
     */
    public List<Book> getAllBooks() {
        List<Book> books = bookRepository.findAll();
        // 填充分类名称
        for (Book book : books) {
            Optional<Category> category = categoryRepository.findById(book.getCategoryId());
            category.ifPresent(c -> book.setCategoryName(c.getCategoryName()));
        }
        return books;
    }

    /**
     * 根据ID获取图书
     */
    public Optional<Book> getBookById(Integer bookId) {
        Optional<Book> bookOpt = bookRepository.findById(bookId);
        bookOpt.ifPresent(book -> {
            Optional<Category> category = categoryRepository.findById(book.getCategoryId());
            category.ifPresent(c -> book.setCategoryName(c.getCategoryName()));
        });
        return bookOpt;
    }

    /**
     * 根据分类获取图书
     */
    public List<Book> getBooksByCategory(Integer categoryId) {
        List<Book> books = bookRepository.findByCategoryId(categoryId);
        for (Book book : books) {
            Optional<Category> category = categoryRepository.findById(book.getCategoryId());
            category.ifPresent(c -> book.setCategoryName(c.getCategoryName()));
        }
        return books;
    }

    /**
     * 搜索图书
     */
    public List<Book> searchBooks(String keyword) {
        List<Book> books = bookRepository.searchBooks(keyword);
        for (Book book : books) {
            Optional<Category> category = categoryRepository.findById(book.getCategoryId());
            category.ifPresent(c -> book.setCategoryName(c.getCategoryName()));
        }
        return books;
    }

    /**
     * 添加图书（管理员功能）
     */
    public Book addBook(Book book) {
        return bookRepository.save(book);
    }

    /**
     * 更新图书（管理员功能）
     */
    public Book updateBook(Book book) {
        return bookRepository.save(book);
    }

    /**
     * 删除图书（管理员功能）
     */
    public void deleteBook(Integer bookId) {
        bookRepository.deleteById(bookId);
    }

    /**
     * 获取所有分类
     */
    public List<Category> getAllCategories() {
        return categoryRepository.findAll();
    }
}

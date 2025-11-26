-- Comprehensive fix for all book display issues
-- This updates ALL books to ensure proper titles and unique cover images

-- First, let's see what we have
SELECT book_id, title, author, cover_image FROM books ORDER BY book_id;

-- Update all books with correct data
-- Books 1-3 are the initial books created by DataInitializer (Java Programming, Galaxy Frontier, Gourmet Kitchen)
-- These are already correct, so we skip them

-- Update book 4: 围城
UPDATE books SET 
    title = '围城',
    author = '钱钟书',
    cover_image = 'images/books/weicheng.jpg'
WHERE book_id = 4;

-- Update book 5: 艺术的故事  
UPDATE books SET 
    title = '艺术的故事',
    author = 'E.H. 贡布里希',
    cover_image = 'images/books/yishu.jpg'
WHERE book_id = 5;

-- Update book 6: 明朝那些事儿
UPDATE books SET 
    title = '明朝那些事儿',
    author = '当年明月',
    cover_image = 'images/books/mingchao.jpg'
WHERE book_id = 6;

-- Update book 7: 深度学习 (if it exists and has wrong data)
UPDATE books SET 
    title = '深度学习',
    author = 'Ian Goodfellow',
    cover_image = 'images/books/deeplearning.jpg'
WHERE book_id = 7 AND (title LIKE '%?%' OR cover_image LIKE '%book%.png');

-- Update book 8: 教育的目的
UPDATE books SET 
    title = '教育的目的',
    author = 'Alfred North Whitehead',
    cover_image = 'images/books/jiaoyu.jpg'
WHERE book_id = 8 AND (title LIKE '%?%' OR cover_image LIKE '%book%.png');

-- Update book 9: 银河系边缘 (if different from book 2)
UPDATE books SET 
    title = '银河系边缘',
    author = 'R.R. Vance',
    cover_image = 'images/books/yinhe.jpg'
WHERE book_id = 9 AND (cover_image = 'images/books/book2.png' OR title LIKE '%?%');

-- Update book 10: Deep Learning (English, different from book 7)
UPDATE books SET 
    title = 'Deep Learning',
    author = 'Ian Goodfellow',
    cover_image = 'images/books/dl_english.jpg'
WHERE book_id = 10 AND (title LIKE '%?%' OR cover_image LIKE '%book%.png');

-- Display final state
SELECT book_id, title, author, cover_image, price FROM books ORDER BY book_id;

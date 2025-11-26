-- Fix book titles and images for books showing as "????" or with duplicate covers
-- This script updates only the affected books identified in the user's screenshot

-- Update book IDs 5-10 with proper Chinese titles and unique cover images
-- Based on the screenshot pattern, these appear to be the books with issues

UPDATE books SET 
    title = '围城',
    author = '钱钟书',
    cover_image = 'images/books/weicheng.jpg'
WHERE book_id = 4 AND (title LIKE '%?%' OR title = '?????' OR cover_image LIKE '%book%.png');

UPDATE books SET 
    title = '艺术的故事',
    author = 'E.H. 贡布里希',
    cover_image = 'images/books/yishu.jpg'
WHERE book_id = 5 AND (title LIKE '%?%' OR title = '????' OR cover_image LIKE '%book%.png');

UPDATE books SET 
    title = '深度学习',
    author = 'Ian Goodfellow',
    cover_image = 'images/books/deeplearning.jpg'
WHERE book_id = 6 AND (title LIKE '%?%' OR title = '????' OR cover_image LIKE '%book%.png');

UPDATE books SET 
    title = '教育的目的',
    author = 'Alfred North Whitehead',
    cover_image = 'images/books/jiaoyu.jpg'
WHERE book_id = 7 AND (title LIKE '%?%' OR title = '??' OR cover_image LIKE '%book%.png');

UPDATE books SET 
    title = '银河系边缘',
    author = 'R.R. Vance',
    cover_image = 'images/books/book2.png'
WHERE book_id = 8 AND (title LIKE '%?%' OR title = '?????' OR cover_image LIKE '%book%.png');

UPDATE books SET 
    title = 'Deep Learning',
    author = 'Ian Goodfellow',  
    cover_image = 'images/books/deeplearning2.png'
WHERE book_id = 9 AND (title LIKE '%?%' OR title = '????' OR cover_image LIKE '%book%.png');

-- Display updated books to verify
SELECT book_id, title, author, cover_image FROM books WHERE book_id >= 4 ORDER BY book_id;

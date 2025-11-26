-- 在线图书销售系统数据库
-- 创建数据库
DROP DATABASE IF EXISTS bookstore;
CREATE DATABASE bookstore CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
USE bookstore;

-- 1. 用户表
CREATE TABLE users (
    user_id INT PRIMARY KEY AUTO_INCREMENT COMMENT '用户ID',
    username VARCHAR(50) NOT NULL UNIQUE COMMENT '用户名',
    password VARCHAR(255) NOT NULL COMMENT '密码',
    email VARCHAR(100) NOT NULL COMMENT '邮箱',
    phone VARCHAR(20) COMMENT '电话',
    address VARCHAR(255) COMMENT '地址',
    role ENUM('user', 'admin') DEFAULT 'user' COMMENT '用户角色',
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP COMMENT '注册时间'
) COMMENT '用户表';

-- 2. 图书分类表
CREATE TABLE categories (
    category_id INT PRIMARY KEY AUTO_INCREMENT COMMENT '分类ID',
    category_name VARCHAR(50) NOT NULL UNIQUE COMMENT '分类名称'
) COMMENT '图书分类表';

-- 3. 图书表
CREATE TABLE books (
    book_id INT PRIMARY KEY AUTO_INCREMENT COMMENT '图书ID',
    title VARCHAR(200) NOT NULL COMMENT '书名',
    author VARCHAR(100) NOT NULL COMMENT '作者',
    category_id INT NOT NULL COMMENT '分类ID',
    price DECIMAL(10, 2) NOT NULL COMMENT '价格',
    stock INT DEFAULT 0 COMMENT '库存',
    publisher VARCHAR(100) COMMENT '出版社',
    description TEXT COMMENT '简介',
    cover_image VARCHAR(255) COMMENT '封面图片URL',
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP COMMENT '添加时间',
    FOREIGN KEY (category_id) REFERENCES categories(category_id)
) COMMENT '图书表';

-- 4. 购物车表
CREATE TABLE cart (
    cart_id INT PRIMARY KEY AUTO_INCREMENT COMMENT '购物车ID',
    user_id INT NOT NULL COMMENT '用户ID',
    book_id INT NOT NULL COMMENT '图书ID',
    quantity INT DEFAULT 1 COMMENT '数量',
    added_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP COMMENT '添加时间',
    FOREIGN KEY (user_id) REFERENCES users(user_id) ON DELETE CASCADE,
    FOREIGN KEY (book_id) REFERENCES books(book_id) ON DELETE CASCADE
) COMMENT '购物车表';

-- 5. 订单表
CREATE TABLE orders (
    order_id INT PRIMARY KEY AUTO_INCREMENT COMMENT '订单ID',
    user_id INT NOT NULL COMMENT '用户ID',
    order_number VARCHAR(50) NOT NULL UNIQUE COMMENT '订单号',
    total_amount DECIMAL(10, 2) NOT NULL COMMENT '总金额',
    status ENUM('pending', 'processing', 'shipped', 'delivered', 'cancelled') DEFAULT 'pending' COMMENT '订单状态',
    shipping_address VARCHAR(255) NOT NULL COMMENT '收货地址',
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP COMMENT '下单时间',
    FOREIGN KEY (user_id) REFERENCES users(user_id)
) COMMENT '订单表';

-- 6. 订单详情表
CREATE TABLE order_items (
    order_item_id INT PRIMARY KEY AUTO_INCREMENT COMMENT '订单详情ID',
    order_id INT NOT NULL COMMENT '订单ID',
    book_id INT NOT NULL COMMENT '图书ID',
    quantity INT NOT NULL COMMENT '数量',
    unit_price DECIMAL(10, 2) NOT NULL COMMENT '单价',
    FOREIGN KEY (order_id) REFERENCES orders(order_id) ON DELETE CASCADE,
    FOREIGN KEY (book_id) REFERENCES books(book_id)
) COMMENT '订单详情表';

-- 插入测试数据

-- 插入管理员和测试用户
INSERT INTO users (username, password, email, phone, address, role) VALUES
('admin', '123456', 'admin@bookstore.com', '13800000000', '北京市朝阳区管理员路1号', 'admin'),
('zhangsan', '123456', 'zhangsan@example.com', '13800000001', '上海市浦东新区张三路100号', 'user'),
('lisi', '123456', 'lisi@example.com', '13800000002', '广州市天河区李四街200号', 'user');

-- 插入图书分类
INSERT INTO categories (category_name) VALUES
('文学'),
('科技'),
('历史'),
('艺术'),
('教育');

-- 插入测试图书
INSERT INTO books (title, author, category_id, price, stock, publisher, description, cover_image) VALUES
('活着', '余华', 1, 35.00, 100, '作家出版社', '一部关于中国农村生活的经典小说，讲述了主人公福贵一生的坎坷命运。', '/images/books/huozhe.jpg'),
('三体', '刘慈欣', 2, 88.00, 50, '重庆出版社', '雨果奖获奖作品，中国科幻文学的巅峰之作，讲述了地球文明与三体文明的星际冒险。', '/images/books/santi.jpg'),
('明朝那些事儿', '当年明月', 3, 199.00, 30, '中国友谊出版公司', '以通俗幽默的语言讲述明朝三百年历史，深受读者喜爱。', '/images/books/mingchao.jpg'),
('平凡的世界', '路遥', 1, 99.00, 80, '北京十月文艺出版社', '茅盾文学奖获奖作品，全景式展现了中国当代城乡社会生活。', '/images/books/pingfan.jpg'),
('人类简史', '尤瓦尔·赫拉利', 3, 68.00, 60, '中信出版社', '从认知革命、农业革命到科学革命，讲述了人类文明的发展历程。', '/images/books/renlei.jpg'),
('算法导论', 'Thomas H. Cormen', 2, 128.00, 40, '机械工业出版社', '计算机算法领域的经典教材，被誉为"算法圣经"。', '/images/books/suanfa.jpg'),
('围城', '钱钟书', 1, 42.00, 70, '人民文学出版社', '中国现代文学经典，以幽默讽刺的笔触描绘了知识分子的生活困境。', '/images/books/weicheng.jpg'),
('艺术的故事', '贡布里希', 4, 280.00, 20, '广西美术出版社', '艺术史领域的经典入门读物，深入浅出地介绍了西方艺术发展历程。', '/images/books/yishu.jpg'),
('深度学习', 'Ian Goodfellow', 2, 168.00, 35, '人民邮电出版社', '深度学习领域的权威教材，被誉为"深度学习圣经"。', '/images/books/deeplearning.jpg'),
('教育的目的', '怀特海', 5, 38.00, 90, '生活·读书·新知三联书店', '探讨教育本质和目的的哲学经典，对现代教育有深刻启发。', '/images/books/jiaoyu.jpg');

-- 为测试用户添加一些购物车数据
INSERT INTO cart (user_id, book_id, quantity) VALUES
(2, 1, 1),
(2, 2, 2),
(3, 5, 1);

-- 创建一个测试订单
INSERT INTO orders (user_id, order_number, total_amount, status, shipping_address) VALUES
(2, 'ORD20250101001', 211.00, 'processing', '上海市浦东新区张三路100号');

INSERT INTO order_items (order_id, book_id, quantity, unit_price) VALUES
(1, 1, 1, 35.00),
(1, 2, 2, 88.00);

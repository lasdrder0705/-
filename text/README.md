# 在线图书销售系统 - Spring Boot 配置说明

## 项目结构
```
bookstore/
├── src/
│   ├── main/
│   │   ├── java/
│   │   │   └── com/
│   │   │       └── bookstore/
│   │   │           ├── BookstoreApplication.java
│   │   │           ├── config/
│   │   │           │   └── WebConfig.java
│   │   │           ├── model/
│   │   │           │   ├── User.java
│   │   │           │   ├── Category.java
│   │   │           │   ├── Book.java
│   │   │           │   ├── Cart.java
│   │   │           │   ├── Order.java
│   │   │           │   └── OrderItem.java
│   │   │           ├── repository/
│   │   │           │   ├── UserRepository.java
│   │   │           │   ├── CategoryRepository.java
│   │   │           │   ├── BookRepository.java
│   │   │           │   ├── CartRepository.java
│   │   │           │   ├── OrderRepository.java
│   │   │           │   └── OrderItemRepository.java
│   │   │           ├── service/
│   │   │           │   ├── UserService.java
│   │   │           │   ├── BookService.java
│   │   │           │   ├── CartService.java
│   │   │           │   └── OrderService.java
│   │   │           └── controller/
│   │   │               ├── UserController.java
│   │   │               ├── BookController.java
│   │   │               ├── CartController.java
│   │   │               └── OrderController.java
│   │   └── resources/
│   │       ├── application.properties
│   │       └── static/
│   │           ├── index.html
│   │           ├── login.html
│   │           ├── register.html
│   │           ├── books.html
│   │           ├── cart.html
│   │           ├── orders.html
│   │           ├── admin.html
│   │           ├── css/
│   │           │   └── style.css
│   │           └── js/
│   │               └── main.js
│   └── test/
└── pom.xml
```

## 依赖说明

在 pom.xml 中需要添加以下依赖：
- Spring Boot Web
- Spring Boot Data JPA
- MySQL Connector
- Spring Boot DevTools（开发工具）

## 数据库配置

application.properties 配置：
```properties
spring.datasource.url=jdbc:mysql://localhost:3306/bookstore?useUnicode=true&characterEncoding=utf8mb4
spring.datasource.username=root
spring.datasource.password=your_password
spring.jpa.hibernate.ddl-auto=none
spring.jpa.show-sql=true
```

## 运行步骤

1. 确保 MySQL 已安装并运行
2. 执行 database.sql 创建数据库和表
3. 修改 application.properties 中的数据库密码
4. 运行 BookstoreApplication.java
5. 访问 http://localhost:8080

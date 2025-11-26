# 在线图书销售系统 - 快速启动指南

## 系统概述

这是一个完整的在线图书销售系统，使用以下技术栈开发：
- **后端**: Java + Spring Boot + JPA
- **数据库**: MySQL
- **前端**: HTML + CSS + JavaScript

## 功能特性

### 用户功能
- ✅ 用户注册和登录
- ✅ 浏览图书（支持分类筛选和关键词搜索）
- ✅ 购物车管理（添加、修改数量、删除）
- ✅ 订单管理（创建订单、查看订单列表和详情）

### 管理员功能
- ✅ 图书管理（增删改查）
- ✅ 订单管理（查看所有订单、修改订单状态）
- ✅ 用户管理（查看所有用户信息）

## 启动步骤

### 1. 准备数据库

确保已安装 MySQL 数据库（版本 5.7 或更高）。

```bash
# 启动 MySQL 服务
# Windows: 在服务管理器中启动 MySQL 服务
# 或使用命令: net start mysql

# 登录 MySQL
mysql -u root -p

# 执行数据库脚本
source C:/Users/lasrorder/.gemini/text/database.sql

# 或者直接在 MySQL 客户端中复制粘贴 database.sql 的内容执行
```

### 2. 配置数据库连接

编辑 `src/main/resources/application.properties` 文件，修改数据库密码：

```properties
spring.datasource.password=你的MySQL密码
```

### 3. 启动 Spring Boot 应用

#### 方式一：使用 Maven 命令

```bash
cd C:\Users\lasrorder\.gemini\text

# 首先清理并编译
mvn clean package

# 启动应用
mvn spring-boot:run
```

#### 方式二：使用 IDE（推荐）

1. 使用 IntelliJ IDEA 或 Eclipse 打开项目文件夹
2. 等待 Maven 依赖下载完成
3. 运行主类 `BookstoreApplication.java`

### 4. 访问系统

启动成功后，在浏览器中访问：

```
http://localhost:8080
```

系统会自动重定向到登录页面。

## 测试账户

数据库初始化脚本已经创建了以下测试账户：

### 管理员账户
- 用户名: `admin`
- 密码: `123456`
- 功能: 可以访问管理后台，管理图书、订单和用户

### 普通用户账户
- 用户名: `zhangsan` 或 `lisi`
- 密码: `123456`
- 功能: 浏览图书、购物、下单

## 功能测试流程

### 测试普通用户功能

1. **注册新用户**
   - 访问 http://localhost:8080/register.html
   - 填写注册信息（用户名、密码、邮箱等）
   - 点击注册

2. **登录系统**
   - 使用刚注册的账号或测试账号登录
   - 访问 http://localhost:8080/login.html

3. **浏览图书**
   - 进入图书浏览页面
   - 尝试使用搜索功能（搜索"三体"）
   - 尝试按分类筛选（选择"科技"、"文学"等）

4. **购物车操作**
   - 点击"加入购物车"按钮
   - 进入购物车页面查看
   - 修改商品数量
   - 删除商品

5. **下单**
   - 在购物车页面点击"去结算"
   - 输入收货地址
   - 确认创建订单

6. **查看订单**
   - 进入"我的订单"页面
   - 查看订单列表
   - 点击"查看详情"查看订单商品

### 测试管理员功能

1. **登录管理员账户**
   - 用户名: `admin`
   - 密码: `123456`

2. **图书管理**
   - 进入管理后台
   - 添加新图书
   - 查看图书列表
   - 删除图书

3. **订单管理**
   - 切换到"订单管理"标签
   - 查看所有订单
   - 修改订单状态（处理中、已发货等）

4. **用户管理**
   - 切换到"用户管理"标签
   - 查看所有注册用户

## 常见问题

### 1. 无法连接数据库
- 检查 MySQL 服务是否已启动
- 检查 `application.properties` 中的数据库密码是否正确
- 确认数据库 `bookstore` 已创建

### 2. 端口 8080 被占用
- 修改 `application.properties` 中的端口号：
  ```properties
  server.port=8081
  ```

### 3. Maven 依赖下载失败
- 检查网络连接
- 配置 Maven 镜像源（如阿里云镜像）

### 4. 前端页面无法显示
- 确认 Spring Boot 应用已成功启动
- 检查控制台是否有错误信息
- 清除浏览器缓存后重试

## 项目结构

```
C:\Users\lasrorder\.gemini\text\
├── database.sql                 # 数据库初始化脚本
├── pom.xml                      # Maven 配置文件
├── README.md                    # 项目说明文档
├── START.md                     # 本文件 - 启动指南
└── src/
    └── main/
        ├── java/
        │   └── com/bookstore/
        │       ├── BookstoreApplication.java
        │       ├── config/
        │       ├── model/
        │       ├── repository/
        │       ├── service/
        │       └── controller/
        └── resources/
            ├── application.properties
            └── static/
                ├── index.html
                ├── login.html
                ├── register.html
                ├── books.html
                ├── cart.html
                ├── orders.html
                ├── admin.html
                ├── css/style.css
                └── js/main.js
```

## 技术支持

如遇到问题，请检查：
1. Spring Boot 应用启动日志
2. 浏览器开发者工具控制台（F12）
3. MySQL 数据库日志

---

**祝您使用愉快！** 📚

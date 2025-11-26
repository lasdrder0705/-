// 在线图书销售系统 - 通用JavaScript函数

// API基础URL
const API_BASE_URL = 'http://localhost:8080/api';

// 本地存储键名
const STORAGE_KEYS = {
    USER: 'bookstore_user'
};

// 获取当前登录用户
function getCurrentUser() {
    const userStr = localStorage.getItem(STORAGE_KEYS.USER);
    return userStr ? JSON.parse(userStr) : null;
}

// 保存用户信息到本地存储
function saveUser(user) {
    localStorage.setItem(STORAGE_KEYS.USER, JSON.stringify(user));
}

// 退出登录
function logout() {
    localStorage.removeItem(STORAGE_KEYS.USER);
    window.location.href = 'login.html';
}

// 检查登录状态
function checkLogin() {
    const user = getCurrentUser();
    if (!user) {
        window.location.href = 'login.html';
        return null;
    }
    return user;
}

// 显示消息
function showMessage(message, type = 'info') {
    const messageDiv = document.createElement('div');
    messageDiv.className = `message ${type}`;
    messageDiv.textContent = message;

    // 插入到页面顶部
    const container = document.querySelector('.container') || document.body;
    container.insertBefore(messageDiv, container.firstChild);

    // 3秒后自动消失
    setTimeout(() => {
        messageDiv.remove();
    }, 3000);
}

// HTTP请求封装
async function apiRequest(url, method = 'GET', data = null) {
    try {
        const options = {
            method,
            headers: {
                'Content-Type': 'application/json'
            }
        };

        if (data && (method === 'POST' || method === 'PUT')) {
            options.body = JSON.stringify(data);
        }

        const response = await fetch(`${API_BASE_URL}${url}`, options);

        if (!response.ok) {
            throw new Error(`HTTP错误: ${response.status}`);
        }

        if (response.status === 204 || response.headers.get('content-length') === '0') {
            return null;
        }

        const text = await response.text();
        return text ? JSON.parse(text) : null;
    } catch (error) {
        console.error('API请求错误:', error);
        showMessage('请求失败: ' + error.message, 'error');
        throw error;
    }
}

// 格式化价格
function formatPrice(price) {
    return `¥${parseFloat(price).toFixed(2)}`;
}

// 格式化日期
function formatDate(dateString) {
    const date = new Date(dateString);
    return `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, '0')}-${String(date.getDate()).padStart(2, '0')} ${String(date.getHours()).padStart(2, '0')}:${String(date.getMinutes()).padStart(2, '0')}`;
}

// 订单状态中文映射
const orderStatusMap = {
    'pending': '待处理',
    'processing': '处理中',
    'shipped': '已发货',
    'delivered': '已送达',
    'cancelled': '已取消'
};

// 获取订单状态文本
function getOrderStatusText(status) {
    return orderStatusMap[status] || status;
}

// 创建导航栏
function createNavbar(activePage) {
    const user = getCurrentUser();
    if (!user) return '';

    const isAdmin = user.role === 'admin';

    return `
        <nav>
            <div class="container">
                <a href="index.html" class="logo">📚 在线图书销售系统</a>
                <ul class="nav-links">
                    <li><a href="index.html" ${activePage === 'home' ? 'class="active"' : ''}>首页</a></li>
                    <li><a href="books.html" ${activePage === 'books' ? 'class="active"' : ''}>图书浏览</a></li>
                    <li><a href="cart.html" ${activePage === 'cart' ? 'class="active"' : ''}>购物车</a></li>
                    <li><a href="orders.html" ${activePage === 'orders' ? 'class="active"' : ''}>我的订单</a></li>
                    ${isAdmin ? '<li><a href="admin.html" ' + (activePage === 'admin' ? 'class="active"' : '') + '>管理后台</a></li>' : ''}
                </ul>
                <div class="user-info">
                    <span>欢迎, ${user.username}</span>
                    <button class="btn-logout" onclick="logout()">退出</button>
                </div>
            </div>
        </nav>
    `;
}

// 页面加载完成后执行
document.addEventListener('DOMContentLoaded', function () {
    // 如果不是登录或注册页面，检查登录状态
    const publicPages = ['login.html', 'register.html'];
    const currentPage = window.location.pathname.split('/').pop();

    if (!publicPages.includes(currentPage)) {
        checkLogin();
    }
});

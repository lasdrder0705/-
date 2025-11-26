package com.bookstore.service;

import com.bookstore.model.User;
import com.bookstore.repository.UserRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import java.util.HashMap;
import java.util.List;
import java.util.Map;
import java.util.Optional;

@Service
public class UserService {

    @Autowired
    private UserRepository userRepository;

    /**
     * 用户注册
     */
    public Map<String, Object> register(User user) {
        Map<String, Object> result = new HashMap<>();

        // 检查用户名是否已存在
        if (userRepository.existsByUsername(user.getUsername())) {
            result.put("success", false);
            result.put("message", "用户名已存在");
            return result;
        }

        // 检查邮箱是否已存在
        if (userRepository.existsByEmail(user.getEmail())) {
            result.put("success", false);
            result.put("message", "邮箱已被注册");
            return result;
        }

        // 保存用户
        User savedUser = userRepository.save(user);
        result.put("success", true);
        result.put("message", "注册成功");
        result.put("user", savedUser);
        return result;
    }

    /**
     * 用户登录
     */
    public Map<String, Object> login(String username, String password) {
        Map<String, Object> result = new HashMap<>();

        Optional<User> userOpt = userRepository.findByUsername(username);
        if (userOpt.isEmpty()) {
            result.put("success", false);
            result.put("message", "用户名不存在");
            return result;
        }

        User user = userOpt.get();
        if (!user.getPassword().equals(password)) {
            result.put("success", false);
            result.put("message", "密码错误");
            return result;
        }

        result.put("success", true);
        result.put("message", "登录成功");
        result.put("user", user);
        return result;
    }

    /**
     * 获取所有用户（管理员功能）
     */
    public List<User> getAllUsers() {
        return userRepository.findAll();
    }

    /**
     * 根据ID获取用户
     */
    public Optional<User> getUserById(Integer userId) {
        return userRepository.findById(userId);
    }
}

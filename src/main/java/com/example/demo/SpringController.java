package com.example.demo;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Controller;
import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.ResponseBody;

@CrossOrigin(origins = "*")
@Controller
public class SpringController {

    @Autowired
    private UserRepository userRepository;

    @GetMapping("/home")
    public String fun1() {
        return "index.html";
    }

    @PostMapping("/signup")
    @ResponseBody
    public String signup(@RequestBody User user) {
        userRepository.save(user);
        return "Signup successful";
    }

    @PostMapping("/signin")
    @ResponseBody
    public String signin(@RequestBody User user) {
        User existing = userRepository.findByEmail(user.getEmail());
        if (existing != null && existing.getPassword().equals(user.getPassword())) {
            return existing.getUsername(); // Return the username!
        }
        return "Invalid credentials";
    }
    @Autowired
private AdminRepository adminRepository;

@Autowired
private AdminActivityRepository adminActivityRepository;

// Admin signin endpoint
@PostMapping("/admin/signin")
@ResponseBody
public String adminSignin(@RequestBody Admin admin) {
    Admin existing = adminRepository.findByEmail(admin.getEmail());
    if (existing != null && existing.getPassword().equals(admin.getPassword())) {
        // Record login activity
        AdminActivity activity = new AdminActivity();
        activity.setAdminId(existing.getId());
        activity.setLoginTime(new java.util.Date());
        adminActivityRepository.save(activity);

        return "success"; // frontend will use this to navigate to admin dashboard
    }
    return "Invalid admin credentials";
}
}
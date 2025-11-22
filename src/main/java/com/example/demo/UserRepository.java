
// filepath: d:\vs-studio\MyJavaProjects\my-app\src\main\java\com\example\demo\UserRepository.java
package com.example.demo;

import org.springframework.data.jpa.repository.JpaRepository;

public interface UserRepository extends JpaRepository<User, Long> {
    User findByEmail(String email);

}
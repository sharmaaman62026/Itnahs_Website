package com.cls1.cls.Controller;

import com.cls1.cls.Binary.Student;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import com.cls1.cls.service.StudentService;

import java.util.List;

@RestController
public class StudentController {
    @Autowired
    private final StudentService service;
//    public StudentController(StudentService service) {
//        this.service = service;
//    }

    @PostMapping("/addStudent")
    public ResponseEntity<String> addStudent(@RequestBody Student s) {
        String status = service.upsert(s);
        return new ResponseEntity<>(status, HttpStatus.CREATED);
    }

    @GetMapping("/getById/{id}")
    public ResponseEntity<Student> getById(@PathVariable Integer id) {
        Student byId = service.getById(id);
        return new ResponseEntity<>(byId, HttpStatus.OK);
    }

    @GetMapping("/getAll")
    public ResponseEntity<List<Student>> getAllStudent() {
        List<Student> allStudent = service.getAllStudent();
        return new ResponseEntity<>(allStudent, HttpStatus.OK);
    }

    @DeleteMapping("/deleteId/{id}")
    public ResponseEntity<String> deleteStudentById(@PathVariable Integer id) {
        String status = service.deleteStudentById(id);
        return new ResponseEntity<>(status, HttpStatus.OK);
    }

    @PutMapping("/updateStudent")
    public ResponseEntity<String> updateStudent(@RequestBody Student s) {
        String status = service.upsert(s);
        return new ResponseEntity<>(status, HttpStatus.OK);
    }
}
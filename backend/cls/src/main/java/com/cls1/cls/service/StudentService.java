package com.cls1.cls.service;

import com.cls1.cls.Binary.Student;
import com.cls1.cls.reposirty.StudentRep;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.List;

public interface StudentService {
    public String upsert(Student s);
    public Student getById(Integer id);
    public List<Student> getAllStudent();
    public String deleteStudentById(Integer id);
}
@Service
class StudentServiceImp implements StudentService{
    @Autowired
    StudentRep sr;
    @Override
    public String upsert(Student s){
        sr.save(s);
        return "Student Saved";
    }
    @Override
    public List<Student>getAllStudent(){
        return sr.findAll();
    }
    @Override
    public Student getById(Integer id) {
        if (sr.existsById(id)) {
            return sr.findById(id).get();
        }
        return new Student();
    }
    @Override
    public String deleteStudentById(Integer id) {
        if (sr.existsById(id)) {
            sr.deleteById(id);
            return "Student Deleted";
        }
        return "Not Found";
    }

}
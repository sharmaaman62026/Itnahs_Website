package com.cls1.cls.reposirty;

import com.cls1.cls.Binary.Student;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.io.Serializable;
@Repository
public interface StudentRep extends JpaRepository<Student, Serializable> {
}

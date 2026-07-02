package Harmonia.repository;

import Harmonia.model.Course;
import org.springframework.data.jpa.repository.JpaRepository;

//Find a course that the enrollee want, (for example)
public interface CourseFindRepo extends JpaRepository<Course, Long> {
}

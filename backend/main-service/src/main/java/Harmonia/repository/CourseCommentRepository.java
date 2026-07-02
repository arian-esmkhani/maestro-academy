package Harmonia.repository;

import Harmonia.model.CourseComment;
import org.springframework.data.mongodb.repository.MongoRepository;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public interface CourseCommentRepository extends MongoRepository<CourseComment, String> {
    List<CourseComment> findTop10ByApprovedTrueOrderByCreatedAtDesc();
}

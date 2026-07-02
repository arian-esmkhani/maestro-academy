package Harmonia.service;

import Harmonia.model.CourseComment;
import Harmonia.repository.CourseCommentRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.cache.annotation.CacheEvict;
import org.springframework.cache.annotation.Cacheable;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;

@Service
public class CommentService {

    @Autowired
    private CourseCommentRepository commentRepository;

    @Transactional
    @CacheEvict(value = "static", key = "'findComments'")
    public void saveComment(String username, String courseTitle, String commentText) {
        CourseComment comment = new CourseComment();
        comment.setUsername(username);
        comment.setCourseTitle(courseTitle);
        comment.setComment(commentText);
        commentRepository.save(comment);
    }

    @Transactional(readOnly = true)
    @Cacheable(value = "static", key = "'findComments'")
    public List<CourseComment> getLatestComments() {
        return commentRepository.findTop10ByApprovedTrueOrderByCreatedAtDesc();
    }
}

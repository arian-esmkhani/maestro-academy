package Harmonia.controller;

import Harmonia.dto.ApiResponse;
import Harmonia.dto.CommentDto;
import Harmonia.model.CourseComment;
import Harmonia.service.CommentService;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/comment")
@RequiredArgsConstructor
public class CourseCommentController {

    private final CommentService commentService;

    @GetMapping("/find")
    public ResponseEntity<ApiResponse<List<CourseComment>>> findAllComment() {
        try {
            List<CourseComment> comments = commentService.getLatestComments();
            if (comments.isEmpty()) {
                return ResponseEntity.ok(
                        new ApiResponse<>(
                                false,
                                "No comments found for the BooksSlider",
                                null
                        ));
            }

            return ResponseEntity.ok(
                    new ApiResponse<>(
                            true,
                            "Data retrieved successfully",
                            comments
                    )
            );
        } catch (RuntimeException e) {
            throw new RuntimeException(e);
        }
    }

    @PostMapping("/save")
    public ResponseEntity<ApiResponse<Void>> saveComment(@Valid @RequestBody CommentDto commentDto) {
        try {
            commentService.saveComment(commentDto.username(), commentDto.courseTitle(), commentDto.commentText());
            return ResponseEntity.ok(
                    new ApiResponse<>(
                            true,
                            "comment saved successfully",
                            null
                    )
            );
        } catch (Exception e) {
            return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR)
                    .body(new ApiResponse<>(
                            false,
                            "Error saving comment: " + e.getMessage(),
                            null
                    ));
        }
    }
}

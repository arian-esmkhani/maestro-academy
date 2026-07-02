package Harmonia.repository;

import Harmonia.dto.UserCourseDto;
import Harmonia.dto.UserFinishedDto;
import Harmonia.model.UserCourse;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;

import org.springframework.data.domain.Pageable;
import java.util.List;

@Repository
public interface UserCourseRepo extends JpaRepository<UserCourse, Long> {

    //Find all user's courses
    //Did not work without a bug so we'll use that other method in JpaCourseRepo
    @Query(value = """
        SELECT c.title, c.instrument_name, i.teacher_name, c.class_time, u.settlement
        FROM user_course u
        JOIN course c ON u.course_id = c.id
        JOIN instructor i ON c.instructor_id = i.id
        WHERE u.deleted_at IS NULL AND u.user_id = :userId
        AND c.finished_at IS NULL
        ORDER BY u.settlement DESC, u.created_at DESC
        LIMIT :max OFFSET :first
        """, nativeQuery = true)
    List<UserCourseDto> findAllCourse(@Param("userId") long userId,
                                      @Param("max") int max,
                                      @Param("first") int first);

    //Did not work without a bug so we'll use that other method in JpaCourseRepo
    @Query("""
            SELECT NEW Harmonia.dto.UserFinishedDto(
                c.title, c.instrument_name, i.teacher_name
            )
            FROM UserCourse u JOIN u.course c JOIN c.instructor i
            WHERE u.deletedAt IS NULL AND u.user_id = :userId
            AND c.finished IS NOT NULL
            ORDER BY u.createAt DESC
            """)
    List<UserFinishedDto> findAllFinishedCourse(@Param("userId") long userId,
                                                Pageable pageable);
}

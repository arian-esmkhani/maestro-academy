package Harmonia.repository;

import Harmonia.dto.*;
import jakarta.persistence.EntityManager;
import jakarta.persistence.NoResultException;
import jakarta.persistence.PersistenceContext;
import jakarta.persistence.TypedQuery;
import org.springframework.stereotype.Repository;

import java.math.BigDecimal;
import java.util.Collections;
import java.util.List;

@Repository
public class JpaCourseRepo implements CourseRepo{

    @PersistenceContext
    private EntityManager entityManager;

    private void validateParameters(Integer first, Integer max) {
        if (first == null || max == null) {
            throw new IllegalArgumentException("Arguments needed");
        }
    }

    @Override
    public List<CourseForInstructorsDto> findAllCourseForInstructorsById(long id, BigDecimal numerator, BigDecimal denominator, Integer first, Integer max) {
        if (first == null || max == null || numerator == null || denominator == null) {
            throw new IllegalArgumentException("Arguments needed");
        }
        try {
            // First get the instructor information
            InstructorDto instructorInfo = entityManager.createQuery("""
                SELECT NEW Harmonia.dto.InstructorDto(
                    i.id, i.teacher_name, i.description, i.image_url
                )
                FROM Instructor i
                WHERE i.id = :instructorId AND i.deletedAt IS NULL
                """, InstructorDto.class)
                    .setParameter("instructorId", id)
                    .getSingleResult();
            // Then take the instructor courses
            List<CourseDto> courses = entityManager.createQuery("""
                SELECT NEW Harmonia.dto.CourseDto(
                    c.id, c.title, c.description, c.focus, c.price,
                    (c.price * :numerator) / :denominator,
                    c.capacity - c.capacityUsed, c.level, c.instrument_name,
                    c.classTime, c.isTrend
                )
                FROM Course c
                WHERE c.instructor.id = :instructorId AND c.deletedAt IS NULL
                AND c.finished IS NULL AND (c.capacity - c.capacityUsed) > 0
                ORDER BY c.createdAt DESC
                """, CourseDto.class)
                    .setParameter("instructorId", id)
                    .setParameter("numerator", numerator)
                    .setParameter("denominator", denominator)
                    .setFirstResult(first)
                    .setMaxResults(max)
                    .getResultList();
            // Combine results and return
            return List.of(new CourseForInstructorsDto(instructorInfo, courses));
        } catch (NoResultException e) {
            throw new IllegalArgumentException("Instructor with ID " + id + " not found");
        } catch (RuntimeException e) {
            throw new RuntimeException(e);
        }
    }

    @Override
    public List<InstructorDto> findAllInstructorForInstrument(int instrument_id, int first, int max) {
        validateParameters(first, max);
        try {
            TypedQuery<InstructorDto> query = entityManager.createQuery("""
                SELECT NEW Harmonia.dto.InstructorDto(
                    i.id, i.teacher_name, i.description, i.image_url
                    )
                FROM Instructor i
                JOIN i.instruments inst
                WHERE inst.id = :instrument_id AND i.deletedAt IS NULL
                """, InstructorDto.class);
            query.setParameter("instrument_id", instrument_id);
            query.setFirstResult(first).setMaxResults(max);
            return query.getResultList();
        } catch (NoResultException e) {
            return Collections.emptyList();
        } catch (Exception e) {
            throw new RuntimeException(e);
        }
    }

    @Override
    public List<UserCourseDto> findAllCourse(long userId, int first, int max) {
        validateParameters(first, max);
        try {
            TypedQuery<UserCourseDto> query = entityManager.createQuery("""
                SELECT NEW Harmonia.dto.UserCourseDto(
                    c.title, c.instrument_name, i.teacher_name, c.classTime, u.settlement
                    )
                FROM UserCourse u JOIN u.course c JOIN c.instructor i
                WHERE u.deletedAt IS NULL AND u.user_id = :userId
                AND c.finished IS NULL
                ORDER BY u.settlement DESC, u.createAt DESC
                """,UserCourseDto.class);
            query.setParameter("userId", userId);
            query.setFirstResult(first).setMaxResults(max);
            return query.getResultList();
        } catch (NoResultException e) {
            return Collections.emptyList();
        } catch (Exception e) {
            throw new RuntimeException(e);
        }
    }

    @Override
    public List<UserFinishedDto> findAllFinishedCourse(long userId, int first, int max){
        validateParameters(first, max);
        try {
            TypedQuery<UserFinishedDto> query = entityManager.createQuery("""
                SELECT NEW Harmonia.dto.UserFinishedDto(
                    c.title, c.instrument_name, i.teacher_name
                    )
                FROM UserCourse u JOIN u.course c JOIN c.instructor i
                WHERE u.deletedAt IS NULL AND u.user_id = :userId
                AND c.finished IS NOT NULL
                ORDER BY u.createAt DESC
                """,UserFinishedDto.class);
            query.setParameter("userId", userId);
            query.setFirstResult(first).setMaxResults(max);
            return query.getResultList();
        } catch (NoResultException e) {
            return Collections.emptyList();
        } catch (Exception e) {
            throw new RuntimeException(e);
        }
    }
}
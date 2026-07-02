package Harmonia.repository;

import Harmonia.dto.BooksInSliderDto;
import Harmonia.dto.CourseDto;
import Harmonia.dto.InstructorInSliderDto;
import Harmonia.dto.InstrumentsInSliderDto;
import jakarta.persistence.*;
import org.springframework.stereotype.Repository;

import java.math.BigDecimal;
import java.util.Collections;
import java.util.List;
import java.util.stream.Collectors;

@Repository
public class JpaSliderRepo implements SliderRepo {

    @PersistenceContext
    private EntityManager entityManager;

    @Override
    public List<BooksInSliderDto> findAllBookForSlider(BigDecimal numerator, BigDecimal denominator) {
        if (numerator == null || denominator == null) {
            throw new IllegalArgumentException("Numerator and denominator cant be null ass Argument");
        }
        
        try {
            TypedQuery<BooksInSliderDto> query = entityManager.createQuery("""
                    SELECT NEW Harmonia.dto.BooksInSliderDto(
                        b.book_name, b.instruments_name, b.author_name, b.description,
                        b.image_url, b.price, (b.price * :numerator) / :denominator
                        )
                    FROM Books b
                    WHERE b.deletedAt IS NULL AND b.amount > 0 AND b.show_in_slider = true
                    ORDER BY b.createAt DESC, b.id ASC
                    LIMIT 10
                    """, BooksInSliderDto.class);
            query.setParameter("numerator", numerator);
            query.setParameter("denominator", denominator);
            return query.getResultList();
        } catch (NoResultException e) {
            return Collections.emptyList();
        } catch (RuntimeException e) {
            throw new RuntimeException(e);
        }
    }

    @Override
    public List<InstrumentsInSliderDto> findAllInstrumentsForSlider(BigDecimal numerator, BigDecimal denominator) {
        if (numerator == null || denominator == null) {
            throw new IllegalArgumentException("Numerator and denominator cant be null ass Argument");
        }

        try {
            TypedQuery<InstrumentsInSliderDto> query = entityManager.createQuery("""
                    SELECT NEW Harmonia.dto.InstrumentsInSliderDto(
                        i.instruments_name, i.instrument_mark, i.description, i.instrument_country, i.image_url,
                        i.price, (i.price * :numerator) / :denominator
                        )
                    FROM InstrumentsShop i
                    WHERE i.deletedAt IS NULL AND i.amount > 0 AND i.show_in_slider = true
                    ORDER BY i.createAt DESC, i.id ASC
                    LIMIT 10
                    """, InstrumentsInSliderDto.class);
            query.setParameter("numerator", numerator);
            query.setParameter("denominator", denominator);
            return query.getResultList();
        } catch (NoResultException e) {
            return Collections.emptyList();
        } catch (RuntimeException e) {
            throw new RuntimeException(e);
        }
    }

    @Override
    public List<InstructorInSliderDto> findAllInstructorForSlider() {
        try {
            // Using Native SQL Query for Best Performance
            String sql = """
                SELECT
                    i.id,
                    i.teacher_name,
                    i.description,
                    COALESCE(GROUP_CONCAT(DISTINCT inst.name SEPARATOR ', '), '') AS instrumentsText,
                    i.image_url
                FROM instructor i
                LEFT JOIN instructor_instrument ii ON i.id = ii.instructor_id
                LEFT JOIN instrument inst ON ii.instrument_id = inst.id
                WHERE i.deleted_at IS NULL AND i.show_in_slider = true
                GROUP BY i.id
                LIMIT 15
                """;

            Query query = entityManager.createNativeQuery(sql);
            @SuppressWarnings("unchecked")
            List<Object[]> results = query.getResultList();

            // Convert results to DTO
            return results.stream()
                    .map(result -> new InstructorInSliderDto(
                            ((Number) result[0]).longValue(), // id
                            (String) result[1], // teacher_name
                            (String) result[2], // description
                            (String) result[3], // instrumentsText
                            (String) result[4]  // image_url
                    ))
                    .collect(Collectors.toList());
        } catch (NoResultException e) {
            return Collections.emptyList();
        } catch (Exception e) {
            throw new RuntimeException("Error retrieving instructors: " + e.getMessage(), e);
        }
    }

    @Override
    public List<CourseDto> findAllCourseForTrendSlider(BigDecimal numerator, BigDecimal denominator) {
        if (numerator == null || denominator == null) {
            throw new IllegalArgumentException("Numerator and denominator cant be null ass Argument");
        }
        try {
            TypedQuery<CourseDto> query = entityManager.createQuery("""
                    SELECT NEW Harmonia.dto.CourseDto(
                        c.id, c.title, c.description, c.focus, c.price,
                        (c.price * :numerator) / :denominator,
                        c.capacity - c.capacityUsed , c.level, c.instrument_name, c.classTime, c.isTrend
                        )
                    FROM Course c
                    WHERE c.isTrend = true AND (c.capacity - c.capacityUsed) > 0
                    AND c.deletedAt IS NULL AND c.finished IS NULL
                    """, CourseDto.class);
            query.setParameter("numerator", numerator);
            query.setParameter("denominator", denominator);
            return query.getResultList();
        } catch (NoResultException e) {
            return  Collections.emptyList();
        } catch (Exception e) {
            throw new RuntimeException(e);
        }
    }
}
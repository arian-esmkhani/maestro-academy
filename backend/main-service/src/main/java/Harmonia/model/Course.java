package Harmonia.model;

import jakarta.persistence.*;
import lombok.AllArgsConstructor;
import lombok.Getter;
import lombok.NoArgsConstructor;
import org.hibernate.annotations.CreationTimestamp;
import org.hibernate.annotations.UpdateTimestamp;

import java.io.Serial;
import java.io.Serializable;
import java.math.BigDecimal;
import java.time.LocalDateTime;

@Entity
@Getter
@NoArgsConstructor
@AllArgsConstructor
@Table(name = "course", indexes = {
        @Index(name = "idx_course_title", columnList = "title"),
        @Index(name = "idx_course_instructor", columnList = "instructor_id"),
        @Index(name = "idx_course_instrument", columnList = "instrument_name"),
        @Index(name = "idx_course_level", columnList = "level"),
        @Index(name = "idx_course_finished", columnList = "finished_at"),
        @Index(name = "idx_course_created", columnList = "created_at"),
        @Index(name = "idx_course_trend", columnList = "is_trend")
})
public class Course implements Serializable {
    @Serial
    private static final long serialVersionUID = 1L;

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private long id;

    @Column(nullable = false, unique = true)
    private String title;

    @Column(nullable = false)
    private String description;

    private String focus;

    @Column(nullable = false, precision = 9, scale = 2)
    private BigDecimal price;

    @Column(nullable = false)
    private int capacity;

    @Column(name = "capacity_used")
    private int capacityUsed;

    @Column(name = "is_trend")
    private boolean isTrend = false;

    private String level;

    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "instructor_id")
    private Instructor instructor;

    @Column(nullable = false)
    private String instrument_name;

    @Column(nullable = false, unique = true)
    private String classTime;

    @Column(name = "finished_at")
    private LocalDateTime finished;

    @CreationTimestamp
    @Column(name = "created_at", nullable = false)
    private LocalDateTime createdAt;

    @UpdateTimestamp
    @Column(name = "updated_at")
    private LocalDateTime updatedAt;

    @Column(name = "deleted_at")
    private LocalDateTime deletedAt;
}
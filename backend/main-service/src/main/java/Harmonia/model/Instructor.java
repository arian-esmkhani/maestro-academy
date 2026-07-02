package Harmonia.model;

import jakarta.persistence.*;
import lombok.AllArgsConstructor;
import lombok.Getter;
import lombok.NoArgsConstructor;
import org.hibernate.annotations.CreationTimestamp;
import org.hibernate.annotations.UpdateTimestamp;

import java.time.LocalDateTime;
import java.util.List;

@Entity
@Getter
@AllArgsConstructor
@NoArgsConstructor
@Table(name = "instructor", indexes = {
        @Index(name = "idx_createAt", columnList = "createAt"),
        @Index(name = "idx_deleted_at", columnList = "deleted_at"),
        @Index(name = "idx_id", columnList = "id"),
        @Index(name = "idx_show_in_slider", columnList = "show_in_slider")
})
public class Instructor {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private long id;

    @Column(nullable = false)
    private String teacher_name;

    private String description;

    private String image_url;

    @ManyToMany(fetch = FetchType.LAZY)
    @JoinTable(
            name = "instructor_instrument",
            joinColumns = @JoinColumn(name = "instructor_id", nullable = false),
            inverseJoinColumns = @JoinColumn(name = "instrument_id", nullable = false)
    )
    private List<Instrument> instruments;

    @OneToMany(mappedBy = "instructor", cascade = CascadeType.ALL)
    private List<Course> courses;

    private Boolean show_in_slider = true;

    @CreationTimestamp
    @Column(name = "created_at", nullable = false)
    private LocalDateTime createAt;

    @UpdateTimestamp
    @Column(name = "updated_at")
    private LocalDateTime updateAt;

    @Column(name = "deleted_at")
    private LocalDateTime deletedAt;
}

package Harmonia.model;

import jakarta.persistence.*;
import lombok.AllArgsConstructor;
import lombok.Getter;
import lombok.NoArgsConstructor;
import org.hibernate.annotations.CreationTimestamp;
import org.hibernate.annotations.UpdateTimestamp;

import java.math.BigDecimal;
import java.time.LocalDateTime;

@Entity
@Getter
@NoArgsConstructor
@AllArgsConstructor
@Table(name = "books", indexes = {
        @Index(name = "idx_createAt", columnList = "createAt"),
        @Index(name = "idx_deleted_at", columnList = "deleted_at"),
        @Index(name = "idx_amount", columnList = "amount"),
        @Index(name = "idx_show_in_slider", columnList = "show_in_slider")
})
public class Books {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private long id;

    @Column(nullable = false, unique = true)
    private String book_name;

    private String instruments_name;

    private String author_name;

    private String description;

    private String image_url;

    @Column(nullable = false)
    private long amount;

    @Column(nullable = false, precision = 9, scale = 2)
    private BigDecimal price;

    private Boolean show_in_slider = false;

    @CreationTimestamp
    @Column(name = "created_at", nullable = false)
    private LocalDateTime createAt;

    @UpdateTimestamp
    @Column(name = "updated_at")
    private LocalDateTime updateAt;

    @Column(name = "deleted_at")
    private LocalDateTime deletedAt;
}

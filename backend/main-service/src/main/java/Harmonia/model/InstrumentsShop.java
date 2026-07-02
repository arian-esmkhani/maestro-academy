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
@Table(name = "instruments_shop", indexes = {
        @Index(name = "idx_createAt", columnList = "createAt"),
        @Index(name = "idx_deleted_at", columnList = "deleted_at"),
        @Index(name = "idx_amount", columnList = "amount"),
        @Index(name = "idx_show_in_slider", columnList = "show_in_slider")
})
public class InstrumentsShop {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private long id;

    @Column(nullable = false, unique = true)
    private String instruments_name;

    @Column(nullable = false)
    private String instrument_mark;

    private String description;

    @Column(nullable = false)
    private String instrument_country;

    private String image_url;

    @Column(nullable = false)
    private long amount;

    @Column(nullable = false, precision = 11, scale = 2)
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
package Harmonia.model;

import jakarta.persistence.Id;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;
import org.springframework.data.mongodb.core.index.Indexed;
import org.springframework.data.mongodb.core.mapping.Document;
import org.springframework.data.mongodb.core.mapping.Field;

import java.io.Serial;
import java.io.Serializable;
import java.time.LocalDateTime;

@Data
@Builder
@NoArgsConstructor
@AllArgsConstructor
@Document(collection = "comment")
public class CourseComment implements Serializable {
    @Serial
    private static final long serialVersionUID = 1L;

    @Id
    private String id;
    @Indexed
    private String username;
    @Indexed
    private String courseTitle;
    private String comment;
    @Builder.Default
    @Field("expireAt")
    @Indexed(expireAfter = "94608000s")
    private LocalDateTime createdAt = LocalDateTime.now();
    @Builder.Default
    private boolean approved = false;
}

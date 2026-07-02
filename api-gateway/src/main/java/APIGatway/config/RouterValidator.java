package APIGatway.config;

import org.springframework.http.server.reactive.ServerHttpRequest;
import org.springframework.stereotype.Component;

import java.util.List;
import java.util.function.Predicate;

//Validator to determine which routes are secured.
@Component
public class RouterValidator {

    public static final List<String> openApiEndpoints = List.of(
            "/api/auth/register",
            "/api/auth/login",
            "/api/auth/forgot-password",
            "/api/auth/reset-password",
            "/api/auth/validate-token",
            "/api/slider/Books",
            "/api/slider/instructor",
            "/api/slider/instruments",
            "/api/slider/trendCourses",
            "/api/product",
            "/api/course/forInstructors",
            "/api/course/instructors",
            "/api/comment/find",
            "/api/cache/clear-all"
    );

    public Predicate<ServerHttpRequest> isSecured =
            request -> openApiEndpoints
                    .stream()
                    .noneMatch(uri -> {
                        String requestPath = request.getURI().getPath();

                        return requestPath.equals(uri) ||
                                requestPath.startsWith(uri + "/");
                    });
}
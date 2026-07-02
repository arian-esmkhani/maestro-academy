package APIGatway.config;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.beans.factory.annotation.Qualifier;
import org.springframework.cloud.gateway.filter.GatewayFilter;
import org.springframework.cloud.gateway.filter.ratelimit.RedisRateLimiter;
import org.springframework.cloud.gateway.route.RouteLocator;
import org.springframework.cloud.gateway.route.builder.RouteLocatorBuilder;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;
import reactor.core.publisher.Mono;

import java.util.Objects;

@Configuration
public class GatewayConfig {

    @Autowired
    private AuthenticationFilter filter;

    @Autowired
    @Qualifier("redisRateLimiterForUsers")
    private RedisRateLimiter redisRateLimiterForUsers;

    @Autowired
    @Qualifier("redisRateLimiterForPublicEndpoints")
    private RedisRateLimiter redisRateLimiterForPublicEndpoints;

    @Bean
    public RouteLocator routes(RouteLocatorBuilder builder) {
        return builder.routes()
                // ==================== PUBLIC ENDPOINTS - AUTH SERVICE ====================
                .route("auth-login", r -> r.path("/api/auth/login")
                        .and().method("POST")
                        .filters(f -> f
                                .filter((GatewayFilter) filter)
                                .requestRateLimiter(config -> config
                                        .setRateLimiter(redisRateLimiterForPublicEndpoints)
                                        .setKeyResolver(exchange -> {
                                            String ip = Objects.requireNonNull(exchange.getRequest().getRemoteAddress()).getAddress().getHostAddress();
                                            return Mono.just("public-ip-" + ip);
                                        })
                                )
                                .circuitBreaker(config -> config
                                        .setName("authLoginCircuitBreaker")
                                        .setFallbackUri("forward:/fallback/auth-service")
                                )
                        )
                        .uri("http://localhost:5001"))

                .route("auth-register", r -> r.path("/api/auth/register")
                        .and().method("POST")
                        .filters(f -> f
                                .filter((GatewayFilter) filter)
                                .requestRateLimiter(config -> config
                                        .setRateLimiter(redisRateLimiterForPublicEndpoints)
                                        .setKeyResolver(exchange -> {
                                            String ip = Objects.requireNonNull(exchange.getRequest().getRemoteAddress()).getAddress().getHostAddress();
                                            return Mono.just("public-ip-" + ip);
                                        })
                                )
                                .circuitBreaker(config -> config
                                        .setName("authRegisterCircuitBreaker")
                                        .setFallbackUri("forward:/fallback/auth-service")
                                )
                        )
                        .uri("http://localhost:5001"))

                .route("auth-forgot-password", r -> r.path("/api/auth/forgot-password")
                        .and().method("POST")
                        .filters(f -> f
                                .filter((GatewayFilter) filter)
                                .requestRateLimiter(config -> config
                                        .setRateLimiter(redisRateLimiterForPublicEndpoints)
                                        .setKeyResolver(exchange -> {
                                            String ip = Objects.requireNonNull(exchange.getRequest().getRemoteAddress()).getAddress().getHostAddress();
                                            return Mono.just("public-ip-" + ip);
                                        })
                                )
                                .circuitBreaker(config -> config
                                        .setName("authForgotPasswordCircuitBreaker")
                                        .setFallbackUri("forward:/fallback/auth-service")
                                )
                        )
                        .uri("http://localhost:5001"))

                .route("auth-reset-password", r -> r.path("/api/auth/reset-password")
                        .and().method("POST")
                        .filters(f -> f
                                .filter((GatewayFilter) filter)
                                .requestRateLimiter(config -> config
                                        .setRateLimiter(redisRateLimiterForPublicEndpoints)
                                        .setKeyResolver(exchange -> {
                                            String ip = Objects.requireNonNull(exchange.getRequest().getRemoteAddress()).getAddress().getHostAddress();
                                            return Mono.just("public-ip-" + ip);
                                        })
                                )
                                .circuitBreaker(config -> config
                                        .setName("authResetPasswordCircuitBreaker")
                                        .setFallbackUri("forward:/fallback/auth-service")
                                )
                        )
                        .uri("http://localhost:5001"))

                .route("auth-validate-token", r -> r.path("/api/auth/validate-token")
                        .and().method("GET")
                        .filters(f -> f
                                .filter((GatewayFilter) filter)
                                .requestRateLimiter(config -> config
                                        .setRateLimiter(redisRateLimiterForPublicEndpoints)
                                        .setKeyResolver(exchange -> {
                                            String ip = Objects.requireNonNull(exchange.getRequest().getRemoteAddress()).getAddress().getHostAddress();
                                            return Mono.just("public-ip-" + ip);
                                        })
                                )
                                .circuitBreaker(config -> config
                                        .setName("authValidateTokenCircuitBreaker")
                                        .setFallbackUri("forward:/fallback/auth-service")
                                )
                        )
                        .uri("http://localhost:5001"))

                // ==================== PUBLIC ENDPOINTS - HARMONIA SERVICE ====================
                .route("main-slider-books", r -> r.path("/api/slider/Books")
                        .and().method("GET")
                        .filters(f -> f
                                .filter((GatewayFilter) filter)
                                .requestRateLimiter(config -> config
                                        .setRateLimiter(redisRateLimiterForPublicEndpoints)
                                        .setKeyResolver(exchange -> {
                                            String ip = Objects.requireNonNull(exchange.getRequest().getRemoteAddress()).getAddress().getHostAddress();
                                            return Mono.just("public-ip-" + ip);
                                        })
                                )
                                .circuitBreaker(config -> config
                                        .setName("sliderBooksCircuitBreaker")
                                        .setFallbackUri("forward:/fallback/main-service")
                                )
                        )
                        .uri("http://localhost:5002"))

                .route("main-slider-instructor", r -> r.path("/api/slider/instructor")
                        .and().method("GET")
                        .filters(f -> f
                                .filter((GatewayFilter) filter)
                                .requestRateLimiter(config -> config
                                        .setRateLimiter(redisRateLimiterForPublicEndpoints)
                                        .setKeyResolver(exchange -> {
                                            String ip = Objects.requireNonNull(exchange.getRequest().getRemoteAddress()).getAddress().getHostAddress();
                                            return Mono.just("public-ip-" + ip);
                                        })
                                )
                                .circuitBreaker(config -> config
                                        .setName("sliderInstructorCircuitBreaker")
                                        .setFallbackUri("forward:/fallback/main-service")
                                )
                        )
                        .uri("http://localhost:5002"))

                .route("main-slider-instruments", r -> r.path("/api/slider/instruments")
                        .and().method("GET")
                        .filters(f -> f
                                .filter((GatewayFilter) filter)
                                .requestRateLimiter(config -> config
                                        .setRateLimiter(redisRateLimiterForPublicEndpoints)
                                        .setKeyResolver(exchange -> {
                                            String ip = Objects.requireNonNull(exchange.getRequest().getRemoteAddress()).getAddress().getHostAddress();
                                            return Mono.just("public-ip-" + ip);
                                        })
                                )
                                .circuitBreaker(config -> config
                                        .setName("sliderInstrumentsCircuitBreaker")
                                        .setFallbackUri("forward:/fallback/main-service")
                                )
                        )
                        .uri("http://localhost:5002"))

                .route("main-slider-trendCourses", r -> r.path("/api/slider/trendCourses")
                        .and().method("GET")
                        .filters(f -> f
                                .filter((GatewayFilter) filter)
                                .requestRateLimiter(config -> config
                                        .setRateLimiter(redisRateLimiterForPublicEndpoints)
                                        .setKeyResolver(exchange -> {
                                            String ip = Objects.requireNonNull(exchange.getRequest().getRemoteAddress()).getAddress().getHostAddress();
                                            return Mono.just("public-ip-" + ip);
                                        })
                                )
                                .circuitBreaker(config -> config
                                        .setName("sliderTrendCoursesCircuitBreaker")
                                        .setFallbackUri("forward:/fallback/main-service")
                                )
                        )
                        .uri("http://localhost:5002"))

                .route("main-product-search", r -> r.path("/api/product/{type}/{instrument_name}/{lowPrice}/{maxPrice}/{page}")
                        .and().method("GET")
                        .filters(f -> f
                                .filter((GatewayFilter) filter)
                                .requestRateLimiter(config -> config
                                        .setRateLimiter(redisRateLimiterForPublicEndpoints)
                                        .setKeyResolver(exchange -> {
                                            String ip = Objects.requireNonNull(exchange.getRequest().getRemoteAddress()).getAddress().getHostAddress();
                                            return Mono.just("public-ip-" + ip);
                                        })
                                )
                                .circuitBreaker(config -> config
                                        .setName("productSearchCircuitBreaker")
                                        .setFallbackUri("forward:/fallback/main-service")
                                )
                        )
                        .uri("http://localhost:5002"))

                .route("main-course-forInstructors", r -> r.path("/api/course/forInstructors/{id}/{page}")
                        .and().method("GET")
                        .filters(f -> f
                                .filter((GatewayFilter) filter)
                                .requestRateLimiter(config -> config
                                        .setRateLimiter(redisRateLimiterForPublicEndpoints)
                                        .setKeyResolver(exchange -> {
                                            String ip = Objects.requireNonNull(exchange.getRequest().getRemoteAddress()).getAddress().getHostAddress();
                                            return Mono.just("public-ip-" + ip);
                                        })
                                )
                                .circuitBreaker(config -> config
                                        .setName("courseForInstructorsCircuitBreaker")
                                        .setFallbackUri("forward:/fallback/main-service")
                                )
                        )
                        .uri("http://localhost:5002"))

                .route("main-course-instructors", r -> r.path("/api/course/instructors/{id}/{page}")
                        .and().method("GET")
                        .filters(f -> f
                                .filter((GatewayFilter) filter)
                                .requestRateLimiter(config -> config
                                        .setRateLimiter(redisRateLimiterForPublicEndpoints)
                                        .setKeyResolver(exchange -> {
                                            String ip = Objects.requireNonNull(exchange.getRequest().getRemoteAddress()).getAddress().getHostAddress();
                                            return Mono.just("public-ip-" + ip);
                                        })
                                )
                                .circuitBreaker(config -> config
                                        .setName("courseInstructorsCircuitBreaker")
                                        .setFallbackUri("forward:/fallback/main-service")
                                )
                        )
                        .uri("http://localhost:5002"))

                // ==================== PROTECTED ENDPOINTS - COURSE SERVICE ====================
                .route("harmonia-course-save", r -> r.path("/api/course/save/{courseId}")
                        .and().method("POST")
                        .filters(f -> f
                                .filter((GatewayFilter) filter)
                                .requestRateLimiter(config -> config
                                        .setRateLimiter(redisRateLimiterForUsers)
                                        .setKeyResolver(exchange -> {
                                            String userId = exchange.getRequest().getHeaders().getFirst("X-User-ID");
                                            return Mono.just("user-" + userId);
                                        })
                                )
                                .circuitBreaker(config -> config
                                        .setName("courseSaveCircuitBreaker")
                                        .setFallbackUri("forward:/fallback/main-service")
                                )
                        )
                        .uri("http://localhost:5002"))

                .route("harmonia-course-user-courses", r -> r.path("/api/course/user_course/{page}")
                        .and().method("GET")
                        .filters(f -> f
                                .filter((GatewayFilter) filter)
                                .requestRateLimiter(config -> config
                                        .setRateLimiter(redisRateLimiterForUsers)
                                        .setKeyResolver(exchange -> {
                                            String userId = exchange.getRequest().getHeaders().getFirst("X-User-ID");
                                            return Mono.just("user-" + userId);
                                        })
                                )
                                .circuitBreaker(config -> config
                                        .setName("userCoursesCircuitBreaker")
                                        .setFallbackUri("forward:/fallback/main-service")
                                )
                        )
                        .uri("http://localhost:5002"))

                .route("harmonia-course-finished-courses", r -> r.path("/api/course/user_course/finished/{page}")
                        .and().method("GET")
                        .filters(f -> f
                                .filter((GatewayFilter) filter)
                                .requestRateLimiter(config -> config
                                        .setRateLimiter(redisRateLimiterForUsers)
                                        .setKeyResolver(exchange -> {
                                            String userId = exchange.getRequest().getHeaders().getFirst("X-User-ID");
                                            return Mono.just("user-" + userId);
                                        })
                                )
                                .circuitBreaker(config -> config
                                        .setName("finishedCoursesCircuitBreaker")
                                        .setFallbackUri("forward:/fallback/main-service")
                                )
                        )
                        .uri("http://localhost:5002"))

                // ==================== PROTECTED ENDPOINTS - ORDER SERVICE ====================
                .route("harmonia-order-list", r -> r.path("/api/order/{userId}/{page}")
                        .and().method("GET")
                        .filters(f -> f
                                .filter((GatewayFilter) filter)
                                .requestRateLimiter(config -> config
                                        .setRateLimiter(redisRateLimiterForUsers)
                                        .setKeyResolver(exchange -> {
                                            String userId = exchange.getRequest().getHeaders().getFirst("X-User-ID");
                                            return Mono.just("user-" + userId);
                                        })
                                )
                                .circuitBreaker(config -> config
                                        .setName("orderListCircuitBreaker")
                                        .setFallbackUri("forward:/fallback/main-service")
                                )
                        )
                        .uri("http://localhost:5002"))

                .route("harmonia-order-delete", r -> r.path("/api/order/{orderId}")
                        .and().method("POST")
                        .filters(f -> f
                                .filter((GatewayFilter) filter)
                                .requestRateLimiter(config -> config
                                        .setRateLimiter(redisRateLimiterForUsers)
                                        .setKeyResolver(exchange -> {
                                            String userId = exchange.getRequest().getHeaders().getFirst("X-User-ID");
                                            return Mono.just("user-" + userId);
                                        })
                                )
                                .circuitBreaker(config -> config
                                        .setName("orderDeleteCircuitBreaker")
                                        .setFallbackUri("forward:/fallback/main-service")
                                )
                        )
                        .uri("http://localhost:5002"))

                .route("harmonia-order-save", r -> r.path("/api/order/save")
                        .and().method("POST")
                        .filters(f -> f
                                .filter((GatewayFilter) filter)
                                .requestRateLimiter(config -> config
                                        .setRateLimiter(redisRateLimiterForUsers)
                                        .setKeyResolver(exchange -> {
                                            String userId = exchange.getRequest().getHeaders().getFirst("X-User-ID");
                                            return Mono.just("user-" + userId);
                                        })
                                )
                                .circuitBreaker(config -> config
                                        .setName("orderSaveCircuitBreaker")
                                        .setFallbackUri("forward:/fallback/main-service")
                                )
                        )
                        .uri("http://localhost:5002"))

                .route("harmonia-order-bulk-save", r -> r.path("/api/order/save/bulk")
                        .and().method("POST")
                        .filters(f -> f
                                .filter((GatewayFilter) filter)
                                .requestRateLimiter(config -> config
                                        .setRateLimiter(redisRateLimiterForUsers)
                                        .setKeyResolver(exchange -> {
                                            String userId = exchange.getRequest().getHeaders().getFirst("X-User-ID");
                                            return Mono.just("user-" + userId);
                                        })
                                )
                                .circuitBreaker(config -> config
                                        .setName("orderBulkSaveCircuitBreaker")
                                        .setFallbackUri("forward:/fallback/main-service")
                                )
                        )
                        .uri("http://localhost:5002"))

                // ==================== PROTECTED ENDPOINTS - USER PROFILE SERVICE ====================
                .route("harmonia-user-profile", r -> r.path("/api/user_profile")
                        .and().method("GET")
                        .filters(f -> f
                                .filter((GatewayFilter) filter)
                                .requestRateLimiter(config -> config
                                        .setRateLimiter(redisRateLimiterForUsers)
                                        .setKeyResolver(exchange -> {
                                            String userId = exchange.getRequest().getHeaders().getFirst("X-User-ID");
                                            return Mono.just("user-" + userId);
                                        })
                                )
                                .circuitBreaker(config -> config
                                        .setName("userProfileCircuitBreaker")
                                        .setFallbackUri("forward:/fallback/main-service")
                                )
                        )
                        .uri("http://localhost:5002"))

                .route("harmonia-user-profile-save", r -> r.path("/api/user_profile/save")
                        .and().method("POST")
                        .filters(f -> f
                                .filter((GatewayFilter) filter)
                                .requestRateLimiter(config -> config
                                        .setRateLimiter(redisRateLimiterForUsers)
                                        .setKeyResolver(exchange -> {
                                            String userId = exchange.getRequest().getHeaders().getFirst("X-User-ID");
                                            return Mono.just("user-" + userId);
                                        })
                                )
                                .circuitBreaker(config -> config
                                        .setName("userProfileSaveCircuitBreaker")
                                        .setFallbackUri("forward:/fallback/main-service")
                                )
                        )
                        .uri("http://localhost:5002"))

                .route("harmonia-user-profile-existed", r -> r.path("/api/user_profile/existed")
                        .and().method("GET")
                        .filters(f -> f
                                .filter((GatewayFilter) filter)
                                .requestRateLimiter(config -> config
                                        .setRateLimiter(redisRateLimiterForUsers)
                                        .setKeyResolver(exchange -> {
                                            String userId = exchange.getRequest().getHeaders().getFirst("X-User-ID");
                                            return Mono.just("user-" + userId);
                                        })
                                )
                                .circuitBreaker(config -> config
                                        .setName("userProfileExistedCircuitBreaker")
                                        .setFallbackUri("forward:/fallback/main-service")
                                )
                        )
                        .uri("http://localhost:5002"))

                .route("harmonia-add-to-card", r -> r.path("/api/cart/add")
                        .and().method("POST")
                        .filters(f -> f
                                .filter((GatewayFilter) filter)
                                .requestRateLimiter(config -> config
                                        .setRateLimiter(redisRateLimiterForUsers)
                                        .setKeyResolver(exchange -> {
                                            String userId = exchange.getRequest().getHeaders().getFirst("X-User-ID");
                                            return Mono.just("user-" + userId);
                                        })
                                )
                                .circuitBreaker(config -> config
                                        .setName("userAddToCardCircuitBreaker")
                                        .setFallbackUri("forward:/fallback/main-service")
                                )
                        )
                        .uri("http://localhost:5002"))

                .route("harmonia-delete-from-card", r -> r.path("/api/cart/remove/{productId}")
                        .and().method("DELETE")
                        .filters(f -> f
                                .filter((GatewayFilter) filter)
                                .requestRateLimiter(config -> config
                                        .setRateLimiter(redisRateLimiterForUsers)
                                        .setKeyResolver(exchange -> {
                                            String userId = exchange.getRequest().getHeaders().getFirst("X-User-ID");
                                            return Mono.just("user-" + userId);
                                        })
                                )
                                .circuitBreaker(config -> config
                                        .setName("userDeleteFromCardCircuitBreaker")
                                        .setFallbackUri("forward:/fallback/main-service")
                                )
                        )
                        .uri("http://localhost:5002"))

                .route("harmonia-get-from-card", r -> r.path("/api/cart/user")
                        .and().method("GET")
                        .filters(f -> f
                                .filter((GatewayFilter) filter)
                                .requestRateLimiter(config -> config
                                        .setRateLimiter(redisRateLimiterForUsers)
                                        .setKeyResolver(exchange -> {
                                            String userId = exchange.getRequest().getHeaders().getFirst("X-User-ID");
                                            return Mono.just("user-" + userId);
                                        })
                                )
                                .circuitBreaker(config -> config
                                        .setName("userGetFromCardCircuitBreaker")
                                        .setFallbackUri("forward:/fallback/main-service")
                                )
                        )
                        .uri("http://localhost:5002"))

                .route("harmonia-clear-card", r -> r.path("/api/cart/clear")
                        .and().method("DELETE")
                        .filters(f -> f
                                .filter((GatewayFilter) filter)
                                .requestRateLimiter(config -> config
                                        .setRateLimiter(redisRateLimiterForUsers)
                                        .setKeyResolver(exchange -> {
                                            String userId = exchange.getRequest().getHeaders().getFirst("X-User-ID");
                                            return Mono.just("user-" + userId);
                                        })
                                )
                                .circuitBreaker(config -> config
                                        .setName("userClearCardCircuitBreaker")
                                        .setFallbackUri("forward:/fallback/main-service")
                                )
                        )
                        .uri("http://localhost:5002"))

                .route("harmonia-update-card", r -> r.path("/api/cart/update/{productId}")
                        .and().method("PUT")
                        .filters(f -> f
                                .filter((GatewayFilter) filter)
                                .requestRateLimiter(config -> config
                                        .setRateLimiter(redisRateLimiterForUsers)
                                        .setKeyResolver(exchange -> {
                                            String userId = exchange.getRequest().getHeaders().getFirst("X-User-ID");
                                            return Mono.just("user-" + userId);
                                        })
                                )
                                .circuitBreaker(config -> config
                                        .setName("userUpdateCardCircuitBreaker")
                                        .setFallbackUri("forward:/fallback/main-service")
                                )
                        )
                        .uri("http://localhost:5002"))

                .route("harmonia-clear-cache", r -> r.path("/api/cache/clear-all")
                        .and().method("POST")
                        .filters(f -> f
                                .filter((GatewayFilter) filter)
                                .requestRateLimiter(config -> config
                                        .setRateLimiter(redisRateLimiterForUsers)
                                        .setKeyResolver(exchange -> {
                                            String userId = exchange.getRequest().getHeaders().getFirst("X-User-ID");
                                            return Mono.just("user-" + userId);
                                        })
                                )
                                .circuitBreaker(config -> config
                                        .setName("clearCacheCircuitBreaker")
                                        .setFallbackUri("forward:/fallback/main-service")
                                )
                        )
                        .uri("http://localhost:5002"))

                .route("harmonia-clear-with-name-cache", r -> r.path("/api/cache/clear/{cacheName}")
                        .and().method("POST")
                        .filters(f -> f
                                .filter((GatewayFilter) filter)
                                .requestRateLimiter(config -> config
                                        .setRateLimiter(redisRateLimiterForUsers)
                                        .setKeyResolver(exchange -> {
                                            String userId = exchange.getRequest().getHeaders().getFirst("X-User-ID");
                                            return Mono.just("user-" + userId);
                                        })
                                )
                                .circuitBreaker(config -> config
                                        .setName("clearCacheWithNameCircuitBreaker")
                                        .setFallbackUri("forward:/fallback/main-service")
                                )
                        )
                        .uri("http://localhost:5002"))

                .route("harmonia-comment-find", r -> r.path("/api/comment/find")
                        .and().method("GET")
                        .filters(f -> f
                                .filter((GatewayFilter) filter)
                                .requestRateLimiter(config -> config
                                        .setRateLimiter(redisRateLimiterForUsers)
                                        .setKeyResolver(exchange -> {
                                            String userId = exchange.getRequest().getHeaders().getFirst("X-User-ID");
                                            return Mono.just("user-" + userId);
                                        })
                                )
                                .circuitBreaker(config -> config
                                        .setName("findCommentCircuitBreaker")
                                        .setFallbackUri("forward:/fallback/main-service")
                                )
                        )
                        .uri("http://localhost:5002"))

                .route("harmonia-comment-save", r -> r.path("/api/comment/save")
                        .and().method("POST")
                        .filters(f -> f
                                .filter((GatewayFilter) filter)
                                .requestRateLimiter(config -> config
                                        .setRateLimiter(redisRateLimiterForUsers)
                                        .setKeyResolver(exchange -> {
                                            String userId = exchange.getRequest().getHeaders().getFirst("X-User-ID");
                                            return Mono.just("user-" + userId);
                                        })
                                )
                                .circuitBreaker(config -> config
                                        .setName("saveCommentCircuitBreaker")
                                        .setFallbackUri("forward:/fallback/main-service")
                                )
                        )
                        .uri("http://localhost:5002"))

                .build();
    }
}
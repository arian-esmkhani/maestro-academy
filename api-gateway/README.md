# API Gateway - Harmonia Gateway Service

API Gateway is the central entry point for the Harmonia ecosystem. It handles authentication, routing, rate limiting, circuit breaking, and request filtering for all downstream microservices (AuthService, Main_Microservice, Admin_Microservice).

## Tech Stack

- **Java 21** with **Spring Boot**
- **Spring Cloud Gateway** (Reactive routing)
- **Spring Security** (CSRF disabled, permitAll)
- **Redis** (Rate limiting)
- **JWT** (Token validation via JJWT)
- **Resilience4j** (Circuit breakers)
- **Lombok**, **Jakarta Validation**

## Key Features

### 1. Authentication & Authorization Filter
- **`AuthenticationFilter.java`**: Custom `GatewayFilter` that validates JWT tokens from HttpOnly cookies.
- **Public vs Secured Routes**: Configurable via `RouterValidator` (list of open endpoints).
- **Token Validation**: Delegates to `JwtUtil` for structure, signature, expiry, issuer, and audience checks.
- **User Propagation**: Extracts `userId` from token and forwards it as `X-User-ID` header to downstream services.
- **Gateway Key**: Adds `X-Gateway-Key` header to all requests for internal service authentication.

### 2. Dynamic Routing
- Routes defined programmatically in `GatewayConfig.java`.
- Supports multiple downstream services:
  - **Auth Service** (`localhost:5001`): Login, register, password reset.
  - **Main Service** (`localhost:5002`): Courses, products, cart, orders, profiles.
- Path-based routing with method constraints (GET, POST, PUT, DELETE).

### 3. Rate Limiting (Redis-based)
- **`RateLimiterConfig.java`** defines three limiters:
  - `redisRateLimiterForUsers`: 15 requests/sec (burst 40) – for authenticated user actions.
  - `redisRateLimiterForPublicEndpoints`: 50 requests/sec (burst 100) – for public sliders, search.
  - `redisRateLimiterForSensitiveEndpoints`: 3 requests/sec (burst 10) – reserved for future admin endpoints.
- Key resolvers use **IP address** for public endpoints and **X-User-ID** for authenticated routes.

### 4. Circuit Breakers (Resilience4j)
- Each route has a dedicated circuit breaker with fallback URIs:
  - `forward:/fallback/auth-service`
  - `forward:/fallback/main-service`
- Prevents cascading failures when downstream services are unavailable.

### 5. JWT Validation (`JwtUtil.java`)
- **HMAC-SHA256** signing with configurable secret key.
- Validates:
  - Token structure (header.payload.signature)
  - Expiration (`exp` claim)
  - Issuer (`iss` claim)
  - Audience (`aud` claim)
- Detailed logging for debugging and security auditing.

### 6. Security Configuration
- **`SecurityConfig.java`**: Disables CSRF, permits all requests (gateway handles auth).
- **Authentication Filter**: Runs before routing, redirects unauthenticated users to frontend login.

### 7. Fallback Handling
- **`FallbackController.java`**: Provides graceful degradation.
- Returns HTTP 503 with user-friendly messages when services are down.

## Project Structure
APIGateway/
├── config/
│ ├── AuthenticationFilter.java # JWT validation & user propagation
│ ├── GatewayConfig.java # Route definitions
│ ├── RateLimiterConfig.java # Redis rate limiter beans
│ ├── RouterValidator.java # Public vs secured endpoint list
│ └── SecurityConfig.java # Spring Security (permitAll)
├── controller/
│ └── FallbackController.java # Circuit breaker fallbacks
├── util/
│ └── JwtUtil.java # JWT parsing & validation
└── resources/
└── application.properties # Gateway port, JWT config, Redis
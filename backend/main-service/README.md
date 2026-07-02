# MaestroAcademy Main_Microservice

Harmonia is a comprehensive e-learning and e-commerce backend platform for a music education and instrument store. It manages users, courses, shopping carts, orders, product filtering, and caching, with a focus on performance and security.

## Tech Stack

- **Java 21** with **Spring Boot**
- **Spring Security** (Custom Gateway Filter)
- **Spring Data JPA** (MySQL)
- **Spring Data MongoDB** (Course Comments)
- **Spring Cache** with **Redis**
- **Hibernate** & **Native Queries** (Custom Repositories)
- **Maven** (Build Tool)

## Key Features

### 1. Security
- **Gateway Security Filter** (`GatewaySecurityFilter.java`): Blocks direct access to APIs by validating a custom `X-Gateway-Key` header.
- User identification via `X-User-ID` header for all user-specific endpoints.

### 2. Caching Strategy (Redis)
- **`CacheConfig.java`**:
  - Default TTL: 2 hours.
  - `user` cache: 20 minutes (user-specific data like profile, orders, courses).
  - `static` cache: 3 hours (sliders, comments, static content).
- **`RedisConfig.java`**: Configures `RedisTemplate` with JSON serialization.
- **`CacheService.java`**: Allows manual cache eviction by name or globally.

### 3. Core Modules

#### User Profile
- Fetch, save, and check existence of user profiles (`UserProfileController`, `ProfileService`).

#### Course Management
- Browse instructors by instrument.
- View instructor-specific courses.
- Enroll in courses.
- View user's active and finished courses with pagination (`CourseController`, `CourseService`).
- Custom JPQL/native queries in `JpaCourseRepo`.

#### Product Filtering
- Unified product search across `Books` and `InstrumentsShop` with price range, instrument name, and keyword search.
- Pagination and dynamic discount calculation (`ProductController`, `JpaProductsRepo`).

#### Shopping Cart (Redis-based)
- Add, remove, update quantity, and clear cart items.
- Cart data stored as JSON in Redis with 2-hour expiry (`CartServiceImpl`).

#### Order Management
- Save single or bulk orders.
- View paginated order history with status (Preparing, Ready, Delivered).
- Soft delete orders (`OrderServiceImpl`).

#### Comments (MongoDB)
- Save and retrieve latest approved course comments.
- Cached under `static` cache.

#### Sliders / Homepage Data
- Fetch top 10 books, instruments, instructors, and trending courses for homepage sliders.
- All slider endpoints are cached (`SliderService`).

### 4. Database Access Patterns
- **JPA Repositories** for standard CRUD.
- **Custom `*Repo` interfaces** (e.g., `CourseRepo`, `ProductsRepo`, `SliderRepo`) with **JPQL** and **native SQL** for complex queries.
- Separation of `Repository` (JPA) and `*Repo` (custom query) patterns.

### 5. Error Handling & API Responses
- Standard `ApiResponse<T>` wrapper for all responses (`success`, `message`, `data`).
- Consistent HTTP status codes (200, 404, 500).
- Validation using Jakarta Bean Validation (`@Valid`, `@Min`, `@Max`).

## Service Structure
Harmonia/
├── config/ # Cache, Redis, Security Filter
├── controller/ # REST endpoints
├── service/ # Business logic & caching annotations
├── repository/ # JPA + custom query repositories
├── model/ # JPA/MongoDB entities
├── dto/ # Data Transfer Objects
└── HarmoniaApplication.java


## API Endpoints Overview

| Module | Method | Endpoint | Description |
|--------|--------|----------|-------------|
| Cart | POST | `/api/cart/add` | Add item to cart |
| Cart | DELETE | `/api/cart/remove/{productId}` | Remove item |
| Cart | GET | `/api/cart/user` | Get user cart |
| Course | GET | `/api/course/forInstructors/{id}/{page}` | Courses by instructor |
| Course | GET | `/api/course/user_course/{page}` | User's active courses |
| Order | GET | `/api/order/{page}` | User orders |
| Product | GET | `/api/product/{type}/{instrument}/{low}/{high}/{page}` | Filter products |
| Slider | GET | `/api/slider/Books` | Homepage book slider |
| Cache | POST | `/api/cache/clear-all` | Clear all Redis caches |
| Comment | POST | `/api/comment/save` | Add course comment |

## Security Headers

All protected endpoints expect:
- `X-Gateway-Key`: API gateway secret key.
- `X-User-ID`: Current user identifier.

## Running the Application

1. **Prerequisites**: Java 17, Redis, MySQL/PostgreSQL, MongoDB.
2. **Configure** `application.properties` with database and Redis connections.
3. **Set** `gateway.secret.key` in environment or properties.
4. **Build**:
   ```bash
   mvn clean package

## Caching Notes

    Use @CacheEvict to invalidate caches when data changes (e.g., new order → evict user orders cache).

    Manual eviction available via CacheController (admin only - secure appropriately in production).

    Slider data cached for 3 hours; user data for 20 minutes.


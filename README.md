# MaestroAcademy - Music Education & Instrument Store Platform

A comprehensive platform for music institutes — enabling product sales, course registration, and order management through a centralized system. Secured with JWT-based authentication and API Gateway architecture for role-based access control (Admin, Instructor, Student).

## How to run
`docker-compose build`

`docker-compose up -d`

`docker-compose logs -f`

## Architecture Overview
<img src="./ar.png" width="800" alt="Architecture">

## Tech Stack (Overall)

- **Java 21** with Spring Boot 3.x
- **Spring Cloud Gateway** (API Gateway)
- **Spring Security** (Authentication)
- **Spring Data JPA** (MySQL)
- **Spring Data MongoDB** (User/Coach profiles)
- **Spring Cache** + **Redis** (Caching)
- **JWT** (Token-based auth)
- **Spring Mail** + **Thymeleaf** (Email templates)
- **Maven** (Build tool)
- **Next.js**
- **Tailwind**
- **TypeScript**
- **StoryBook**
- **Docker**

## 1. Backend Microservices

### 1.1 AuthService - Authentication & User Management

Standalone authentication service handling user registration, login, JWT issuance (HttpOnly cookie), password reset flows, and Redis-backed token management.

**Key Features:**
- JWT as HttpOnly cookie (XSS protection)
- Redis bidirectional token storage for password reset
- Async HTML email with Thymeleaf templates
- BCrypt password encoding
- Gateway security filter (`X-Gateway-Key` validation)

**Endpoints:**
| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | `/api/auth/register` | Create new user |
| POST | `/api/auth/login` | Login → JWT cookie |
| POST | `/api/auth/forgot-password` | Request reset link |
| POST | `/api/auth/reset-password` | Reset password |
| GET | `/api/auth/validate-token` | Check reset token validity |

**Port:** `5001`

---

### 1.2 Main_Microservice - Core Business Logic

Handles all user-facing features: courses, products, shopping cart, orders, user profiles, comments, sliders, and Redis caching.

**Key Features:**
- **Course Management**: Browse instructors, enroll in courses, track active/finished courses
- **Product Filtering**: Unified search across books & instruments with price range, instrument name, pagination
- **Shopping Cart**: Redis-based cart with add/remove/update/clear operations
- **Order Management**: Single/bulk order creation, soft delete, status tracking (Preparing, Ready, Delivered)
- **User Profile**: Fetch, save, and check existence
- **Comments**: MongoDB-based course comments with caching
- **Sliders**: Homepage data (top books, instruments, instructors, trending courses)
- **Caching Strategy**: Redis with TTL (user: 20min, static: 3h, default: 2h)

**Endpoints (partial):**
| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/slider/Books` | Homepage book slider |
| GET | `/api/product/{type}/{instrument}/{low}/{high}/{page}` | Filter products |
| POST | `/api/cart/add` | Add to cart |
| GET | `/api/cart/user` | Get user cart |
| GET | `/api/course/user_course/{page}` | User's active courses |
| POST | `/api/order/save` | Create order |
| GET | `/api/user_profile` | Get user profile |
| POST | `/api/comment/save` | Add course comment |
| POST | `/api/cache/clear-all` | Clear all Redis caches |

**Port:** `5002`

---

### 1.3 Admin_Microservice - Administrative Operations

Dedicated admin service for managing courses, instructors, instruments, books, and shop products with soft-delete and restore capabilities.

**Key Features:**
- **Soft Delete Pattern**: All entities support `deletedAt` timestamp
- **Restore Endpoints**: `/return/{id}` to undo deletion
- **CRUD with Validation**: `@Valid` DTOs for all write operations
- **Entity Management**:
  - Courses (title, description, focus, class time, price)
  - Instructors (name, bio, image, instrument assignment, slider visibility)
  - Products (Books & InstrumentsShop)
  - Instrument catalog

**Endpoints:**
| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | `/api/course/save` | Create/update course |
| DELETE | `/api/course/delete/{id}` | Soft delete course |
| POST | `/api/course/return/{id}` | Restore course |
| POST | `/api/instructor/save` | Create/update instructor |
| POST | `/api/product/book/save` | Save book |
| POST | `/api/product/instrument-shop/save` | Save shop product |

**Port:** `5003` (assumed, configurable)

---

## 2. API Gateway - Central Entry Point

Spring Cloud Gateway that routes all client requests to appropriate microservices with authentication, rate limiting, and circuit breaking.

**Key Features:**
- **JWT Authentication Filter**: Validates HttpOnly cookie token, adds `X-User-ID` header
- **Public Route Detection**: Configured via `RouterValidator` (login, register, sliders, search)
- **Rate Limiting** (Redis):
  - Users: 15 req/sec (burst 40)
  - Public endpoints: 50 req/sec (burst 100)
  - Sensitive endpoints: 3 req/sec (burst 10)
- **Circuit Breakers** (Resilience4j): Fallback to `/fallback/auth-service` or `/fallback/main-service`
- **Gateway Key Propagation**: Adds `X-Gateway-Key` header to all downstream requests

**Routing:**
| Path Prefix | Target Service | Port |
|-------------|----------------|------|
| `/api/auth/**` | AuthService | 5001 |
| `/api/**` | Main_Microservice | 5002 |
| `/api/admin/**` | Admin_Microservice (via Main or direct) | 5003 |

**Port:** `8080`

---

## 3. Frontend - Next.js Application

Modern React-based frontend built with Next.js (App Router), TypeScript, and Tailwind CSS.

**Tech Stack:**
- **Next.js 14+** (App Router)
- **TypeScript** for type safety
- **Tailwind CSS** for styling
- **Axios** for API calls
- **Nexus** (if applicable – for backend schema generation)

**Key Features:**
- Responsive design for desktop/mobile
- User authentication (login/register via gateway)
- Course browsing and enrollment
- Product search and filtering
- Shopping cart management
- Order history
- User profile management
- Admin dashboard (CRUD for courses, instructors, products)
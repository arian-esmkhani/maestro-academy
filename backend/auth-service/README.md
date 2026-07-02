# AuthService - Authentication & User Management Microservice

AuthService is a standalone authentication microservice for the Harmonia ecosystem. It handles user registration, login, JWT-based authentication, password reset flows, and Redis-backed token management.

## Tech Stack

- **Java 21** with **Spring Boot**
- **Spring Security** (BCrypt password encoding)
- **Spring Data JPA** (MySQL for user storage)
- **Spring Mail** + **Thymeleaf** (HTML email templates)
- **Redis** (Token storage and caching)
- **JJWT** (JWT generation)
- **Lombok**, **Jakarta Validation**

## Key Features

### 1. Authentication & Authorization
- **Login** (`/api/auth/login`): Validates credentials and issues a JWT token.
- **JWT as HttpOnly Cookie**: Token stored in secure, HttpOnly cookie to prevent XSS attacks.
- **Remember Me**: Optional 30-day token expiry vs default 2-hour session.
- **Registration** (`/api/auth/register`): Creates new user with unique username/email, BCrypt-hashed password, and `CUSTOMER` role.

### 2. Password Reset Flow (Secure & Async)
- **Forgot Password** (`/api/auth/forgot-password`): Generates a UUID token and stores it in Redis with 10-minute expiry.
- **Async Email Delivery**: HTML email with reset link sent via `EmailService` (non-blocking).
- **Reset Password** (`/api/auth/reset-password`): Validates token, updates password, and sends confirmation email.
- **Validate Token** (`/api/auth/validate-token`): Checks token validity without resetting.

### 3. Redis-Based Token Management (`RedisTokenService`)
- **Bidirectional Indexing**: Stores both `token -> userId` and `userId -> token` for O(1) lookups.
- **Automatic Expiry**: Tokens expire after 10 minutes (configurable).
- **Atomic Cleanup**: Deleting by userId removes both entries automatically.
- Used exclusively for password reset tokens (not JWT storage).

### 4. Security Hardening
- **Gateway Security Filter**: Blocks direct access unless `X-Gateway-Key` header matches configured secret.
- **BCrypt Password Encoder**: No plain-text passwords stored.
- **JWT with Claims**: Includes user ID, role, issuer, audience, and expiration.
- **CSRF Disabled**: Since JWT is cookie-based and API is stateless.
- **PermitAll Endpoints**: All auth endpoints are public (no pre-authentication required).

### 5. Email Service (Async & HTML)
- **Thymeleaf Templates**: `reset.html` and `changed.html` for rich email content.
- **Async Processing**: Email sending does not block the main request thread.
- **Configurable Gateway URL**: Reset links point to API gateway, not directly to AuthService.

## Project Structure
AuthService/
├── config/
│ ├── AsyncConfig.java # Enables @Async
│ ├── GatewaySecurityFilter.java # X-Gateway-Key validation
│ ├── RedisConfig.java # Redis connection + CacheManager
│ └── SecurityConfig.java # Spring Security (permitAll)
├── controller/
│ ├── AuthController.java # Login / Register
│ └── PasswordResetController.java # Forgot / Reset password
├── service/
│ ├── AuthService.java # Core auth logic
│ ├── UserService.java / Impl # User lookup & password reset
│ ├── RedisTokenService.java / Impl # Redis-backed token store
│ ├── EmailService.java / Impl # Async email sender
│ └── CustomRole.java # Role enum (CUSTOMER)
├── repository/
│ └── UserRepository.java # JPA for User entity
├── model/
│ └── User.java # JPA entity (id, username, password, email, role)
├── dto/ # Request/Response DTOs
├── util/
│ └── JwtUtil.java # JWT generation
└── resources/
└── templates/email/
├── reset.html # Password reset email template
└── changed.html # Password changed confirmation


## API Endpoints

| Method | Endpoint | Description | Auth Required |
|--------|----------|-------------|---------------|
| POST | `/api/auth/register` | Create new user account | No |
| POST | `/api/auth/login` | Authenticate, get JWT cookie | No |
| POST | `/api/auth/forgot-password` | Request password reset email | No |
| POST | `/api/auth/reset-password` | Reset password using token | No |
| GET | `/api/auth/validate-token` | Check if reset token is valid | No |


## Security Headers

X-Gateway-Key: <your-gateway-secret-key>


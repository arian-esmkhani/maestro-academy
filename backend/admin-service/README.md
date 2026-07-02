# Harmonia Admin_Microservice

Harmonia Admin_Microservice is a dedicated backend service for administrative operations in the Harmonia music education and instrument store platform. It manages courses, instructors, instruments, books, and shop products with soft-delete and restore capabilities.

## Tech Stack

- **Java 21** with **Spring Boot**
- **Spring Data JPA** (MySQL)
- **Hibernate** (Entity mappings)
- **Lombok** (Boilerplate reduction)
- **Jakarta Validation** (Request validation)
- **Maven** (Build Tool)

## Key Features

### 1. Soft Delete & Restore Pattern
- All entities (`Course`, `Instructor`, `Instrument`, `Books`, `InstrumentsShop`) support soft deletion via `deletedAt` timestamp.
- Dedicated restore endpoints (`/return/{id}`) to undo soft deletion.
- Deleted entities are retained in the database but filtered from frontend queries if needed.

### 2. CRUD with Validation
- Full create, read (implicit via repositories), update, and delete/restore operations.
- Request validation using `@Valid` and DTOs (`SaveCourseDto`, `SaveInstructorDto`, `SaveBookDto`, `SaveInstrumentShopDto`).

### 3. Separate Entity Management
- **Course Management** (`CourseController`, `CourseService`, `CourseRepository`): Title, description, focus, class time, instrument name, price.
- **Instructor Management** (`InstructorController`, `InstructorService`, `InstructorRepository`): Name, bio, image, assignable instruments, slider visibility.
- **Product Management** (`ProductController`, `ProductService`): Handles both `Books` and `InstrumentsShop` entities.
- **Instrument Catalog** (`InstrumentRepository`, `Instrument`): Standalone instrument list for instructors.

### 4. Admin-Oriented Endpoints
- All endpoints are prefixed with `/api/course`, `/api/instructor`, or `/api/product`.
- No user authentication/authorization logic in this microservice — assumes gateway-level security.

### 5. Standardized API Responses
- All responses wrapped in `ApiResponse<T>` with `success`, `message`, and `data` fields.
- Consistent error handling with `try-catch` blocks returning `500` status and exception message.

## Project Structure
admin/
├── controller/ # REST endpoints (Course, Instructor, Product)
├── service/ # Business logic & transaction management
├── repository/ # JPA repositories for each entity
├── model/ # JPA entities (Course, Instructor, Books, InstrumentsShop, Instrument)
├── Dto/ # Data Transfer Objects (SaveCourseDto, etc.)
└── HarmoniaAdminApplication.java
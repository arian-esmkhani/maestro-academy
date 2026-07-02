package admin.controller;

import admin.Dto.ApiResponse;
import admin.Dto.SaveBookDto;
import admin.Dto.SaveInstrumentShopDto;
import admin.service.ProductService;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/product")
@RequiredArgsConstructor
public class ProductController {

    private final ProductService productService;

    // Book Endpoints
    @PostMapping("/book/save")
    public ResponseEntity<ApiResponse<Void>> saveBook(@RequestBody @Valid SaveBookDto saveBookDto) {
        try {
            productService.saveBook(saveBookDto);
            return ResponseEntity.ok(
                    new ApiResponse<>(
                            true,
                            "Book saved successfully",
                            null
                    )
            );
        } catch (Exception e) {
            return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR)
                    .body(new ApiResponse<>(
                            false,
                            "Error saving book: " + e.getMessage(),
                            null
                    ));
        }
    }

    @PostMapping("/book/delete/{bookId}")
    public ResponseEntity<ApiResponse<Void>> deleteBook(@PathVariable Long bookId) {
        try {
            productService.deleteBook(bookId);
            return ResponseEntity.ok(
                    new ApiResponse<>(
                            true,
                            "Book deleted successfully",
                            null
                    )
            );
        } catch (Exception e) {
            return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR)
                    .body(new ApiResponse<>(
                            false,
                            "Error deleting book: " + e.getMessage(),
                            null
                    ));
        }
    }

    @PutMapping("/book/update/{bookId}")
    public ResponseEntity<ApiResponse<Void>> updateBook(
            @RequestBody @Valid SaveBookDto saveBookDto,
            @PathVariable Long bookId) {
        try {
            productService.updateBook(saveBookDto, bookId);
            return ResponseEntity.ok(
                    new ApiResponse<>(
                            true,
                            "Book updated successfully",
                            null
                    )
            );
        } catch (Exception e) {
            return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR)
                    .body(new ApiResponse<>(
                            false,
                            "Error updating book: " + e.getMessage(),
                            null
                    ));
        }
    }

    @PostMapping("/book/return/{bookId}")
    public ResponseEntity<ApiResponse<Void>> returnBook(@PathVariable Long bookId) {
        try {
            productService.returnBook(bookId);
            return ResponseEntity.ok(
                    new ApiResponse<>(
                            true,
                            "Book restored successfully",
                            null
                    )
            );
        } catch (Exception e) {
            return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR)
                    .body(new ApiResponse<>(
                            false,
                            "Error restoring book: " + e.getMessage(),
                            null
                    ));
        }
    }

    // Instrument Shop Endpoints
    @PostMapping("/instrument/save")
    public ResponseEntity<ApiResponse<Void>> saveInstrument(@RequestBody @Valid SaveInstrumentShopDto saveInstrumentShopDto) {
        try {
            productService.saveInstrument(saveInstrumentShopDto);
            return ResponseEntity.ok(
                    new ApiResponse<>(
                            true,
                            "Instrument saved successfully",
                            null
                    )
            );
        } catch (Exception e) {
            return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR)
                    .body(new ApiResponse<>(
                            false,
                            "Error saving instrument: " + e.getMessage(),
                            null
                    ));
        }
    }

    @PostMapping("/instrument/delete/{instrumentId}")
    public ResponseEntity<ApiResponse<Void>> deleteInstrument(@PathVariable Long instrumentId) {
        try {
            productService.deleteInstrument(instrumentId);
            return ResponseEntity.ok(
                    new ApiResponse<>(
                            true,
                            "Instrument deleted successfully",
                            null
                    )
            );
        } catch (Exception e) {
            return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR)
                    .body(new ApiResponse<>(
                            false,
                            "Error deleting instrument: " + e.getMessage(),
                            null
                    ));
        }
    }

    @PutMapping("/instrument/update/{instrumentId}")
    public ResponseEntity<ApiResponse<Void>> updateInstrument(
            @RequestBody @Valid SaveInstrumentShopDto saveInstrumentShopDto,
            @PathVariable Long instrumentId) {
        try {
            productService.updateInstrument(saveInstrumentShopDto, instrumentId);
            return ResponseEntity.ok(
                    new ApiResponse<>(
                            true,
                            "Instrument updated successfully",
                            null
                    )
            );
        } catch (Exception e) {
            return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR)
                    .body(new ApiResponse<>(
                            false,
                            "Error updating instrument: " + e.getMessage(),
                            null
                    ));
        }
    }

    @PostMapping("/instrument/return/{instrumentId}")
    public ResponseEntity<ApiResponse<Void>> returnInstrument(@PathVariable Long instrumentId) {
        try {
            productService.returnInstrument(instrumentId);
            return ResponseEntity.ok(
                    new ApiResponse<>(
                            true,
                            "Instrument restored successfully",
                            null
                    )
            );
        } catch (Exception e) {
            return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR)
                    .body(new ApiResponse<>(
                            false,
                            "Error restoring instrument: " + e.getMessage(),
                            null
                    ));
        }
    }
}

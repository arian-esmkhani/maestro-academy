package Harmonia.controller;

import Harmonia.dto.ApiResponse;
import Harmonia.dto.ProductsDto;
import Harmonia.service.ProductService;
import Harmonia.service.ProductType;
import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.math.BigDecimal;
import java.util.List;

@RestController
@RequestMapping("/api/product")
@RequiredArgsConstructor
public class ProductController {
    private final ProductService productService;

    @GetMapping("/{type}/{instrument_name}/{lowPrice}/{maxPrice}/{page}")
    public ResponseEntity<ApiResponse<List<ProductsDto>>> findAllProduct(
            @PathVariable ProductType type, @PathVariable String instrument_name, @PathVariable BigDecimal lowPrice,
            @PathVariable BigDecimal maxPrice, @PathVariable Integer page,
            @RequestParam(required = false) String search
    ) {
        try {
            List<ProductsDto> products = productService.findAllProducts(instrument_name, lowPrice, maxPrice,
                    page, type, search);

            if (products.isEmpty()) {
                return ResponseEntity.ok(
                        new ApiResponse<>(
                                true,
                                "No products found",
                                null
                        ));
            }

            return ResponseEntity.ok(
                    new ApiResponse<>(
                            true,
                            "Data retrieved successfully",
                            products
                    )
            );

        } catch (Exception e) {
            return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR)
                    .body(new ApiResponse<>(
                            false,
                            "Error retrieving products: " + e.getMessage(),
                            null
                    ));
        }
    }
}

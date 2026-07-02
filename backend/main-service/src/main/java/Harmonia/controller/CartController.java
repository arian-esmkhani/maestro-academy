package Harmonia.controller;

import Harmonia.dto.SaveOrderDto;
import Harmonia.service.CartService;
import com.fasterxml.jackson.core.JsonProcessingException;
import jakarta.validation.Valid;
import jakarta.validation.constraints.Max;
import jakarta.validation.constraints.Min;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/cart")
@RequiredArgsConstructor
public class CartController {

    private final CartService cartService;

    @PostMapping("/add")
    public ResponseEntity<String> addToCart(
            @RequestHeader("X-User-ID") Long userId,
            @Valid @RequestBody SaveOrderDto orderDto
    ) {
        try {
            cartService.addToCart(userId, orderDto);
            return ResponseEntity.ok("Product added to cart successfully");
        } catch (JsonProcessingException e) {
            return ResponseEntity.badRequest().body("Error processing product information");
        }
    }

    @DeleteMapping("/remove/{productId}")
    public ResponseEntity<String> removeFromCart(
            @RequestHeader("X-User-ID") Long userId,
            @PathVariable Long productId
    ) {
        try {
            cartService.removeFromCart(userId, productId);
            return ResponseEntity.ok("Product removed from cart successfully");
        } catch (Exception e) {
            return ResponseEntity.badRequest().body(e.getMessage());
        }
    }

    @GetMapping("/user")
    public ResponseEntity<List<SaveOrderDto>> getCart(@RequestHeader("X-User-ID") Long userId) {
        try {
            List<SaveOrderDto> cartItems = cartService.getCart(userId);
            return ResponseEntity.ok(cartItems);
        } catch (Exception e) {
            return ResponseEntity.internalServerError().build();
        }
    }

    @DeleteMapping("/clear")
    public ResponseEntity<String> clearCart(@RequestHeader("X-User-ID") Long userId) {
        try {
            cartService.clearCart(userId);
            return ResponseEntity.ok("Cart cleared successfully");
        } catch (Exception e) {
            return ResponseEntity.badRequest().body(e.getMessage());
        }
    }

    @PutMapping("/update/{productId}")
    public ResponseEntity<String> updateAmount(
            @RequestHeader("X-User-ID") Long userId,
            @PathVariable Long productId,
            @RequestParam @Min(1) @Max(10) Integer newAmount
    ) {
        try {
            cartService.updateAmount(userId, productId, newAmount);
            return ResponseEntity.ok("Product quantity updated successfully");
        } catch (JsonProcessingException e) {
            return ResponseEntity.badRequest().body("Error updating product quantity");
        } catch (Exception e) {
            return ResponseEntity.badRequest().body(e.getMessage());
        }
    }
}
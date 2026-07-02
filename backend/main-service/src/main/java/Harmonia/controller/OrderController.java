package Harmonia.controller;

import Harmonia.dto.ApiResponse;
import Harmonia.dto.OrderDto;
import Harmonia.dto.SaveOrderDto;
import Harmonia.service.OrderService;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/order")
@RequiredArgsConstructor
public class OrderController {

    private final OrderService orderService;

    @GetMapping("/{page}")
    public ResponseEntity<ApiResponse<List<OrderDto>>> findAllOrders(
            @RequestHeader("X-User-ID") Long userId,
            @PathVariable Integer page) {
        try {
            List<OrderDto> orders = orderService.findAllOrders(userId, page);
            if (orders.isEmpty()) {
                return ResponseEntity.ok(
                        new ApiResponse<>(
                                true,
                                "No orders found",
                                null
                        ));
            }

            return ResponseEntity.ok(
                    new ApiResponse<>(
                            true,
                            "Orders retrieved successfully",
                            orders
                    )
            );
        } catch (Exception e) {
            return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR)
                    .body(new ApiResponse<>(
                            false,
                            "Error retrieving orders: " + e.getMessage(),
                            null
                    ));
        }
    }

    @PostMapping("/{orderId}")
    public ResponseEntity<ApiResponse<Void>> deleteOrder(
            @PathVariable Long orderId) {
        try {
            orderService.deleteOrder(orderId);
            return ResponseEntity.ok(
                    new ApiResponse<>(
                            true,
                            "Order deleted successfully",
                            null
                    )
            );
        } catch (Exception e) {
            return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR)
                    .body(new ApiResponse<>(
                            false,
                            "Error deleting order: " + e.getMessage(),
                            null
                    ));
        }
    }

    @PostMapping("/save")
    public ResponseEntity<ApiResponse<Void>> saveOrder(
            @RequestHeader("X-User-ID") Long userId,
            @Valid @RequestBody SaveOrderDto saveOrderDto) {
        try {
            orderService.saveOrder(saveOrderDto, userId);
            return ResponseEntity.ok(
                    new ApiResponse<>(
                            true,
                            "Order saved successfully",
                            null
                    )
            );
        } catch (Exception e) {
            return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR)
                    .body(new ApiResponse<>(
                            false,
                            "Error saving order: " + e.getMessage(),
                            null
                    ));
        }
    }

    @PostMapping("/save/bulk")
    public ResponseEntity<ApiResponse<Void>> saveOrders(
            @RequestHeader("X-User-ID") Long userId,
            @Valid @RequestBody List<SaveOrderDto> saveOrdersDto) {
        try {
            orderService.SaveOrders(saveOrdersDto, userId);
            return ResponseEntity.ok(
                    new ApiResponse<>(
                            true,
                            "Orders saved successfully",
                            null
                    )
            );
        } catch (Exception e) {
            return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR)
                    .body(new ApiResponse<>(
                            false,
                            "Error saving orders: " + e.getMessage(),
                            null
                    ));
        }
    }
}
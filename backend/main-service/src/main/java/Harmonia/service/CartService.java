package Harmonia.service;

import Harmonia.dto.SaveOrderDto;
import com.fasterxml.jackson.core.JsonProcessingException;

import java.util.List;

public interface CartService {
    public void addToCart(Long userId, SaveOrderDto orderDto) throws JsonProcessingException;
    public void removeFromCart(Long userId, Long productId);
    public List<SaveOrderDto> getCart(Long userId);
    public void clearCart(Long userId);
    public void updateAmount(Long userId, Long productId, Integer newAmount) throws JsonProcessingException;
}

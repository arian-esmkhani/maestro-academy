package Harmonia.service;

import Harmonia.dto.SaveOrderDto;
import com.fasterxml.jackson.core.JsonProcessingException;
import com.fasterxml.jackson.databind.ObjectMapper;
import lombok.extern.slf4j.Slf4j;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.data.redis.core.RedisTemplate;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.time.Duration;
import java.util.Collections;
import java.util.List;
import java.util.Map;
import java.util.Objects;
import java.util.stream.Collectors;

@Slf4j
@Service
public class CartServiceImpl implements CartService{

    @Autowired
    private RedisTemplate<String, Object> redisTemplate;

    @Autowired
    private ObjectMapper objectMapper;
    private static final Duration CART_EXPIRY = Duration.ofHours(2);

    private String getCartKey(Long userId) {
        return "cart:" + userId;
    }

    private SaveOrderDto parseCartItem(String json) {
        try {
            return objectMapper.readValue(json, SaveOrderDto.class);
        } catch (Exception e) {
            log.warn("Failed to parse cart item JSON: {} with exception: {}", json, e.getMessage());
            return null;
        }
    }


    @Transactional
    @Override
    public void addToCart(Long userId, SaveOrderDto orderDto) throws JsonProcessingException {
        String cartKey = getCartKey(userId);
        String itemJson = objectMapper.writeValueAsString(orderDto);
        redisTemplate.opsForHash().put(cartKey, String.valueOf(orderDto.id()), itemJson);
        redisTemplate.expire(cartKey, CART_EXPIRY);
    }

    @Transactional
    @Override
    public void removeFromCart(Long userId, Long productId) {
        String cartKey = getCartKey(userId);
        if (redisTemplate.hasKey(cartKey)) {
            redisTemplate.opsForHash().delete(cartKey, productId.toString());
        } else {
            log.warn("Product id is not exist: {}", productId);
        }
    }

    @Transactional(readOnly = true)
    @Override
    public List<SaveOrderDto> getCart(Long userId) {
        String cartKey = getCartKey(userId);
        Map<Object, Object> cartData = redisTemplate.opsForHash().entries(cartKey);

        if (cartData.isEmpty()) {
            return Collections.emptyList();
        }

        return cartData.values().stream()
                .map(value -> parseCartItem(value.toString()))
                .filter(Objects::nonNull)
                .collect(Collectors.toList());
    }


    @Transactional
    @Override
    public void clearCart(Long userId) {
        String cartKey = getCartKey(userId);
        redisTemplate.delete(cartKey);
    }

    @Transactional
    @Override
    public void updateAmount(Long userId, Long productId, Integer newAmount) throws JsonProcessingException {
        String cartKey = getCartKey(userId);
        String existingItem = (String) redisTemplate
                .opsForHash().get(cartKey, productId.toString());

        if (existingItem != null) {
            SaveOrderDto orderDto = objectMapper
                    .readValue(existingItem, SaveOrderDto.class);
            SaveOrderDto updatedDto = new SaveOrderDto(
                    orderDto.id(),
                    orderDto.product_name(),
                    orderDto.product_type(),
                    orderDto.description(),
                    orderDto.settlement(),
                    newAmount
            );
            String updatedJson = objectMapper
                    .writeValueAsString(updatedDto);
            redisTemplate.opsForHash()
                    .put(cartKey, productId.toString(), updatedJson);
        }
    }
}
package Harmonia.service;

import Harmonia.dto.OrderDto;
import Harmonia.dto.SaveOrderDto;
import Harmonia.model.Orders;
import Harmonia.repository.OrderRepo;
import jakarta.persistence.EntityNotFoundException;
import lombok.RequiredArgsConstructor;
import org.springframework.cache.annotation.CacheEvict;
import org.springframework.cache.annotation.Cacheable;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.time.LocalDateTime;
import java.util.List;
import java.util.Optional;
import java.util.stream.Collectors;

@Service
@RequiredArgsConstructor
public class OrderServiceImpl implements OrderService{
    private final OrderRepo orderRepo;

    @Transactional(readOnly = true)
    @Override
    @Cacheable(value = "user", key = "'findAllOrders' + #userId + '_page_' + #page")
    public List<OrderDto> findAllOrders(long userId, int page) {
        int first = (page - 1) * 6;
        int max = page * 6;

        return orderRepo.findAllOrders(userId, max, first);
    }

    @Transactional
    @Override
    @CacheEvict(value = "user", key = "'findAllOrders' + #userId + '*'")
    public void deleteOrder(long orderId) {
        Optional<Orders> optionalOrders = orderRepo.findById(orderId);
        if (optionalOrders.isEmpty()) {
            throw new EntityNotFoundException("Order not found for ID: " + orderId);
        }

        Orders orders = optionalOrders.get();
        orders.setDeletedAt(LocalDateTime.now());
        orderRepo.save(orders);
    }

    @Transactional
    @Override
    @CacheEvict(value = "user", key = "'findAllOrders' + #userId + '*'")
    public void saveOrder(SaveOrderDto saveOrderDto, long userId) {
        Orders orders = new Orders();
        orders.setAmount(saveOrderDto.amount());
        orders.setDescription(saveOrderDto.description());
        orders.setProduct_name(saveOrderDto.product_name());
        orders.setProduct_type(saveOrderDto.product_type());
        orders.setSettlement(saveOrderDto.settlement());
        orders.setUser_id(userId);
        orderRepo.save(orders);
    }

    @Transactional
    @Override
    @CacheEvict(value = "user", key = "'findAllOrders' + #userId + '*'")
    public void SaveOrders(List<SaveOrderDto> saveOrdersDto, long userId) {
        List<Orders> ordersList = saveOrdersDto.stream()
                .map(dto -> {
                    Orders order = new Orders();
                    order.setAmount(dto.amount());
                    order.setDescription(dto.description());
                    order.setProduct_name(dto.product_name());
                    order.setProduct_type(dto.product_type());
                    order.setSettlement(dto.settlement());
                    order.setUser_id(userId);
                    return order;
                })
                .collect(Collectors.toList());

        orderRepo.saveAll(ordersList);
    }
}
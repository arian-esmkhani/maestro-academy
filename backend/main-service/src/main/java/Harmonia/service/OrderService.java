package Harmonia.service;

import Harmonia.dto.OrderDto;
import Harmonia.dto.SaveOrderDto;

import java.util.List;

public interface OrderService {
    List<OrderDto> findAllOrders(long userId,int page);
    void deleteOrder(long orderId);
    void saveOrder(SaveOrderDto saveOrderDto, long userId);
    void SaveOrders(List<SaveOrderDto> saveOrdersDto, long userId);
}

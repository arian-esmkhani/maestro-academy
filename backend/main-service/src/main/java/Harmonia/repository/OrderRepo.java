package Harmonia.repository;

import Harmonia.dto.OrderDto;
import Harmonia.model.Orders;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public interface OrderRepo extends JpaRepository<Orders, Long> {

    //Finding all user's orders
    @Query("""
        SELECT NEW Harmonia.dto.OrderDto(
            o.id, o.product_name, o.description, o.amount, o.settlement,
            CASE
                WHEN o.ready = false THEN 'Preparing order'
                WHEN o.ready = true AND o.status = false THEN 'Ready'
                WHEN o.ready = true AND o.status = true THEN 'Delivered'
            END
        )
        FROM Orders o
        WHERE o.deletedAt IS NULL AND o.user_id = :userId
        ORDER BY
            o.ready ASC,
            o.status ASC
        LIMIT :max OFFSET :first
        """)
    List<OrderDto> findAllOrders(@Param("userId") long userId,
                                 @Param("max") int max,
                                 @Param("first") int first);
}


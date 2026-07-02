package Harmonia.service;

import Harmonia.dto.ProductsDto;

import java.math.BigDecimal;
import java.util.List;

public interface ProductService {
    //Find products with filter
    List<ProductsDto> findAllProducts(String instrument_name, BigDecimal lowPrice, BigDecimal maxPrice,
                                      int page, ProductType type, String search);
}
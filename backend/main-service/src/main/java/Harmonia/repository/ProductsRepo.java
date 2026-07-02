package Harmonia.repository;

import Harmonia.dto.ProductsDto;

import java.math.BigDecimal;
import java.util.List;

//Using for filter and find products
public interface ProductsRepo {
    List<ProductsDto> findAllBooks(String instrument_name, BigDecimal lowPrice, BigDecimal maxPrice,
                                   BigDecimal numerator, BigDecimal denominator, Integer first, Integer max, String search);
    List<ProductsDto> findAllInstruments(String instrument_name, BigDecimal lowPrice, BigDecimal maxPrice,
                                         BigDecimal numerator, BigDecimal denominator, Integer first, Integer max, String search);
    List<ProductsDto> findAllProducts(String instrument_name, BigDecimal lowPrice, BigDecimal maxPrice,
                                      BigDecimal numerator, BigDecimal denominator, Integer first, Integer max, String search);
}

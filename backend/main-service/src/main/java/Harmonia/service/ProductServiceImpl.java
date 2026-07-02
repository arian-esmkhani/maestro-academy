package Harmonia.service;

import Harmonia.dto.ProductsDto;
import Harmonia.repository.ProductsRepo;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.math.BigDecimal;
import java.util.List;

@Service
@RequiredArgsConstructor
public class ProductServiceImpl implements ProductService{

    private final ProductsRepo productsRepo;

    @Transactional(readOnly = true)
    @Override
    public List<ProductsDto> findAllProducts(String instrument_name, BigDecimal lowPrice, BigDecimal maxPrice,
                                             int page, ProductType type, String search) {
        int first = (page - 1) * 10;
        int max = page * 10;

        return switch (type) {
            case BOOKS -> productsRepo.findAllBooks(instrument_name, lowPrice, maxPrice,
                    new BigDecimal("7"), new BigDecimal("10"), first, max, search);
            case INSTRUMENT -> productsRepo.findAllInstruments(instrument_name, lowPrice, maxPrice,
                    new BigDecimal("7"), new BigDecimal("10"), first, max, search);
            case ALL -> productsRepo.findAllProducts(instrument_name, lowPrice, maxPrice,
                    new BigDecimal("7"), new BigDecimal("10"), first, max, search);
            default -> throw new IllegalArgumentException("Unsupported product type");
        };
    }
}




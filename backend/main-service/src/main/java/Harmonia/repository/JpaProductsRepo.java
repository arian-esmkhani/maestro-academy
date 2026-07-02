package Harmonia.repository;

import Harmonia.dto.ProductsDto;
import jakarta.persistence.*;
import org.springframework.stereotype.Repository;

import java.math.BigDecimal;
import java.util.Collections;
import java.util.List;
import java.util.stream.Collectors;

@Repository
public class JpaProductsRepo implements ProductsRepo{
    //For when user want to see all in filter
    protected static String allValue = "all";

    private String prepareSearchTerm(String search) {
        if (search == null) {
            return "";
        }
        String trimmed = search.trim();
        return trimmed.isEmpty() ? "" : "%" + trimmed.toLowerCase() + "%";
    }


    private void setCommonParameters(TypedQuery<?> query, String instrument_name,
                                     BigDecimal lowPrice, BigDecimal maxPrice,
                                     BigDecimal numerator, BigDecimal denominator, String search) {
        query.setParameter("numerator", numerator);
        query.setParameter("denominator", denominator);
        query.setParameter("lowPrice", lowPrice);
        query.setParameter("maxPrice", maxPrice);
        query.setParameter("instrument_name", instrument_name);
        query.setParameter("allValue", allValue);
        query.setParameter("search", prepareSearchTerm(search));
    }

    private void validateParameters(BigDecimal numerator,
                                    BigDecimal denominator, Integer first, Integer max) {
        if (numerator == null || denominator == null || first == null || max == null) {
            throw new IllegalArgumentException("All arguments are required");
        }
    }

    @PersistenceContext
    private EntityManager entityManager;

    @Override
    public List<ProductsDto> findAllBooks(String instrument_name, BigDecimal lowPrice, BigDecimal maxPrice,
                                          BigDecimal numerator, BigDecimal denominator, Integer first,
                                          Integer max, String search) {
        validateParameters(lowPrice, maxPrice,first, max);

        try {
            TypedQuery<ProductsDto> query = entityManager.createQuery("""
                    SELECT NEW Harmonia.dto.ProductsDto(
                        b.id, b.book_name, b.instruments_name, b.author_name, b.description,
                        b.image_url, b.price, (b.price * :numerator) / :denominator
                        )
                    FROM Books b
                    WHERE b.deletedAt IS NULL AND b.amount > 0 AND b.price BETWEEN :lowPrice AND :maxPrice
                    AND (:instrument_name = :allValue OR b.instruments_name = :instrument_name)
                    AND (:search = '' OR LOWER(b.book_name) LIKE :search OR LOWER(b.description) LIKE :search)
                    ORDER BY b.createAt DESC, b.id ASC
                    """,ProductsDto.class);
            query.setFirstResult(first).setMaxResults(max);
            setCommonParameters(query, instrument_name, lowPrice, maxPrice, numerator, denominator, search);

            return query.getResultList();
        } catch (NoResultException e) {
            return Collections.emptyList();
        } catch (Exception e) {
            throw new RuntimeException(e);
        }
    }

    @Override
    public List<ProductsDto> findAllInstruments(String instrument_name, BigDecimal lowPrice, BigDecimal maxPrice,
                                                BigDecimal numerator, BigDecimal denominator, Integer first,
                                                Integer max, String search) {
        validateParameters(lowPrice, maxPrice,first, max);

        try {
            TypedQuery<ProductsDto> query = entityManager.createQuery("""
                    SELECT NEW Harmonia.dto.ProductsDto(
                        i.id, i.instruments_name, i.instrument_mark, i.instrument_country, i.description,
                        i.image_url, i.price, (i.price * :numerator) / :denominator
                        )
                    FROM InstrumentsShop i
                    WHERE i.deletedAt IS NULL AND i.amount > 0 AND i.price BETWEEN :lowPrice AND :maxPrice
                    AND (:instrument_name = :allValue OR i.instruments_name = :instrument_name)
                    AND (:search = '' OR LOWER(i.instrument_mark) LIKE :search OR LOWER(i.description) LIKE :search)
                    ORDER BY i.createAt DESC, i.id ASC
                    """,ProductsDto.class);
            query.setFirstResult(first).setMaxResults(max);
            setCommonParameters(query, instrument_name, lowPrice, maxPrice, numerator, denominator, search);

            return query.getResultList();
        } catch (NoResultException e) {
            return Collections.emptyList();
        } catch (Exception e) {
            throw new RuntimeException(e);
        }
    }

    @Override
    public List<ProductsDto> findAllProducts(String instrument_name, BigDecimal lowPrice, BigDecimal maxPrice,
                                             BigDecimal numerator, BigDecimal denominator, Integer first,
                                             Integer max, String search) {
        validateParameters(lowPrice, maxPrice, first, max);

        try {
            String searchCondition = "";
            if (search != null && !search.trim().isEmpty()) {
                searchCondition = "AND (LOWER(b.book_name) LIKE :search OR LOWER(b.description) LIKE :search OR " +
                        "LOWER(i.description) LIKE :search OR LOWER(i.instrument_mark) LIKE :search)";
            }

            String sql = """
            SELECT * FROM (
                SELECT
                    b.id AS id,
                    b.book_name AS name,
                    b.instruments_name AS data,
                    b.author_name AS dataTow,
                    b.description AS description,
                    b.image_url AS image_url,
                    b.price AS price,
                    (b.price * :numerator) / :denominator AS new_price
                FROM books b
                WHERE b.deleted_at IS NULL AND b.amount > 0 AND b.price BETWEEN :lowPrice AND :maxPrice
                    AND (:instrument_name = :allValue OR b.instruments_name = :instrument_name)
            """ + searchCondition + """
                UNION ALL
                SELECT
                    i.id AS id,
                    i.instruments_name AS name,
                    i.instrument_mark AS data,
                    i.instrument_country AS dataTow,
                    i.description AS description,
                    i.image_url AS image_url,
                    i.price AS price,
                    (i.price * :numerator) / :denominator AS new_price
                FROM instruments_shop i
                WHERE i.deleted_at IS NULL AND i.amount > 0 AND i.price BETWEEN :lowPrice AND :maxPrice
                    AND (:instrument_name = :allValue OR i.instruments_name = :instrument_name)
                """ + searchCondition + """
            ) AS combined
            ORDER BY price ASC
            LIMIT :max OFFSET :first
            """;

            Query query = entityManager.createNativeQuery(sql);
            query.setParameter("numerator", numerator);
            query.setParameter("denominator", denominator);
            query.setParameter("lowPrice", lowPrice);
            query.setParameter("maxPrice", maxPrice);
            query.setParameter("instrument_name", instrument_name);
            query.setParameter("allValue", allValue);
            query.setParameter("first", first);
            query.setParameter("max", max);

            @SuppressWarnings("unchecked")
            List<Object[]> results = query.getResultList();

            return results.stream()
                    .map(result -> new ProductsDto(
                            (Long)   result[0],
                            (String) result[1],        // name
                            (String) result[2],        // data
                            (String) result[3],        // dataTow
                            (String) result[4],        // description
                            (String) result[5],        // image_url
                            (BigDecimal) result[6],    // price
                            (BigDecimal) result[7]     // new_price
                    ))
                    .collect(Collectors.toList());

        } catch (NoResultException e) {
            return Collections.emptyList();
        } catch (Exception e) {
            throw new RuntimeException("Error retrieving products", e);
        }
    }
}

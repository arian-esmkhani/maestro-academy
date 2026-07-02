package admin.repository;

import admin.model.InstrumentsShop;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

@Repository
public interface InstrumentShopRepository extends JpaRepository<InstrumentsShop, Long> {
}
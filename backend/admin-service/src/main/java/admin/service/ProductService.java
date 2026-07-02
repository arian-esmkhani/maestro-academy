package admin.service;

import admin.Dto.SaveBookDto;
import admin.Dto.SaveInstrumentShopDto;

public interface ProductService {
    void saveBook(SaveBookDto saveBookDto);
    void deleteBook(long bookId);
    void updateBook(SaveBookDto saveBookDto,long bookId);
    void returnBook(long bookId);
    void saveInstrument(SaveInstrumentShopDto saveInstrumentShopDto);
    void deleteInstrument(long instrumentId);
    void updateInstrument(SaveInstrumentShopDto saveInstrumentShopDto, long instrumentId);
    void returnInstrument(long instrumentId);
}
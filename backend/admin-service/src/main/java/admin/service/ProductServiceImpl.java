package admin.service;

import admin.Dto.SaveBookDto;
import admin.Dto.SaveInstrumentShopDto;
import admin.repository.BookRepository;
import admin.repository.InstrumentShopRepository;
import admin.model.Books;
import admin.model.InstrumentsShop;
import jakarta.persistence.EntityNotFoundException;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.time.LocalDateTime;
import java.util.Optional;

@Service
@RequiredArgsConstructor
public class ProductServiceImpl implements ProductService{
    private final BookRepository bookRepository;
    private final InstrumentShopRepository instrumentShopRepository;

    @Transactional
    @Override
    public void saveBook(SaveBookDto saveBookDto) {
        Books books = new Books();

        books.setBook_name(saveBookDto.book_name());
        books.setAuthor_name(saveBookDto.author_name());
        books.setDescription(saveBookDto.description());
        books.setAmount(saveBookDto.amount());
        books.setPrice(saveBookDto.price());
        books.setImage_url(saveBookDto.image_url());
        books.setInstruments_name(saveBookDto.instruments_name());
        books.setShow_in_slider(saveBookDto.show_in_slider());
        bookRepository.save(books);
    }

    @Transactional
    @Override
    public void  deleteBook(long bookId) {
        Optional<Books> optionalBooks = bookRepository.findById(bookId);
        if (optionalBooks.isEmpty()) {
            throw new EntityNotFoundException("Book not found for ID: " + bookId);
        }

        Books books = optionalBooks.get();
        books.setDeletedAt(LocalDateTime.now());
        bookRepository.save(books);
    }

    @Transactional
    @Override
    public void updateBook(SaveBookDto saveBookDto, long bookId) {
        Optional<Books> optionalBooks = bookRepository.findById(bookId);
        if (optionalBooks.isEmpty()) {
            throw new EntityNotFoundException("Book not found for ID: " + bookId);
        }

        Books books = optionalBooks.get();
        books.setBook_name(saveBookDto.book_name());
        books.setAuthor_name(saveBookDto.author_name());
        books.setDescription(saveBookDto.description());
        books.setAmount(saveBookDto.amount());
        books.setPrice(saveBookDto.price());
        books.setImage_url(saveBookDto.image_url());
        books.setInstruments_name(saveBookDto.instruments_name());
        books.setShow_in_slider(saveBookDto.show_in_slider());
        bookRepository.save(books);
    }

    @Transactional
    @Override
    public void returnBook(long bookId) {
        Optional<Books> optionalBooks = bookRepository.findById(bookId);
        if (optionalBooks.isEmpty()) {
            throw new EntityNotFoundException("Book not found for ID: " + bookId);
        }

        Books books = optionalBooks.get();
        books.setDeletedAt(null);
        bookRepository.save(books);
    }

    @Transactional
    @Override
    public void saveInstrument(SaveInstrumentShopDto saveInstrumentShopDto) {
        InstrumentsShop instrumentsShop = new InstrumentsShop();

        instrumentsShop.setInstruments_name(saveInstrumentShopDto.instruments_name());
        instrumentsShop.setInstrument_country(saveInstrumentShopDto.instrument_country());
        instrumentsShop.setInstrument_mark(saveInstrumentShopDto.instrument_mark());
        instrumentsShop.setAmount(saveInstrumentShopDto.amount());
        instrumentsShop.setDescription(saveInstrumentShopDto.description());
        instrumentsShop.setPrice(saveInstrumentShopDto.price());
        instrumentsShop.setImage_url(saveInstrumentShopDto.image_url());
        instrumentsShop.setShow_in_slider(saveInstrumentShopDto.show_in_slider());
        instrumentShopRepository.save(instrumentsShop);
    }

    @Transactional
    @Override
    public void deleteInstrument(long instrumentId) {
        Optional<InstrumentsShop> optionalInstruments = instrumentShopRepository.findById(instrumentId);
        if (optionalInstruments.isEmpty()) {
            throw new EntityNotFoundException("Book not found for ID: " + instrumentId);
        }

        InstrumentsShop instrumentsShop = optionalInstruments.get();
        instrumentsShop.setDeletedAt(LocalDateTime.now());
        instrumentShopRepository.save(instrumentsShop);
    }

    @Transactional
    @Override
    public void updateInstrument(SaveInstrumentShopDto saveInstrumentShopDto, long instrumentId) {
        Optional<InstrumentsShop> optionalInstruments = instrumentShopRepository.findById(instrumentId);
        if (optionalInstruments.isEmpty()) {
            throw new EntityNotFoundException("Book not found for ID: " + instrumentId);
        }

        InstrumentsShop instrumentsShop = optionalInstruments.get();
        instrumentsShop.setInstruments_name(saveInstrumentShopDto.instruments_name());
        instrumentsShop.setInstrument_country(saveInstrumentShopDto.instrument_country());
        instrumentsShop.setInstrument_mark(saveInstrumentShopDto.instrument_mark());
        instrumentsShop.setAmount(saveInstrumentShopDto.amount());
        instrumentsShop.setDescription(saveInstrumentShopDto.description());
        instrumentsShop.setPrice(saveInstrumentShopDto.price());
        instrumentsShop.setImage_url(saveInstrumentShopDto.image_url());
        instrumentsShop.setShow_in_slider(saveInstrumentShopDto.show_in_slider());
        instrumentShopRepository.save(instrumentsShop);
    }

    @Transactional
    @Override
    public void returnInstrument(long instrumentId) {
        Optional<InstrumentsShop> optionalInstruments = instrumentShopRepository.findById(instrumentId);
        if (optionalInstruments.isEmpty()) {
            throw new EntityNotFoundException("Book not found for ID: " + instrumentId);
        }

        InstrumentsShop instrumentsShop = optionalInstruments.get();
        instrumentsShop.setDeletedAt(null);
        instrumentShopRepository.save(instrumentsShop);
    }
}

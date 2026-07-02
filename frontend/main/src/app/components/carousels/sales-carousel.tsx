'use client'
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/app/components/ui/carousel"
import { ProductCard } from "@/app/components/cards/product-card"
import Autoplay from "embla-carousel-autoplay"
import { useRef, useEffect, useState } from "react"
import { useSlider } from "@/app/hooks/use-slider-data"
import type { InstrumentsInSliderDto, BooksInSliderDto } from "@/app/types/slider"
import type { CartProduct } from "@/app/types/products"

export function SalesSliders() {
  const plugin = useRef(Autoplay({ delay: 4000, stopOnInteraction: true }));
  const [instruments, setInstruments] = useState<InstrumentsInSliderDto[]>([]);
  const [books, setBooks] = useState<BooksInSliderDto[]>([]);
  
  const { loading: instrumentsLoading, error: instrumentsError, getInstruments } = useSlider();
  const { loading: booksLoading, error: booksError, getBooks } = useSlider();

  useEffect(() => {
    const loadData = async () => {
      const instrumentsData = await getInstruments();
      const booksData = await getBooks();
      
      if (instrumentsData) setInstruments(instrumentsData);
      if (booksData) setBooks(booksData);
    };

    loadData();
  }, []);

  // Convert DTO to CartProduct format
  const convertInstrumentToProduct = (instrument: InstrumentsInSliderDto, index: number): CartProduct => ({
    id: index + 1,
    name: instrument.instruments_name,
    data: instrument.instrument_mark,
    dataTow: instrument.instrument_country,
    description: instrument.description,
    image_url: instrument.image_url,
    price: instrument.price,
    new_price: instrument.new_price,
    type: 'instrument',
    category: 'instruments',
    imageId: `instrument-${index}`
  });

  const convertBookToProduct = (book: BooksInSliderDto, index: number): CartProduct => ({
    id: index + 1001,
    name: book.book_name,
    data: book.instruments_name,
    dataTow: book.author_name,
    description: book.description,
    image_url: book.image_url,
    price: book.price,
    new_price: book.new_price,
    type: 'book',
    category: 'books',
    imageId: `book-${index}`
  });

  if (instrumentsLoading || booksLoading) {
    return (
      <section className="w-full py-8 sm:py-12 lg:py-16">
        <div className="container mx-auto px-3 xs:px-4 sm:px-6 lg:px-8">
          <div className="flex justify-center items-center h-40">
            <div className="text-lg">Loading products...</div>
          </div>
        </div>
      </section>
    );
  }

  return (
    <section className="w-full py-8 sm:py-12 lg:py-16">
        <div className="container mx-auto px-3 xs:px-4 sm:px-6 lg:px-8">
            <div className="flex flex-col gap-12 sm:gap-16 lg:gap-20">
                {/* Instruments Section */}
                <div className="space-y-6 sm:space-y-8">
                    <div className="text-center">
                        <h2 className="text-2xl xs:text-3xl sm:text-4xl lg:text-5xl font-headline font-bold text-primary mb-3 sm:mb-4">
                            Featured Instruments
                        </h2>
                        <p className="text-muted-foreground text-sm sm:text-base lg:text-lg max-w-2xl mx-auto px-4">
                            Discover professional instruments with exclusive discounts
                        </p>
                    </div>
                    
                    {instrumentsError ? (
                      <div className="text-center text-red-500 py-8">
                        Error loading instruments: {instrumentsError}
                      </div>
                    ) : instruments.length > 0 ? (
                      <Carousel
                          opts={{ 
                              align: "start", 
                              loop: true,
                              slidesToScroll: 1,
                              breakpoints: {
                                  '(min-width: 480px)': { slidesToScroll: 1 },
                                  '(min-width: 640px)': { slidesToScroll: 2 },
                                  '(min-width: 768px)': { slidesToScroll: 2 },
                                  '(min-width: 1024px)': { slidesToScroll: 3 },
                                  '(min-width: 1280px)': { slidesToScroll: 4 },
                                  '(min-width: 1536px)': { slidesToScroll: 5 }
                              }
                          }}
                          plugins={[plugin.current]}
                          className="w-full max-w-7xl mx-auto"
                      >
                          <CarouselContent className="-ml-2 xs:-ml-3 sm:-ml-4">
                              {instruments.map((instrument, index) => {
                                  const product = convertInstrumentToProduct(instrument, index);
                                  return (
                                      <CarouselItem 
                                          key={product.id} 
                                          className="pl-2 xs:pl-3 sm:pl-4 
                                                    basis-2/3 xs:basis-1/2 
                                                    sm:basis-1/2 
                                                    md:basis-1/3 
                                                    lg:basis-1/4 
                                                    xl:basis-1/5 
                                                    2xl:basis-1/6"
                                      >
                                          <div className="h-full p-1 xs:p-1.5 sm:p-2">
                                              <ProductCard product={product} />
                                          </div>
                                      </CarouselItem>
                                  )
                              })}
                          </CarouselContent>
                          <div className="flex justify-center sm:justify-end gap-3 mt-6 sm:mt-8 px-4">
                              <CarouselPrevious className="static sm:absolute left-2 lg:left-4 transform-none sm:transform -translate-y-1/2 scale-90 sm:scale-100" />
                              <CarouselNext className="static sm:absolute right-2 lg:right-4 transform-none sm:transform -translate-y-1/2 scale-90 sm:scale-100" />
                          </div>
                      </Carousel>
                    ) : (
                      <div className="text-center text-muted-foreground py-8">
                        No instruments available at the moment.
                      </div>
                    )}
                </div>

                {/* Books Section */}
                <div className="space-y-6 sm:space-y-8">
                    <div className="text-center">
                        <h2 className="text-2xl xs:text-3xl sm:text-4xl lg:text-5xl font-headline font-bold text-primary mb-3 sm:mb-4">
                            Recommended Books
                        </h2>
                        <p className="text-muted-foreground text-sm sm:text-base lg:text-lg max-w-2xl mx-auto px-4">
                            Essential learning materials for musicians of all levels
                        </p>
                    </div>
                    
                    {booksError ? (
                      <div className="text-center text-red-500 py-8">
                        Error loading books: {booksError}
                      </div>
                    ) : books.length > 0 ? (
                      <Carousel
                          opts={{ 
                              align: "start", 
                              loop: true,
                              slidesToScroll: 1,
                              breakpoints: {
                                  '(min-width: 480px)': { slidesToScroll: 1 },
                                  '(min-width: 640px)': { slidesToScroll: 2 },
                                  '(min-width: 768px)': { slidesToScroll: 2 },
                                  '(min-width: 1024px)': { slidesToScroll: 3 },
                                  '(min-width: 1280px)': { slidesToScroll: 4 },
                                  '(min-width: 1536px)': { slidesToScroll: 5 }
                              }
                          }}
                          plugins={[Autoplay({ delay: 6000, stopOnInteraction: true })]}
                          className="w-full max-w-7xl mx-auto"
                      >
                          <CarouselContent className="-ml-2 xs:-ml-3 sm:-ml-4">
                              {books.map((book, index) => {
                                  const product = convertBookToProduct(book, index);
                                  return (
                                      <CarouselItem 
                                          key={product.id} 
                                          className="pl-2 xs:pl-3 sm:pl-4 
                                                    basis-2/3 xs:basis-1/2 
                                                    sm:basis-1/2 
                                                    md:basis-1/3 
                                                    lg:basis-1/4 
                                                    xl:basis-1/5 
                                                    2xl:basis-1/6"
                                      >
                                          <div className="h-full p-1 xs:p-1.5 sm:p-2">
                                              <ProductCard product={product} />
                                          </div>
                                      </CarouselItem>
                                  )
                              })}
                          </CarouselContent>
                          <div className="flex justify-center sm:justify-end gap-3 mt-6 sm:mt-8 px-4">
                              <CarouselPrevious className="static sm:absolute left-2 lg:left-4 transform-none sm:transform -translate-y-1/2 scale-90 sm:scale-100" />
                              <CarouselNext className="static sm:absolute right-2 lg:right-4 transform-none sm:transform -translate-y-1/2 scale-90 sm:scale-100" />
                          </div>
                      </Carousel>
                    ) : (
                      <div className="text-center text-muted-foreground py-8">
                        No books available at the moment.
                      </div>
                    )}
                </div>
            </div>
        </div>
    </section>
  );
}
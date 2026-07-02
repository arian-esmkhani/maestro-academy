export interface BooksInSliderDto {
  book_name: string;
  instruments_name: string;
  author_name: string;
  description: string;
  image_url: string;
  price: number;
  new_price: number;
}

export interface InstructorInSliderDto {
  id: number;
  teacher_name: string;
  description: string;
  instrumentsText: string;
  image_url: string;
}

export interface InstrumentsInSliderDto {
  instruments_name: string;
  instrument_mark: string;
  description: string;
  instrument_country: string;
  image_url: string;
  price: number;
  new_price: number;
}
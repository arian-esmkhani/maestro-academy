package Harmonia.repository;

import Harmonia.dto.BooksInSliderDto;
import Harmonia.dto.CourseDto;
import Harmonia.dto.InstructorInSliderDto;
import Harmonia.dto.InstrumentsInSliderDto;

import java.math.BigDecimal;
import java.util.List;

public interface SliderRepo {
    List<InstrumentsInSliderDto> findAllInstrumentsForSlider(BigDecimal numerator, BigDecimal denominator);
    List<BooksInSliderDto> findAllBookForSlider(BigDecimal numerator, BigDecimal denominator);
    List<InstructorInSliderDto> findAllInstructorForSlider();
    List<CourseDto> findAllCourseForTrendSlider(BigDecimal numerator, BigDecimal denominator);
}

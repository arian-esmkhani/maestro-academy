package Harmonia.service;

import Harmonia.dto.BooksInSliderDto;
import Harmonia.dto.CourseDto;
import Harmonia.dto.InstructorInSliderDto;
import Harmonia.dto.InstrumentsInSliderDto;

import java.util.List;

public interface SliderService {
    List<BooksInSliderDto> findAllBookForSlider();
    List<InstrumentsInSliderDto> findAllInstrumentsForSlider();
    List<InstructorInSliderDto> findAllInstructorForSlider();
    List<CourseDto> findAllCourseForTrendSlider();
}
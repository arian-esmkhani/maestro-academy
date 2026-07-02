package Harmonia.service;

import Harmonia.dto.BooksInSliderDto;
import Harmonia.dto.CourseDto;
import Harmonia.dto.InstructorInSliderDto;
import Harmonia.dto.InstrumentsInSliderDto;

import Harmonia.repository.SliderRepo;
import lombok.RequiredArgsConstructor;
import org.springframework.cache.annotation.Cacheable;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.math.BigDecimal;
import java.util.List;

@Service
@RequiredArgsConstructor
public class SliderServiceImpl implements SliderService{
    private final SliderRepo sliderRepo;

    @Transactional(readOnly = true)
    @Override
    @Cacheable(value = "static", key = "'findAllBook'")
    public List<BooksInSliderDto> findAllBookForSlider() {
       return sliderRepo.findAllBookForSlider(new BigDecimal("7"), new BigDecimal("10"));
    }

    @Transactional(readOnly = true)
    @Override
    @Cacheable(value = "static", key = "'findAllInstruments'")
    public List<InstrumentsInSliderDto> findAllInstrumentsForSlider() {
        return sliderRepo.findAllInstrumentsForSlider(new BigDecimal("7"), new BigDecimal("10"));
    }

    @Transactional(readOnly = true)
    @Override
    @Cacheable(value = "static", key = "'findAllInstructor'")
    public List<InstructorInSliderDto> findAllInstructorForSlider() {
        return sliderRepo.findAllInstructorForSlider();
    }

    @Transactional(readOnly = true)
    @Override
    @Cacheable(value = "static", key = "'findAllCourseForTrendSlider'")
    public List<CourseDto> findAllCourseForTrendSlider() {
        return sliderRepo.findAllCourseForTrendSlider(new BigDecimal("1"), new BigDecimal("10"));
    }
}

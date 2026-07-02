package admin.service;

import admin.Dto.SaveInstructorDto;
import admin.model.Instructor;
import admin.repository.InstructorRepository;
import admin.repository.InstrumentRepository;
import admin.model.Instrument;
import jakarta.persistence.EntityNotFoundException;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.time.LocalDateTime;
import java.util.Optional;

@Service
@RequiredArgsConstructor
public class InstructServiceImpl implements InstructorService{
    private final InstrumentRepository instrumentRepository;
    private final InstructorRepository instructorRepository;

    @Transactional
    @Override
    public void addInstrument(String name) {
        Instrument instrument = new Instrument();

        instrument.setName(name);
        instrumentRepository.save(instrument);
    }

    @Transactional
    @Override
    public void deleteInstrument(long instrumentId) {
        Optional<Instrument> optionalInstrument = instrumentRepository.findById(instrumentId);
        if (optionalInstrument.isEmpty()) {
            throw new EntityNotFoundException("Instrument not found for ID: " + instrumentId);
        }

        Instrument instrument = optionalInstrument.get();
        instrument.setDeletedAt(LocalDateTime.now());
        instrumentRepository.save(instrument);
    }

    @Transactional
    @Override
    public void returnInstrument(long instrumentId) {
        Optional<Instrument> optionalInstrument = instrumentRepository.findById(instrumentId);
        if (optionalInstrument.isEmpty()) {
            throw new EntityNotFoundException("Instrument not found for ID: " + instrumentId);
        }

        Instrument instrument = optionalInstrument.get();
        instrument.setDeletedAt(null);
        instrumentRepository.save(instrument);
    }

    @Transactional
    @Override
    public void addInstructor(SaveInstructorDto saveInstructorDto) {
        Instructor instructor = new Instructor();

        instructor.setTeacher_name(saveInstructorDto.teacher_name());
        instructor.setDescription(saveInstructorDto.description());
        instructor.setImage_url(saveInstructorDto.image_url());
        instructor.setInstruments(saveInstructorDto.instruments());
        instructor.setShow_in_slider(saveInstructorDto.show_in_slider());
        instructorRepository.save(instructor);
    }

    @Transactional
    @Override
    public void deleteInstructor(long instructorId) {
        Optional<Instructor> optionalInstructor = instructorRepository.findById(instructorId);
        if (optionalInstructor.isEmpty()) {
            throw new EntityNotFoundException("Instructor not found for ID: " + instructorId);
        }

        Instructor instructor = optionalInstructor.get();
        instructor.setDeletedAt(LocalDateTime.now());
        instructorRepository.save(instructor);
    }

    @Transactional
    @Override
    public void returnInstructor(long instructorId) {
        Optional<Instructor> optionalInstructor = instructorRepository.findById(instructorId);
        if (optionalInstructor.isEmpty()) {
            throw new EntityNotFoundException("Instructor not found for ID: " + instructorId);
        }

        Instructor instructor = optionalInstructor.get();
        instructor.setDeletedAt(null);
        instructorRepository.save(instructor);
    }

    @Transactional
    @Override
    public void updateInstructor(SaveInstructorDto saveInstructorDto, long instructorId) {
        Optional<Instructor> optionalInstructor = instructorRepository.findById(instructorId);
        if (optionalInstructor.isEmpty()) {
            throw new EntityNotFoundException("Instructor not found for ID: " + instructorId);
        }

        Instructor instructor = optionalInstructor.get();
        instructor.setTeacher_name(saveInstructorDto.teacher_name());
        instructor.setDescription(saveInstructorDto.description());
        instructor.setImage_url(saveInstructorDto.image_url());
        instructor.setInstruments(saveInstructorDto.instruments());
        instructor.setShow_in_slider(saveInstructorDto.show_in_slider());
        instructorRepository.save(instructor);
    }
}

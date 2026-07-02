package admin.service;

import admin.Dto.SaveInstructorDto;

public interface InstructorService {
    void addInstrument(String name);
    void deleteInstrument(long instrumentId);
    void returnInstrument(long instrumentId);
    void addInstructor(SaveInstructorDto saveInstructorDto);
    void deleteInstructor(long instructorId);
    void returnInstructor(long instructorId);
    void updateInstructor(SaveInstructorDto saveInstructorDto, long instructorId);
}

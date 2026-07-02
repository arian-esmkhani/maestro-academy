package Harmonia.service;

import Harmonia.dto.SaveProfileDto;
import Harmonia.model.Profile;

import java.util.Optional;

public interface ProfileService {
    //Profile is for user details
    Optional<Profile> findProfileById(long userId);
    void saveProfile(SaveProfileDto saveProfileDto, long userId);
    boolean existedProfileById(long userId);
}

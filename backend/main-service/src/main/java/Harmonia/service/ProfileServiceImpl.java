package Harmonia.service;

import Harmonia.dto.SaveProfileDto;
import Harmonia.model.Profile;
import Harmonia.repository.ProfileRepo;
import lombok.RequiredArgsConstructor;
import org.springframework.cache.annotation.CacheEvict;
import org.springframework.cache.annotation.Cacheable;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.Optional;

@Service
@RequiredArgsConstructor
public class ProfileServiceImpl implements ProfileService{
    private final ProfileRepo profileRepo;

    @Transactional(readOnly = true)
    @Override
    @Cacheable(value = "user", key = "'findProfileById' + #userId")
    public Optional<Profile> findProfileById(long userId) {
        return profileRepo.findById(userId);
    }

    @Transactional
    @Override
    @CacheEvict(value = "user", key = "'findProfileById' + #userId")
    public void saveProfile(SaveProfileDto saveProfileDto, long userId) {
        Profile profile = new Profile();
        profile.setId(userId);
        profile.setUser_id(userId);
        profile.setFull_name(saveProfileDto.fool_name());
        profile.setGender(saveProfileDto.gender());
        profile.setPhone_number(saveProfileDto.phone_number());
        profile.setInstruments(saveProfileDto.instruments());
        profileRepo.save(profile);
    }

    @Transactional
    @Override
    public boolean existedProfileById(long userId) {
        return profileRepo.existsById(userId);
    }
}

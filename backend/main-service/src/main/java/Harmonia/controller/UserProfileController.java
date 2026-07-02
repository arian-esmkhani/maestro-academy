package Harmonia.controller;

import Harmonia.dto.ApiResponse;
import Harmonia.dto.SaveProfileDto;
import Harmonia.model.Profile;
import Harmonia.service.ProfileService;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.Optional;

@RestController
@RequestMapping("/api/user_profile")
@RequiredArgsConstructor
public class UserProfileController {

    private final ProfileService profileService;

    @GetMapping
    public ResponseEntity<ApiResponse<Profile>> findProfileById(
            @RequestHeader("X-User-ID") Long userId) {
        try {
            Optional<Profile> profile = profileService.findProfileById(userId);
            if (profile.isEmpty()) {
                return ResponseEntity.ok(
                        new ApiResponse<>(
                                false,
                                "Profile not found",
                                null
                        ));
            }

            return ResponseEntity.ok(
                    new ApiResponse<>(
                            true,
                            "Profile retrieved successfully",
                            profile.get()
                    )
            );
        } catch (Exception e) {
            return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR)
                    .body(new ApiResponse<>(
                            false,
                            "Error retrieving profile: " + e.getMessage(),
                            null
                    ));
        }
    }

    @PostMapping("/save")
    public ResponseEntity<ApiResponse<Void>> saveProfile(
            @RequestHeader("X-User-ID") Long userId,
            @Valid @RequestBody SaveProfileDto saveProfileDto) {
        try {
            profileService.saveProfile(saveProfileDto, userId);
            return ResponseEntity.ok(
                    new ApiResponse<>(
                            true,
                            "Profile saved successfully",
                            null
                    )
            );
        } catch (Exception e) {
            return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR)
                    .body(new ApiResponse<>(
                            false,
                            "Error saving profile: " + e.getMessage(),
                            null
                    ));
        }
    }

    @GetMapping("/existed")
    public boolean existedProfileById (
            @RequestHeader("X-User-ID") Long userId) {

        if (userId == null) {
            throw new IllegalArgumentException("User ID is missing");
        }
        return profileService.existedProfileById(userId);
    }
}
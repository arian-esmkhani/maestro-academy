import { ApiResponse } from "../types/api";
import { ProfileDto, SaveProfileDto } from "../types/profile";

export const profileService = {
    async findProfileById() {
            const response = await fetch(`/api/user_profile`, {
                credentials: 'include',
            });
            if (!response.ok) throw new Error('Failed to fetch Profile');
            return response.json() as Promise<ApiResponse<ProfileDto>>;
        },

    async saveProfile(saveProfileDto: SaveProfileDto) {
            const response = await fetch(`/api/user_profile/save` , {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                credentials: 'include',
                body: JSON.stringify(saveProfileDto),
            });
            if (!response.ok) throw new Error('Failed to save Profile');
            return response.json() as Promise<ApiResponse<void>>;
        },

    async existedProfile() {
            const response = await fetch(`/api/user_profile/existed`, {
                credentials: 'include',
            });
            if (!response.ok) throw new Error('Failed to check profile existence'); 
            return response.json() as Promise<boolean>;
        },
}
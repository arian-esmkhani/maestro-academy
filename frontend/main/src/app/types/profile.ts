export interface ProfileDto {
    id: number;
    user_id: number;
    full_name: string;
    gender: string;
    phone_number: string;
    instruments?: string;
    createAt: string;
    updateAt?: string;
    deletedAt?: string;
}

export interface SaveProfileDto {
    fool_name: string;
    gender?: string;
    phone_number: string;
    instruments?: string;
}
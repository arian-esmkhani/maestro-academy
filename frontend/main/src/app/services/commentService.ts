import { ApiResponse } from './../types/api';
import { CommentDto } from './../types/comment';

export interface CourseComment {
    id: string;
    username: string;
    courseTitle: string;
    comment: string;
    createdAt: string;
    approved: boolean;
}

export const commentService = {
        async findAllComment() {
            const response = await fetch(`/api/comment/find`, {
                method: 'GET',
                credentials: 'include',
            });
            if (!response.ok) throw new Error('Failed to fetch comments');
            return response.json() as Promise<ApiResponse<CourseComment[]>>;
    },

    async saveComment(commentDto: CommentDto) {
        const response = await fetch(`/api/comment/save`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            credentials: 'include',
            body: JSON.stringify(commentDto),
        });
        if (response.status === 401 || (response.redirected && response.url.includes('http://localhost:3000/login'))) {
            throw new Error('UNAUTHORIZED');
        }
        if (!response.ok) throw new Error('Failed to save comment');
        return response.json() as Promise<ApiResponse<void>>;
    },
}
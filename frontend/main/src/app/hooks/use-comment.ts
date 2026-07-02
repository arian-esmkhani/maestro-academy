import { useState } from 'react';
import { commentService, type CourseComment } from '../services/commentService';
import type { CommentDto } from '../types/comment';
import { useRouter } from 'next/navigation';

export const useComments = () => {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const router = useRouter();
  const handleAuthError = () => {
    router.push('http://localhost:3000/login');
    return false;
  };

  const findAllComment = async () => {
    setLoading(true);
    setError(null);
    try {
      const result = await commentService.findAllComment();
      if (!result.success) throw new Error(result.message);
      return result.data || [];
    } catch (err) {
      setError(err instanceof Error ? err.message : 'An error occurred');
      return [];
    } finally {
      setLoading(false);
    }
  };

  const saveComment = async (commentDto: CommentDto) => {
    setLoading(true);
    setError(null);
    try {
      const result = await commentService.saveComment(commentDto);
      if (!result.success) throw new Error(result.message);
      return result;
    } catch (err) {
      if (err instanceof Error && err.message === 'UNAUTHORIZED') {
        return handleAuthError();
      }
      setError(err instanceof Error ? err.message : 'An error occurred');
      return null;
    } finally {
      setLoading(false);
    }
  };

  return {
    loading,
    error,
    findAllComment,
    saveComment
  };
};
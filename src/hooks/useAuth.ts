import { useEffect } from 'react';
import { useSessionStore } from '@/lib/stores/sessionStore';
import { supabase, getCurrentUser } from '@/lib/supabase';

export const useAuth = () => {
  const { user, isLoading, setUser, setIsLoading } = useSessionStore();

  useEffect(() => {
    const initializeAuth = async () => {
      try {
        const { data, error } = await getCurrentUser();
        if (error) {
          console.error('Failed to get user:', error);
        } else {
          setUser(data?.user || null);
        }
      } finally {
        setIsLoading(false);
      }
    };

    initializeAuth();

    // Subscribe to auth changes
    const {
      data: { subscription },
    } = supabase.auth.onAuthStateChange((_event, session) => {
      setUser(session?.user || null);
    });

    return () => {
      subscription?.unsubscribe();
    };
  }, [setUser, setIsLoading]);

  return { user, isLoading };
};

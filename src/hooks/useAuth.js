import { useState, useEffect } from 'react';
import { auth } from '../firebase/config';
import { onAuthStateChanged } from 'firebase/auth';

export const useAuth = () => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    try {
      const unsubscribe = onAuthStateChanged(auth, (currentUser) => {
        clearTimeout(timeoutId);
        setUser(currentUser);
        setLoading(false);
      }, (error) => {
        setLoading(false);
      });

      // Failsafe: If Firebase doesn't respond in 4s, stop loading
      const timeoutId = setTimeout(() => {
        setLoading(false);
      }, 4000);

      return () => {
        unsubscribe();
        clearTimeout(timeoutId);
      };
    } catch (e) {
      setLoading(false);
    }
  }, []);

  return { user, loading };
};
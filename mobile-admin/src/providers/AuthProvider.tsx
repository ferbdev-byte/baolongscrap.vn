import React, { createContext, useContext, useEffect, useState } from 'react';
import { supabase } from '@/src/lib/supabase';
import { usePushNotifications } from '@/src/hooks/usePushNotifications';
import { Platform } from 'react-native';

const AuthContext = createContext<any>({});

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<any>(null);
  const [userRole, setUserRole] = useState<'admin' | 'employee' | 'driver' | null>(null);
  const [loading, setLoading] = useState(true);

  const fetchUserRole = async (userId: string) => {
    const { data } = await supabase
      .from('user_roles')
      .select('role')
      .eq('user_id', userId)
      .single();
    if (data) {
      setUserRole((userId === '199b2473-1d81-4721-8696-8c9cb48cae4e' || userId === '3b94d735-6570-4608-921b-54937ec151be') ? 'admin' : data.role);
    } else {
      setUserRole((userId === '199b2473-1d81-4721-8696-8c9cb48cae4e' || userId === '3b94d735-6570-4608-921b-54937ec151be') ? 'admin' : null);
    }
  };
  const { expoPushToken } = usePushNotifications();

  useEffect(() => {
    // Check active session
    supabase.auth.getSession().then(({ data: { session } }) => {
      const currentUser = session?.user ?? null;
      setUser(currentUser);
      if (currentUser) {
        fetchUserRole(currentUser.id).finally(() => setLoading(false));
      } else {
        setUserRole(null);
        setLoading(false);
      }
    });

    // Listen for auth changes
    const { data: { subscription } } = supabase.auth.onAuthStateChange((_event, session) => {
      const currentUser = session?.user ?? null;
      setUser(currentUser);
      if (currentUser) {
        fetchUserRole(currentUser.id).finally(() => setLoading(false));
      } else {
        setUserRole(null);
        setLoading(false);
      }
    });

    return () => subscription.unsubscribe();
  }, []);

  // Register push token when user is logged in
  useEffect(() => {
    if (user && expoPushToken?.data) {
      const registerToken = async () => {
        try {
          const { error } = await supabase
            .from('admin_devices')
            .upsert({
              user_id: user.id,
              push_token: expoPushToken.data,
              platform: Platform.OS,
              updated_at: new Date().toISOString(),
            }, { onConflict: 'user_id, push_token' });
            
          if (error) console.error('Error saving push token:', error);
        } catch (e) {
          console.error('Exception saving push token:', e);
        }
      };
      
      registerToken();
    }
  }, [user, expoPushToken]);

  const logout = async () => {
    // Optimistic UI update to unblock the screen immediately
    setUser(null);
    setUserRole(null);
    try {
      await supabase.auth.signOut();
    } catch (e) {
      console.error('Error in Supabase signOut:', e);
    }
  };

  return (
    <AuthContext.Provider value={{ user, userRole, loading, logout }}>
      {children}
    </AuthContext.Provider>
  );
}

export const useAuth = () => useContext(AuthContext);

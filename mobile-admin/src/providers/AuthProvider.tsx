import React, { createContext, useContext, useEffect, useState } from 'react';
import { supabase } from '@/src/lib/supabase';
import { usePushNotifications } from '@/src/hooks/usePushNotifications';
import { Platform } from 'react-native';

const AuthContext = createContext<any>({});

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<any>(null);
  const [userRole, setUserRole] = useState<'admin' | 'employee' | null>(null);
  const [loading, setLoading] = useState(true);

  const fetchUserRole = async (userId: string) => {
    const { data } = await supabase
      .from('user_roles')
      .select('role')
      .eq('user_id', userId)
      .single();
    if (data) {
      setUserRole(data.role);
    } else {
      setUserRole(null);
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

  return (
    <AuthContext.Provider value={{ user, userRole, loading }}>
      {children}
    </AuthContext.Provider>
  );
}

export const useAuth = () => useContext(AuthContext);

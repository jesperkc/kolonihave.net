import { useNavigate } from "@solidjs/router";
import { createClient, SupabaseClient, User } from "@supabase/supabase-js";
import { createSignal, createContext, useContext, Accessor, Setter, createEffect, JSXElement } from "solid-js";
import { fetchCurrentUserProfile, IfetchCurrentUserProfile } from "~/database/user.api";
import { supabase } from "~/supabaseClient";
import { Profile } from "~/types";

// Types
type AuthContextType = {
  user: () => User | null;
  profile: () => IfetchCurrentUserProfile | null;
  isLoading: () => boolean;
  signIn: (email: string, password: string) => Promise<void>;
  signUp: (email: string, password: string) => Promise<void>;
  logout: () => Promise<void>;
  redirectIfLoggedOut: () => void;
};

// Create the context
const AuthContext = createContext<AuthContextType>();

// Provider props type
type AuthProviderProps = {
  children: JSXElement;
  supabaseUrl: string;
  supabaseKey: string;
};

export default function AuthContextProvider(props: any) {
  const [user, setUser] = createSignal<User | null>(null);
  const [profile, setProfile] = createSignal<IfetchCurrentUserProfile | null>(null);
  const [isLoading, setIsLoading] = createSignal(true);
  const navigate = useNavigate();

  // Initialize auth state
  createEffect(() => {
    // Get initial session
    supabase.auth.getSession().then(({ data: { session } }) => {
      setUser(session?.user ?? null);
      setIsLoading(false);
    });

    // Listen for auth changes
    const {
      data: { subscription },
    } = supabase.auth.onAuthStateChange((_event, session) => {
      setUser(session?.user ?? null);
      fetchUserData();
    });

    // Cleanup subscription
    return () => subscription.unsubscribe();
  });

  const fetchUserData = async () => {
    setIsLoading(true);
    const data = await fetchCurrentUserProfile();
    console.log("fetchUserData", data);
    setProfile(data);
    setIsLoading(false);
    return data;
  };

  const signIn = async (email: string, password: string) => {
    const { error } = await supabase.auth.signInWithPassword({
      email,
      password,
    });
    if (error) throw error;
  };

  const signUp = async (email: string, password: string) => {
    const { error } = await supabase.auth.signUp({
      email,
      password,
    });
    if (error) throw error;
  };

  const logout = async () => {
    const { error } = await supabase.auth.signOut();
    if (error) throw error;
    console.log("signed out");
    navigate("/");
    setUser(null);
  };

  const redirectIfLoggedOut = () => {
    createEffect(() => {
      supabase.auth.getSession().then(({ data: { session } }) => {
        if (!session) {
          document.location.href = "/login/";
        }
      });
    });
  };

  const value = {
    user,
    profile,
    isLoading,
    signIn,
    signUp,
    logout,
    redirectIfLoggedOut,
  };

  return <AuthContext.Provider value={value}>{props.children}</AuthContext.Provider>;
}

// export type AuthContext = {
//   working: Accessor<boolean | null>;
//   user: Accessor<User | null>;
//   isLoggedIn: Accessor<boolean>;
//   setIsLoggedIn: Setter<boolean>;
//   setIsProfileCreated: Setter<boolean>;
//   isProfileCreated: Accessor<boolean>;
//   fetchUserData: () => Promise<User | null>;
//   logout: () => void;
//   redirectIfLoggedOut: () => void;
// };

export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error("useAuth must be used within an AuthProvider");
  }
  return context;
}

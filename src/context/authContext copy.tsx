import { useNavigate } from "@solidjs/router";
import { createSignal, createContext, useContext, Accessor, Setter, createEffect } from "solid-js";
import { fetchCurrentUserProfile, IfetchCurrentUserProfile } from "~/database/user.api";
import { supabase } from "~/supabaseClient";
import { Profile } from "~/types";

const UseAuth = createContext<AuthContext>();

export default function AuthContextProvider(props: any) {
  const [working, setWorking] = createSignal<boolean | null>(null);
  const [user, setUser] = createSignal<IfetchCurrentUserProfile | null>(null);
  const [isLoggedIn, setIsLoggedIn] = createSignal(false);
  const [isProfileCreated, setIsProfileCreated] = createSignal(false);
  const navigate = useNavigate();

  const fetchUserData = async () => {
    setWorking(true);
    const data = await fetchCurrentUserProfile();
    console.log("fetchUserData", data);
    setUser(data);
    setWorking(false);
    return data;
  };

  // fetchUserData();

  const logout = () => {
    supabase.auth.signOut().then(() => {
      console.log("signed out");
      navigate("/");
      setUser(null);
    });
  };

  // createEffect(() => {
  supabase.auth.onAuthStateChange((_event, session) => {
    console.log("AuthWrapper onAuthStateChange", session);
    if (!session) {
      setUser(null);
    } else {
      fetchUserData();
    }
  });
  // });

  const redirectIfLoggedOut = () => {
    createEffect(() => {
      supabase.auth.getSession().then(({ data: { session } }) => {
        if (!session) {
          document.location.href = "/login/";
        }
      });
    });
  };

  return (
    <UseAuth.Provider
      value={{
        working,
        user,
        isLoggedIn,
        setIsLoggedIn,
        setIsProfileCreated,
        isProfileCreated,
        fetchUserData,
        logout,
        redirectIfLoggedOut,
      }}
    >
      {props.children}
    </UseAuth.Provider>
  );
}

export type AuthContext = {
  working: Accessor<boolean | null>;
  user: Accessor<IfetchCurrentUserProfile | null>;
  isLoggedIn: Accessor<boolean>;
  setIsLoggedIn: Setter<boolean>;
  setIsProfileCreated: Setter<boolean>;
  isProfileCreated: Accessor<boolean>;
  fetchUserData: () => Promise<IfetchCurrentUserProfile | null>;
  logout: () => void;
  redirectIfLoggedOut: () => void;
};

// export const useAuth = () => useContext(UseAuth);

export const useAuth = () => {
  const context = useContext(UseAuth);
  if (!context) throw new Error("CartContext is not valid");
  return context;
};

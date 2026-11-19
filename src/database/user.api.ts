import { supabase } from "~/supabaseClient";
import { Profile } from "~/types";

interface IgetProfile {
  data?: {
      username: any;
      first_name: any;
      avatar_url: any;
  };
  error?: any;
}

export const getProfile = async (date: any): Promise<IgetProfile> => {
  try {
    const { data: session } = await supabase.auth.getSession()
    console.log('getProfile session',session)
    if (!session.session) return {};
    const { data: profileData, error: profileError } = await supabase.from("profiles").select(`username, first_name, avatar_url`).eq("id", session.session.user.id).single();

    console.log(profileData, profileError)
    if (profileError) throw profileError;
    return {data: profileData, error: null};
  } catch (err) {
    return {error: err};
  }
};

export interface IfetchCurrentUserProfile {
  user?: any;
  profile?: Profile;
  error?: any;
}

export const fetchCurrentUserProfile = async (): Promise<IfetchCurrentUserProfile | null> => {
  const { data: {session} } = await supabase.auth.getSession();
  console.log('fetchCurrentUserProfile',session);
  const user_id = session?.user.id;
  if (!user_id) return null;
  const response = await supabase
    .from("profiles")
    .select("*")
    .eq("id", user_id).single();
  if (response.data) {
    return {user: session?.user, profile: response.data};
  } else {
    return null;
  }
};

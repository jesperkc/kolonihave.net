// import { useParams } from "@solidjs/router";
import { createEffect, createResource } from "solid-js";
import Account from "~/components/profile/Account";
import { useAuth } from "~/context/authContext";
// import { getProfile } from "~/database/user.api";
import { supabase } from "~/supabaseClient";

// const getProfileData = async (date: Date) => {
//   const { data, error } = await getProfile(date);
//   console.log("ProfilePage getThreadData", data);
//   if (data) {
//     return data;
//   }
// };

const ProfilePage = () => {
  const { redirectIfLoggedOut } = useAuth();

  // const [profileData, { refetch }] = createResource(() => ({ date: new Date() }), getProfileData, {
  //   onHydrated: (a, b) => {
  //     console.log("onHydrated", profileData());
  //   },
  //   ssrLoadFrom: "server",
  // });

  // console.log("profileData.loading", profileData.loading);
  // console.log("profileData.error", profileData.error);

  // const [session, setSession] = createSignal<AuthSession | null>(null);

  redirectIfLoggedOut();

  return (
    <main class="container">
      <Account />
    </main>
  );
};

export default ProfilePage;

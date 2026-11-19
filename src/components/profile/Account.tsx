// import { AuthSession } from "@supabase/supabase-js";
import { Component, createResource, createSignal } from "solid-js";
import { supabase } from "../../supabaseClient";
import { TextField, TextFieldLabel, TextFieldRoot } from "../ui/textfield";
import { Button } from "../ui/button";
import { getProfile } from "~/database/user.api";
import { useAuth } from "~/context/authContext";

const Account: Component = () => {
  const { user, profile, logout } = useAuth();

  console.log("profile", profile());

  const [loading, setLoading] = createSignal(false);
  const [username, setUsername] = createSignal<string | null>(null);
  const [fullname, setFullname] = createSignal<string | null>(null);
  const [avatarUrl, setAvatarUrl] = createSignal<string | null>(null);

  // createEffect(() => {
  //   getProfile();
  // });

  // const getProfile = async () => {
  //   try {
  //     setLoading(true);
  //     const { user } = session;

  //     const { data, error, status } = await supabase.from("profiles").select(`username, first_name, avatar_url`).eq("id", user.id).single();

  //     if (error && status !== 406) {
  //       throw error;
  //     }

  //     if (data) {
  //       setUsername(data.username);
  //       setFullname(data.first_name);
  //       setAvatarUrl(data.avatar_url);
  //     }
  //   } catch (error) {
  //     if (error instanceof Error) {
  //       alert(error.message);
  //     }
  //   } finally {
  //     setLoading(false);
  //   }
  // };
  const updateProfile = async (e: Event) => {};
  // const updateProfile = async (e: Event) => {
  //   e.preventDefault();

  //   try {
  //     setLoading(true);
  //     const { user } = session;

  //     const updates = {
  //       id: user.id,
  //       username: username(),
  //       website: fullname(),
  //       avatar_url: avatarUrl(),
  //       updated_at: new Date().toISOString(),
  //     };

  //     const { error } = await supabase.from("profiles").upsert(updates);

  //     if (error) {
  //       throw error;
  //     }
  //   } catch (error) {
  //     if (error instanceof Error) {
  //       alert(error.message);
  //     }
  //   } finally {
  //     setLoading(false);
  //   }
  // };

  return (
    <div aria-live="polite">
      <form onSubmit={updateProfile} class="form-widget">
        <div class="space-y-6">
          <TextFieldRoot class="w-full max-w-xs">
            <TextFieldLabel for="first_name">Navn</TextFieldLabel>
            <TextField
              id="first_name"
              placeholder="Navn"
              value={profile()?.profile?.first_name}
              onInput={(e: InputEvent) => setFullname((e.currentTarget as HTMLInputElement).value)}
              required
              min={3}
              max={100}
            />
          </TextFieldRoot>

          <div class="flex justify-start space-x-4">
            <Button type="submit" class="button primary block" disabled={loading()}>
              {loading() ? "Saving ..." : "Update profile"}
            </Button>
            <Button type="button" variant="outline" onClick={() => logout()}>
              Sign Out
            </Button>
          </div>
        </div>
      </form>
    </div>
  );
};

export default Account;

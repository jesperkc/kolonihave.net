import { supabase } from "~/supabaseClient";
import { Auth } from "@supabase/auth-ui-solid";
import { I18nVariables, ThemeSupa } from "@supabase/auth-ui-shared";
import { createEffect } from "solid-js";
import { useNavigate } from "@solidjs/router";

export const UserAuthForm = () => {
  const navigate = useNavigate();

  createEffect(() => {
    supabase.auth.onAuthStateChange((_event, session) => {
      console.log("AuthWrapper onAuthStateChange", session);
      if (session) {
        navigate("/profil");
      }
    });
  });
  return (
    <div>
      <div>
        <div id="UserAuthForm">
          <Auth
            supabaseClient={supabase}
            redirectTo="/profil"
            appearance={{
              theme: ThemeSupa,
              style: {
                // button: {
                //   'border-radius': customBorderRadius(),
                //   'border-color': 'rgba(0,0,0,0)',
                // },
              },
              variables: {
                default: {
                  colors: {
                    // brand: customButtonColor(), brandAccent: `gray`
                  },
                },
              },
            }}
            providers={["apple", "google", "github"]}
            localization={{
              variables: danish,
            }}
            // socialLayout={customSocialLayout()}
            // theme={customTheme()}
          />
        </div>
      </div>
    </div>
  );
};

const danish: I18nVariables = {
  sign_up: {
    email_label: "E-mail",
    password_label: "Adgangskode",
    email_input_placeholder: "Indtast din e-mail",
    password_input_placeholder: "Indtast din adgangskode",
    button_label: "Opret konto",
    loading_button_label: "Opretter konto",
    social_provider_text: "eller log ind med en trediepart",
    link_text: "Opret en konto",
    confirmation_text: "En bekræftelses-e-mail er blevet sendt",
  },
  sign_in: {
    email_label: "E-mail",
    password_label: "Adgangskode",
    email_input_placeholder: "Indtast din e-mail",
    password_input_placeholder: "Indtast din adgangskode",
    button_label: "Log ind",
    loading_button_label: "Logger ind",
    social_provider_text: "eller log ind med en trediepart",
    link_text: "Har du ikke en konto?",
  },
  magic_link: {
    email_input_label: "E-mail",
    email_input_placeholder: "Indtast din e-mail",
    button_label: "Send magisk link",
    loading_button_label: "Sender magisk link",
    link_text: "Log ind med magisk link",
    confirmation_text: "En magisk log ind-link er blevet sendt til",
    empty_email_address: "Indtast venligst en e-mail-adresse",
  },
  forgotten_password: {
    email_label: "E-mail",
    password_label: "Adgangskode",
    email_input_placeholder: "Indtast din e-mail",
    button_label: "Nulstil adgangskode",
    loading_button_label: "Nulstiller adgangskode",
    link_text: "Har du glemt din adgangskode?",
    confirmation_text: "En nulstillings-e-mail er blevet sendt til",
  },
  update_password: {
    password_label: "Adgangskode",
    password_input_placeholder: "Indtast din adgangskode",
    button_label: "Opdater adgangskode",
    loading_button_label: "Opdaterer adgangskode",
    confirmation_text: "Din adgangskode er blevet opdateret",
  },
  verify_otp: {
    email_input_label: "E-mail",
    email_input_placeholder: "Indtast din e-mail",
    phone_input_label: "Telefonnummer",
    phone_input_placeholder: "Indtast dit telefonnummer",
    // token_input_label: "Token",
    // token_input_placeholder: string;
    button_label: "Bekræft",
    loading_button_label: "Bekræfter",
  },
};

import { Component, createSignal } from "solid-js";
import { UserAuthForm } from "./profile/user-auto-form";

const LoginPage: Component = () => {
  return (
    <main>
      <div class="flex w-full flex-col justify-center space-y-6 sm:w-[350px]">
        <UserAuthForm />
      </div>
    </main>
  );
};

export default LoginPage;

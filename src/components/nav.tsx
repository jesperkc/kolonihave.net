// import { useAuthState } from "react-firebase-hooks/auth";
// import { auth, db } from "../firebase.config";
import { A } from "@solidjs/router";
import { BirdHouseIcon24, PersonIcon24, ToolIcon24, ChatIcon24 } from "./icons";
// import LinkArrowSvg from "/src/assets/svg/icon-linkarrow.svg";
import WobblyLine from "./wobbly-line";

const Nav = ({ user }: { user: any }) => {
  // const [user] = useAuthState(auth);
  return (
    <nav>
      <div class="flex">
        <div class="flex" style={{ gap: "20px" }}>
          <A href={"/"} end={true}>
            <BirdHouseIcon24 />
          </A>
          <A href={"/forum"}>
            <ChatIcon24 />
          </A>
        </div>

        <div class="logo">
          <a href={"/"}>Kolonihave.net</a>
        </div>
        <div class="flex" style={{ gap: "20px" }}>
          <A href={"/profil"}>
            <PersonIcon24 />
          </A>
          <A href={"/blog"}>
            <ToolIcon24 />
          </A>
        </div>
      </div>
      <WobblyLine class={"wobbly"} />
    </nav>
  );
};

export default Nav;

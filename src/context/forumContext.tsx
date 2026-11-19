import { createSignal, createContext, useContext, Accessor, Setter, createEffect } from "solid-js";

const UseForum = createContext<ForumContext>();

export default function ForumContextProvider(props: any) {
  const [dataShouldRefresh, setDataShouldRefresh] = createSignal(new Date().getTime());

  return (
    <UseForum.Provider
      value={{
        dataShouldRefresh,
        setDataShouldRefresh,
      }}
    >
      {props.children}
    </UseForum.Provider>
  );
}

export type ForumContext = {
  dataShouldRefresh: Accessor<number>;
  setDataShouldRefresh: Setter<number>;
};

// export const useAuth = () => useContext(UseAuth);

export const useForum = () => {
  const context = useContext(UseForum);
  if (!context) throw new Error("ForumContext is not valid");
  return context;
};

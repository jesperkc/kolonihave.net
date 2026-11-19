import { createSignal, createEffect, For, Suspense } from "solid-js";
import { createStore } from "solid-js/store";
import { TextField, TextFieldLabel, TextFieldRoot } from "@/components/ui/textfield";
import { TextArea } from "@/components/ui/textarea";

type genericpost = {
  user: string;
  message: string;
};

const TitlePage = () => {
  const [title, setTitle] = createSignal("");

  const [question, setQuestion] = createSignal(
    "Hej alle. Jeg har et kæmpe problem med snegle og dræbersnegle i min have. De æder alt, hvad de kommer i nærheden af, og jeg er ved at miste modet. Jeg har prøvet at lægge øl-fælder, kaffegrums, æggeskaller og kobbertape, men intet virker. Er der nogen, der har et mirakelmiddel mod disse slimede skadedyr?"
  );
  const [loading, setLoading] = createSignal(false);
  const [error, setError] = createSignal(null);

  const generateTitle = (question: string) => {
    setLoading(true);

    fetch("/api/thread-title", {
      method: "post",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ question: question }),
    })
      .then((response) => response.json())
      .then((data) => {
        console.log("data", data);
        if (data.response.choices) {
          const message = data.response.choices[0].message.content;
          console.log("message", message);
          setTitle(message);
          // setPosts((currentPosts) => [
          //   ...currentPosts,
          //   {
          //     user: person,
          //     message: message.message,
          //   },
          // ]);
        }
        setLoading(false);
      })
      .catch((error) => {
        setError(error);
        setLoading(false);
      });
  };

  return (
    <div>
      <h3>{title()}</h3>
      <TextFieldRoot class="w-full">
        <TextFieldLabel>Question</TextFieldLabel>

        <TextArea
          value={question()}
          onInput={(e: InputEvent) => setQuestion((e.target as HTMLTextAreaElement).value)}
          min={10}
          rows={5}
        ></TextArea>
      </TextFieldRoot>
      <button
        onClick={() => {
          generateTitle(question());
        }}
      >
        Generate title
      </button>
    </div>
  );
};

export default TitlePage;

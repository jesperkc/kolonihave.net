import { createSignal, createEffect, For, Suspense } from "solid-js";
import { createStore } from "solid-js/store";
import users from "./users";

type genericpost = {
  user: string;
  message: string;
};

const TestPage = () => {
  const [posts, setPosts] = createStore<genericpost[]>([]);

  const [loading, setLoading] = createSignal(false);
  const [error, setError] = createSignal(null);

  const generateQuestion = (person: string) => {
    setLoading(true);

    fetch("/api/question", {
      method: "post",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ thread: [], user: person }),
    })
      .then((response) => response.json())
      .then((data) => {
        console.log("data", data);
        if (data.response.choices) {
          const message = JSON.parse(data.response.choices[0].message.content);
          console.log("message", message);
          setPosts((currentPosts) => [
            ...currentPosts,
            {
              user: person,
              message: message.message,
            },
          ]);
        }
        setLoading(false);
      })
      .catch((error) => {
        setError(error);
        setLoading(false);
      });
  };

  const answerQuestion = (person: string) => {
    setLoading(true);

    fetch("/api/question", {
      method: "post",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ thread: posts, user: person }),
    })
      .then((response) => response.json())
      .then((data) => {
        console.log(data);
        if (data.response.choices) {
          const message = JSON.parse(data.response.choices[0].message.content);
          console.log("message", message);
          setPosts((currentPosts: any) => [
            ...currentPosts,
            {
              user: message.user,
              message: message.message,
            },
          ]);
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
      <button
        onClick={() => {
          generateQuestion("bent");
        }}
      >
        Generate question
      </button>
      <button
        onClick={() => {
          answerQuestion("anna");
        }}
      >
        Anna
      </button>
      <button
        onClick={() => {
          answerQuestion("bent");
        }}
      >
        bent
      </button>
      <button
        onClick={() => {
          answerQuestion("clara");
        }}
      >
        clara
      </button>
      <button
        onClick={() => {
          answerQuestion("david");
        }}
      >
        david
      </button>
      <button
        onClick={() => {
          answerQuestion("eva");
        }}
      >
        eva
      </button>
      {loading() && <div>Loading...</div>}
      {/* {error() && <div>Error: {error().message}</div>} */}
      {!loading() && !error() && (
        <div>
          <For each={posts}>
            {(post) => {
              return (
                <div>
                  {post.message}
                  <hr />
                </div>
              );
            }}
          </For>
          <hr />
        </div>
      )}
    </div>
  );
};

export default TestPage;

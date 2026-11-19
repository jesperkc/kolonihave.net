// components/NewThreadModal.tsx
import { Component, createSignal } from "solid-js";
import { supabase } from "~/supabaseClient";
import { Button } from "@/components/ui/button";
import { TextField, TextFieldLabel, TextFieldRoot } from "@/components/ui/textfield";
import { TextArea } from "@/components/ui/textarea";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { CaretIcon24 } from "../icons";

interface NewThreadModalProps {
  section: string;
  sectionId: string;
  onThreadCreated: (thread: any) => void;
}

export const NewThreadModal: Component<NewThreadModalProps> = (props) => {
  const [isOpen, setIsOpen] = createSignal(false);
  const [title, setTitle] = createSignal("");
  const [content, setContent] = createSignal("");
  const [isLoading, setIsLoading] = createSignal(false);
  const [error, setError] = createSignal<string | null>(null);

  const resetForm = () => {
    setTitle("");
    setContent("");
    setError(null);
  };

  const handleSubmit = async (e: Event) => {
    e.preventDefault();
    setIsLoading(true);
    setError(null);

    try {
      const { data: userData, error: authError } = await supabase.auth.getUser();
      if (authError) throw authError;
      if (!userData.user) throw new Error("Must be logged in to create thread");

      // Start a transaction to create both thread and first post
      const { data: thread, error: threadError } = await supabase
        .from("threads")
        .insert({
          section_id: props.sectionId,
          title: title(),
          author_id: userData.user.id,
        })
        .select(
          `
          *,
          profiles:author_id (
            username,
            avatar_url
          )
        `
        )
        .single();

      if (threadError) throw threadError;

      // Create the first post in the thread
      const { error: postError } = await supabase.from("posts").insert({
        thread_id: thread.id,
        author_id: userData.user.id,
        content: content(),
      });

      if (postError) throw postError;

      props.onThreadCreated(thread);
      setIsOpen(false);
      resetForm();
    } catch (err) {
      setError(err instanceof Error ? err.message : "An error occurred");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <Dialog open={isOpen()} onOpenChange={setIsOpen}>
      <DialogTrigger class="inline-flex items-center justify-center rounded-md text-sm font-medium transition-shadow focus-visible:outline-none focus-visible:ring-1.5 focus-visible:ring-ring disabled:pointer-events-none disabled:opacity-50 bg-primary text-primary-foreground shadow hover:bg-primary/90 h-9 mt-2 px-4 py-2 button-green button-green">
        Skriv indlæg <CaretIcon24 />
      </DialogTrigger>
      <DialogContent class="max-w-[600px]">
        <DialogHeader>
          <DialogTitle>Skriv nyt indlæg i {props.section}</DialogTitle>
        </DialogHeader>
        <form onSubmit={handleSubmit} class="space-y-4">
          <div class="space-y-2">
            <TextFieldRoot class="w-full">
              <TextFieldLabel for="title">Titel</TextFieldLabel>
              <TextField
                id="title"
                value={title()}
                onInput={(e: InputEvent) => setTitle((e.currentTarget as HTMLInputElement).value)}
                required
                min={3}
                max={100}
              />
            </TextFieldRoot>
          </div>

          <div class="space-y-2">
            <TextFieldRoot class="w-full">
              <TextFieldLabel>Besked</TextFieldLabel>
              <TextArea
                id="content"
                value={content()}
                onInput={(e: InputEvent) => setContent((e.target as HTMLTextAreaElement).value)}
                required
                min={10}
                rows={5}
              />
            </TextFieldRoot>
          </div>

          {error() && <div class="text-red-500 text-sm">{error()}</div>}

          <div class="flex justify-end gap-3">
            <Button type="button" variant="outline" onClick={() => setIsOpen(false)}>
              Annuller
            </Button>
            <Button type="submit" disabled={isLoading()}>
              {isLoading() ? "Gemmer" : "Gem"}
            </Button>
          </div>
        </form>
      </DialogContent>
    </Dialog>
  );
};

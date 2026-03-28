import { useMutation } from "@tanstack/react-query";
import { useActor } from "./useActor";

export function useSubmitContact() {
  const { actor } = useActor();
  return useMutation({
    mutationFn: async (data: {
      name: string;
      email: string;
      message: string;
    }) => {
      if (!actor) throw new Error("Backend not available");
      await actor.submitContactMessage({
        name: data.name,
        email: data.email,
        message: data.message,
      });
    },
  });
}

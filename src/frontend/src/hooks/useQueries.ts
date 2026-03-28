import { useMutation } from "@tanstack/react-query";
import { useActor } from "./useActor";

export function useCreateAppointment() {
  const { actor } = useActor();
  return useMutation({
    mutationFn: async ({
      name,
      phone,
      date,
      message,
    }: {
      name: string;
      phone: string;
      date: string;
      message: string;
    }) => {
      if (!actor) throw new Error("Not connected");
      return actor.createAppointment(name, phone, date, message);
    },
  });
}

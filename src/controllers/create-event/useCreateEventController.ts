"use client";

import { useState } from "react";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { useRouter } from "next/navigation";
import { publishEvent, type EventDraft } from "@/use-cases/create-event/publish-event.use-case";

const TOTAL_STEPS = 3;

const DEFAULT_DRAFT: EventDraft = {
  title: "",
  subtitle: "",
  description: "",
  date: new Date(),
  location: "",
  visibility: "public",
  price: 0,
  capacity: 50,
  coverHue: 142,
};

export function useCreateEventController({ onClose }: { onClose: () => void }) {
  const router = useRouter();
  const queryClient = useQueryClient();
  const [step, setStep] = useState(1);
  const [draft, setDraft] = useState<EventDraft>(DEFAULT_DRAFT);

  const patch = (partial: Partial<EventDraft>) => setDraft((d) => ({ ...d, ...partial }));

  const mutation = useMutation({
    mutationFn: () => publishEvent(draft),
    onSuccess: (event) => {
      queryClient.invalidateQueries({ queryKey: ["feed"] });
      queryClient.invalidateQueries({ queryKey: ["my-events"] });
      onClose();
      router.push(`/events/${event.id}`);
    },
  });

  const canAdvance =
    step === 1 ? draft.title.trim().length > 0 && draft.location.trim().length > 0 :
    step === 2 ? true :
    true;

  return {
    step,
    totalSteps: TOTAL_STEPS,
    draft,
    patch,
    canAdvance,
    next: () => setStep((s) => Math.min(s + 1, TOTAL_STEPS)),
    back: () => (step > 1 ? setStep((s) => s - 1) : onClose()),
    publish: () => mutation.mutate(),
    isPublishing: mutation.isPending,
    publishError: mutation.isError ? "Something went wrong. Please try again." : null,
    publishedEvent: mutation.data ?? null,
  };
}

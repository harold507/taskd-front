
"use client";

import {
  createContext,
  useContext,
  useState,
  type ReactNode,
} from "react";

interface Answer {
  id: number;
  text: string;
  correct: boolean;
}

interface Question {
  id: number;
  title: string;
  answers: Answer[];
}

export interface TaskDraft {
  id: number;
  title: string;
  description: string;
  deadline: string;
  attachments: File[];
  skills: string[];
  level: string;
  minBudget: string;
  maxBudget: string;
  questions: Question[];
}

interface OfferDraft {
  title: string;
  minBudget: string;
  maxBudget: string;
  tasks: TaskDraft[];
}

interface OfferCreationContextType {
  draft: OfferDraft;
  currentTaskId: number;
  setCurrentTaskId: (id: number) => void;
  setOfferDetails: (
    data: Partial<Pick<OfferDraft, "title" | "minBudget" | "maxBudget">>
  ) => void;
  updateTask: (id: number, data: Partial<TaskDraft>) => void;
  addTask: () => number;
  removeTask: (id: number) => void;
  resetDraft: () => void;
}

const createEmptyTask = (id: number): TaskDraft => ({
  id,
  title: "",
  description: "",
  deadline: "",
  attachments: [],
  skills: [],
  level: "",
  minBudget: "",
  maxBudget: "",
  questions: [],
});

const createInitialDraft = (): OfferDraft => ({
  title: "",
  minBudget: "",
  maxBudget: "",
  tasks: [createEmptyTask(1)],
});

const OfferCreationContext =
  createContext<OfferCreationContextType | null>(null);

export function OfferCreationProvider({
  children,
}: {
  children: ReactNode;
}) {
  const [draft, setDraft] = useState<OfferDraft>(createInitialDraft);
  const [currentTaskId, setCurrentTaskId] = useState(1);

  const setOfferDetails = (
    data: Partial<Pick<OfferDraft, "title" | "minBudget" | "maxBudget">>
  ) => {
    setDraft((current) => ({
      ...current,
      ...data,
    }));
  };

  const updateTask = (id: number, data: Partial<TaskDraft>) => {
    setDraft((current) => ({
      ...current,
      tasks: current.tasks.map((task) =>
        task.id === id ? { ...task, ...data } : task
      ),
    }));
  };

  const addTask = () => {
    const newTaskId =
      Math.max(0, ...draft.tasks.map((task) => task.id)) + 1;

    setDraft((current) => ({
      ...current,
      tasks: [...current.tasks, createEmptyTask(newTaskId)],
    }));

    setCurrentTaskId(newTaskId);

    return newTaskId;
  };

  const removeTask = (id: number) => {
    if (draft.tasks.length <= 1) {
      return;
    }

    const remainingTasks = draft.tasks.filter((task) => task.id !== id);

    if (remainingTasks.length === draft.tasks.length) {
      return;
    }

    setDraft((current) => ({
      ...current,
      tasks: current.tasks.filter((task) => task.id !== id),
    }));

    if (currentTaskId === id) {
      setCurrentTaskId(remainingTasks[0].id);
    }
  };

  const resetDraft = () => {
    setDraft(createInitialDraft());
    setCurrentTaskId(1);
  };

  return (
    <OfferCreationContext.Provider
      value={{
        draft,
        currentTaskId,
        setCurrentTaskId,
        setOfferDetails,
        updateTask,
        addTask,
        removeTask,
        resetDraft,
      }}
    >
      {children}
    </OfferCreationContext.Provider>
  );
}

export function useOfferCreation() {
  const context = useContext(OfferCreationContext);

  if (!context) {
    throw new Error(
      "useOfferCreation doit être utilisé dans OfferCreationProvider."
    );
  }

  return context;
}

export type Status = "todo" | "doing" | "done";

export interface Task {
  id: string;
  title: string;
  status: Status;
  createdAt: number;
}

export type BoardState = Task[];

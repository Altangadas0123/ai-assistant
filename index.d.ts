type ChatTurn = {
  id: string;
  prompt: string;
  answer: string;
};

type Workspace = {
  turns: ChatTurn[];
  pending: boolean;
  send: (prompt: string) => Promise<boolean>;
};
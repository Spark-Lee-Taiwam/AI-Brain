const API_BASE_URL = "http://localhost:8000/api";

export interface Task {
  id: number;
  content: string;
  priority: string;
  status: string;
  source_type: string;
  source_ref?: string;
  created_at: string;
}

export interface ChatResponse {
  answer: string;
  sources: string[];
}

export const api = {
  getTasks: async (): Promise<Task[]> => {
    const res = await fetch(`${API_BASE_URL}/tasks/`);
    return res.json();
  },
  
  updateTaskStatus: async (taskId: number, status: string): Promise<Task> => {
    const res = await fetch(`${API_BASE_URL}/tasks/${taskId}?status=${status}`, {
      method: "PATCH",
    });
    return res.json();
  },

  chat: async (query: string): Promise<ChatResponse> => {
    const res = await fetch(`${API_BASE_URL}/chat/`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ query }),
    });
    return res.json();
  },

  getSettings: async () => {
    const res = await fetch(`${API_BASE_URL}/settings/`);
    return res.json();
  },

  updateSettings: async (monitorPath: string) => {
    const res = await fetch(`${API_BASE_URL}/settings/`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ monitor_path: monitorPath }),
    });
    return res.json();
  }
};

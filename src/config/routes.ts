
export const ROUTES = {
  LANDING: "/",
  LOGIN: "/login",
  DASHBOARD: "/dashboard",
  PET_DETAIL: "/pets/:id",
  EDIT_REPORT: "/pets/:id/edit",
  CREATE_REPORT: "/report/new",
  CHAT: "/chat",
  CHAT_CONVERSATION: "/chat/:conversationId",
  PROFILE: "/profile",
} as const;

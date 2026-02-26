export const env = {
  firebase: {
    apiKey: import.meta.env.VITE_FIREBASE_API_KEY,
    authDomain: import.meta.env.VITE_FIREBASE_AUTH_DOMAIN,
    projectId: import.meta.env.VITE_FIREBASE_PROJECT_ID,
    storageBucket: import.meta.env.VITE_FIREBASE_STORAGE_BUCKET,
    messagingSenderId: import.meta.env.VITE_FIREBASE_MESSAGING_SENDER_ID,
    appId: import.meta.env.VITE_FIREBASE_APP_ID,
  },
  petsApiUrl:
    import.meta.env.VITE_PETS_API_URL || "http://localhost:8000/api",
  chatGraphqlUrl:
    import.meta.env.VITE_CHAT_GRAPHQL_URL || "http://localhost:8080/graphql",
  chatWsUrl:
    import.meta.env.VITE_CHAT_WS_URL || "ws://localhost:8080/ws",
} as const;

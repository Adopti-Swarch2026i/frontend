import { Client } from "@stomp/stompjs";
import { auth } from "../firebase/firebaseConfig";

export function createStompClient(): Client {
  const wsUrl =
    import.meta.env.VITE_CHAT_WS_URL || "ws://localhost:8080/ws";

  const client = new Client({
    brokerURL: wsUrl,
    connectHeaders: {},
    reconnectDelay: 5000,
    heartbeatIncoming: 4000,
    heartbeatOutgoing: 4000,
    beforeConnect: async () => {
      const user = auth?.currentUser;
      if (user) {
        const token = await user.getIdToken();
        client.connectHeaders = { Authorization: `Bearer ${token}` };
      }
    },
  });

  return client;
}

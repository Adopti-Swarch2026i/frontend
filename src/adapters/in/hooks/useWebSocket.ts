import { useEffect, useRef } from "react";
import { useDependencies } from "@/context/DependencyContext";

export function useWebSocket() {
  const { chatRepository } = useDependencies();
  const connectedRef = useRef(false);

  useEffect(() => {
    if (!connectedRef.current) {
      chatRepository.connect();
      connectedRef.current = true;
    }
    return () => {
      chatRepository.disconnect();
      connectedRef.current = false;
    };
  }, [chatRepository]);

  return { chatRepository };
}

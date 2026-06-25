import { useEffect, useState } from "react";
import { createDishSocket } from "../lib/socket";

export function useSocket(onDishUpdated) {
  const [connected, setConnected] = useState(false);

  useEffect(() => {
    const socket = createDishSocket();

    socket.on("connect", () => setConnected(true));
    socket.on("disconnect", () => setConnected(false));
    socket.on("dishUpdated", onDishUpdated);

    socket.connect();

    return () => {
      socket.off("dishUpdated", onDishUpdated);
      socket.disconnect();
    };
  }, [onDishUpdated]);

  return connected;
}


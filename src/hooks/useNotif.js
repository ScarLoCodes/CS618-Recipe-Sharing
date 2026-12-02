import { useState, useEffect } from "react";
import { useSocket } from "../contexts/SocketIOContext.jsx";
export function useNotif() {
  const { socket } = useSocket();
  const [notifications, setNotifications] = useState([]);

  useEffect(() => {
    if (!socket) return;

    function receiveMessage(message) {
      setNotifications((notifications) => [...notifications, message]);
    }

    socket.on("notif.newpost", receiveMessage);
    return () => socket.off("notif.newpost", receiveMessage);
  }, [socket]);
  function sendNotification(message) {
    socket.emit("notif.newpost", message);
  }
  return { notifications, sendNotification };
}

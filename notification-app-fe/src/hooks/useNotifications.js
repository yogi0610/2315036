import { useState, useEffect } from "react";
import { fetchNotifications } from "../api/notifications";

export function useNotifications() {
  const [notifications, setNotifications] = useState([]);
  const total=0;

  useEffect(() => {
    const load = async () => {
      const data = await fetchNotifications();
      setNotifications(data.notifications ?? []);
    };

    load();
  }, []);

  const totalPages = 1;

  return { notifications, total, totalPages, loading: false, error: false };
}

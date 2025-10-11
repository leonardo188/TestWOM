import { useEffect, useRef } from "react";
import { AppState } from "react-native";
import { getToken, removeToken } from "../utils/storage";
import { decodePayload } from "../services/auth";
import { getExpireTime, TOKEN_EXPIRE_TIME } from "@/config/authConfig";

export default function useAuthWatcher(onTokenExpired: () => void) {
  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const appState = useRef(AppState.currentState);

  const clearTimer = () => {
    if (timerRef.current) clearTimeout(timerRef.current);
  };

  const scheduleWatcher = async () => {
    clearTimer();

    const token = await getToken();
    if (!token) return;

    try {
      const decoded = await decodePayload(token);
      const exp = decoded?.exp;
      if (!exp) return;

      const now = Date.now();
      const remaining = exp * 1000 - now;

      if (remaining <= 0) {
        await removeToken();
        onTokenExpired();
        return;
      }

      timerRef.current = setTimeout(async () => {
        await removeToken();
        onTokenExpired();
      }, remaining);
    } catch (err) {
      console.error("[AuthWatcher] Failed to decode:", err);
    }
  };

  useEffect(() => {
    scheduleWatcher();

    const sub = AppState.addEventListener("change", (next) => {
      if (appState.current.match(/inactive|background/) && next === "active") {
        scheduleWatcher();
      }
      appState.current = next;
    });

    const interval = setInterval(() => {
      scheduleWatcher();
    }, TOKEN_EXPIRE_TIME);

    return () => {
      clearTimer();
      clearInterval(interval);
      sub.remove();
    };
  }, [onTokenExpired]);
}

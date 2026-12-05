import { useCallback, useEffect, useState } from "react";
import { request } from "../services/api";

export function useAuth() {
  const [user, setUser] = useState(null);
  const [checking, setChecking] = useState(true);

  useEffect(() => {
    let active = true;
    request("/me")
      .then((profile) => {
        if (active) setUser(profile);
      })
      .catch(() => {
        if (active) setUser(null);
      })
      .finally(() => {
        if (active) setChecking(false);
      });

    return () => {
      active = false;
    };
  }, []);

  const signIn = useCallback((profile) => setUser(profile), []);
  const signOut = useCallback(async () => {
    try {
      await request("/auth/logout", "POST", {});
    } finally {
      setUser(null);
    }
  }, []);

  return { user, setUser, checking, signIn, signOut };
}

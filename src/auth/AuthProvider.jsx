import { useCallback, useEffect, useState } from "react";
import { getMe } from "../api/auth";
import { AuthContext } from "./useAuth";

export default function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [status, setStatus] = useState("loading"); // loading | ready | offline

  // the login cookie survives closing the browser, so ask the server who we are
  const check = useCallback(
    () =>
      getMe()
        .then(({ user }) => {
          setUser(user);
          setStatus("ready");
        })
        .catch((error) => {
          // only a 401 means logged out; a server or network problem does not
          setStatus(error.status === 401 ? "ready" : "offline");
        }),
    [],
  );

  useEffect(() => {
    check();
  }, [check]);

  if (status === "loading") {
    return <p role="status" className="p-10 text-center">Loading...</p>;
  }
  if (status === "offline") {
    return (
      <div role="alert" className="p-10 text-center">
        <p>Can't reach the server.</p>
        <button type="button" className="chip chip-active mt-3 cursor-pointer" onClick={check}>
          Try again
        </button>
      </div>
    );
  }
  return <AuthContext value={{ user, setUser }}>{children}</AuthContext>;
}

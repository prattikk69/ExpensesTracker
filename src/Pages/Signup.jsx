import { Eye, EyeClosed, Lock, Mail, Tag, User, UserCheck, ArrowLeft } from "lucide-react";
import { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { signup } from "../api/auth";
import { useAuth } from "../auth/useAuth";

export default function Signup() {
  const [fullname, setFullName] = useState("");
  const [username, setUserName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [privacy, setPrivacy] = useState(true);

  const [error, setError] = useState("");
  const [isSending, setIsSending] = useState(false);
  const navigate = useNavigate();
  const { setUser } = useAuth();

  async function handleSubmit(e) {
    e.preventDefault();
    setError("");
    setIsSending(true);
    try {
      const { user } = await signup({ fullname, username, email, password });
      setUser(user);
      navigate("/dashboard", { replace: true });
    } catch (err) {
      setError(err.status ? err.message : "Can't reach the server.");
      setIsSending(false);
    }
  }

  function showEyeIcon() {
    const input = document.getElementById("password");
    const icon = document.getElementById("icon");
    if (input.value.length < 1) {
      icon.style.display = "none";
    } else {
      icon.style.display = "block";
    }
  }
  useEffect(() => {
    showEyeIcon();
  }, [password]);

  useEffect(()=>{document.title = "Signup"},[])


  function togglePrivacy() {
    setPrivacy((prev) => !prev);
  }

  return (
    <div
      className="border border-(--color-border) w-[calc(100%-2rem)] max-w-md
      rounded-2xl px-4 sm:px-10 py-5 mx-auto my-8 sm:mt-[8vh] bg-(--color-surface-card) text-(--color-text-primary) shadow-2xl"
    >
      <span className="mb-10 flex items-center justify-between">
        <p className="font-bold text-2xl w-full text-(--color-text-primary)">Signup</p>
        <Link to={"/"} className="flex text-center items-center w-30 text-(--color-text-secondary) hover:text-(--color-primary)">
          <ArrowLeft /> Go back
        </Link>
      </span>
      <form onSubmit={handleSubmit} className="formContainer mx-auto p-2">
        <label htmlFor="fullname" className="flex gap-1 text-(--color-text-primary)">
          <User />
          Full name
        </label>
        <input
          type="text"
          placeholder="John Doe"
          name="fullname"
          id="fullname"
          value={fullname}
          required
          onChange={(e) => setFullName(e.target.value)}
        />
        <label htmlFor="username" className="flex gap-1 text-(--color-text-primary)">
          <Tag />
          User name
        </label>
        <input
          type="text"
          placeholder="Nickname"
          name="username"
          id="username"
          value={username}
          required
          onChange={(e) => setUserName(e.target.value)}
        />
        <label htmlFor="email" className="flex gap-1 text-(--color-text-primary)">
          <Mail />
          Email
        </label>
        <input
          type="email"
          placeholder="example@gmail.com"
          name="email"
          id="email"
          value={email}
          required
          onChange={(e) => setEmail(e.target.value)}
        />
        <div className="relative">
          <span className="flex gap-1 text-(--color-text-primary)">
            <Lock /> <label htmlFor="password">Password</label>
          </span>
          <input
            type={privacy ? "password" : "text"}
            placeholder="**********"
            name="password"
            minLength={8}
            id="password"
            required
            onChange={(e) => setPassword(e.target.value)}
          />
          <span
            id="icon"
            className="absolute top-1/2 right-7 cursor-pointer text-(--color-text-secondary)"
            onClick={togglePrivacy}
          >
            {privacy ? <EyeClosed /> : <Eye />}
          </span>
        </div>
        {error && <p role="alert" className="text-center text-(--color-expense)">{error}</p>}
        <button
          type="submit"
          disabled={isSending}
          className="font-semibold cursor-pointer flex items-center
          justify-center gap-3 text-(--color-text-on-primary) bg-(--color-primary) hover:bg-(--color-primary-hover)"
        >
          <UserCheck /> Create account
        </button>
        <br />
        <p className="text-center text-(--color-text-secondary)">
          Already have an user account?{" "}
          <Link to="../login" className="text-(--color-primary) hover:text-(--color-primary-hover) font-medium">
            Login.
          </Link>
        </p>
        <br />
        <p className="text-center">
          <Link to="/contact" className="text-(--color-primary) hover:underline">Contact the admin</Link>
        </p>
        <br />
        <p className="font-semibold text-center italic text-(--color-text-secondary)">
          Built with React, Tailwind CSS, Express, and MongoDB.
        </p>
      </form>
    </div>
  );
}

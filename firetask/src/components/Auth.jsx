import { useState } from "react";
import { auth } from "../firebase/config";
import {
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
  signInWithPopup,
  GoogleAuthProvider,
  signOut
} from "firebase/auth";

const provider = new GoogleAuthProvider();

export default function Auth({ user }) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [isLogin, setIsLogin] = useState(true);

  const handleAuth = async () => {
    try {
      if (isLogin) {
        await signInWithEmailAndPassword(auth, email, password);
      } else {
        await createUserWithEmailAndPassword(auth, email, password);
      }
    } catch (err) {
      alert(err.message);
    }
  };

  const handleGoogle = () => signInWithPopup(auth, provider);

  if (user) return (
    <div className="user-info">
      <span className="user-email">👤 {user.email}</span>
      <button className="btn-signout" onClick={() => signOut(auth)}>Sign Out</button>
    </div>
  );

  return (
    <div className="auth-card">
      <h2>{isLogin ? "Login" : "Sign Up"}</h2>
      <input value={email} onChange={e => setEmail(e.target.value)} type="email" placeholder="Email" />
      <input value={password} onChange={e => setPassword(e.target.value)} type="password" placeholder="Password" />
      <button className="btn-primary" onClick={handleAuth}>{isLogin ? "Login" : "Sign Up"}</button>
      <button className="btn-google" onClick={handleGoogle}>🔵 Google Sign In</button>
      <p className="toggle-text" onClick={() => setIsLogin(!isLogin)}>
        {isLogin ? "New user? Create account" : "Already have account? Login"}
      </p>
    </div>
  );
}
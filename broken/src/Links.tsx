import { Link } from "wouter";

export default function Links() {
  return (
    <div style={{ display: "flex", gap: 10 }}>
      <Link to="/">Home</Link>
      <Link to="/project/123">Projects</Link>
      <Link to="/not-exists">Not Found</Link>
      <span>Links (not work)</span>
    </div>
  );
}

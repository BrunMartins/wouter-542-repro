import { Link } from "wouter";
import { useHashLocation } from "wouter/use-hash-location";

export default function NavigateButtons() {
  const [, navigate] = useHashLocation();

  return (
    <div style={{ display: "flex", gap: 10 }}>
      <button onClick={() => navigate("/")}>Home</button>
      <button onClick={() => navigate("/project/123")}>Projects</button>
      <button onClick={() => navigate("/not-exists")}>Not Found</button>
      <span>navigate using buttons (normal, works)</span>
    </div>
  );
}

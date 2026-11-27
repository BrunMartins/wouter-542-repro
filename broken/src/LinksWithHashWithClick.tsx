import { Link } from "wouter";
import { useHashLocation } from "wouter/use-hash-location";

export default function LinksWithHashWithClick() {
  const [, navigate] = useHashLocation();
  return (
    <div style={{ display: "flex", gap: 10 }}>
      <Link to="#/" onClick={() => navigate("/")}>
        Home
      </Link>
      <Link to="#/project/123" onClick={() => navigate("/project/123")}>
        Projects
      </Link>
      <Link to="#/not-exists" onClick={() => navigate("/not-exists")}>
        Not Found
      </Link>
      <span>Links with hash with click (weird but works)</span>
    </div>
  );
}

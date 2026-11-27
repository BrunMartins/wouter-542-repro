import { Route, Router, Switch } from "wouter";
import { useHashLocation } from "wouter/use-hash-location";
import Home from "./Home";
import NotFound from "./NotFound";
import Projects from "./Projects";

export default function Routes() {
  return (
    <Router hook={useHashLocation}>
      <Switch>
        <Route path="/" component={Home} />
        <Route path="/project/:projectID" component={Projects} />
        <Route component={NotFound} />
      </Switch>
    </Router>
  );
}

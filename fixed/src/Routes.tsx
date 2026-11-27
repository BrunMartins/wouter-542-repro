import { Route, Switch } from "wouter";
import Home from "./Home";
import NotFound from "./NotFound";
import Projects from "./Projects";

export default function Routes() {
  return (
    <Switch>
      <Route path="/" component={Home} />
      <Route path="/project/:projectID" component={Projects} />
      <Route component={NotFound} />
    </Switch>
  );
}

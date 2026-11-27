import Links from "./Links";
import LinksWithHashWithClick from "./LinksWithHashWithClick";
import LinksWithHash from "./LinksWithHash";
import NavigateButtons from "./NavigateButtons";
import Routes from "./Routes";

export default function App() {
  return (
    <>
      <Links />
      <br />
      <LinksWithHash />
      <br />
      <LinksWithHashWithClick />
      <br />
      <NavigateButtons />
      <br />
      <Routes />
    </>
  );
}

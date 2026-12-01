import "./App.css";
import HeroCanvas from "./components/HeroCanvas";

function App() {
  return (
    <>
      <HeroCanvas style={{ position: "fixed", inset: "0px", zIndex: "-1" }} />
    </>
  );
}

export default App;

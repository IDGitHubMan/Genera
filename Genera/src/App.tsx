import "./App.css";
import SketchCanvas from "./components/SketchCanvas";

function App() {
  return (
    <>
      <SketchCanvas style={{ position: "fixed", inset: "0px", zIndex: "-1" }} />
    </>
  );
}

export default App;

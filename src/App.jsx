import Layout from "./components/Layout";
import DancingCat from "./components/DancingCat";
import AnimationControls from "./components/AnimationControls";
import { useAnimation } from "./hooks/useAnimation";
import "./styles/animations.css";
import "./App.css";

function App() {
  const { isDancing, toggle, speed, setSpeed, duration } = useAnimation(true);

  return (
    <Layout>
      <section className="app">
        <DancingCat isDancing={isDancing} duration={duration} />
        <AnimationControls
          isDancing={isDancing}
          onToggle={toggle}
          speed={speed}
          onSpeedChange={setSpeed}
        />
      </section>
    </Layout>
  );
}

export default App;

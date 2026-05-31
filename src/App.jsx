import { useState } from "react";
import "./App.css";
import { useSpamClassifier } from "./hooks/useSpamClassifier";
import { TabBar } from "./components/TabBar";
import { ClassifyTab } from "./components/tabs/ClassifyTab";
import { EDATab } from "./components/tabs/EDATab";
import { ModelTab } from "./components/tabs/ModelTab";
import { AboutTab } from "./components/tabs/AboutTab";

const TAB_COMPONENTS = {
  classify: ClassifyTab,
  eda: EDATab,
  model: ModelTab,
  about: AboutTab,
};

function App() {
  const [activeTab, setActiveTab] = useState("classify");
  const classifier = useSpamClassifier();
  const ActiveTab = TAB_COMPONENTS[activeTab];

  return (
    <div className="app-shell">
      <header className="app-header">
        <div>
          <p className="eyebrow">SMS Spam Detector</p>
          <h1>Naive Bayes SMS classification in the browser</h1>
          <p className="subtitle">
            Classify incoming messages, inspect model performance, and explore the dataset.
          </p>
        </div>
      </header>

      <main className="app-main">
        <nav className="app-nav">
          <TabBar activeTab={activeTab} onTabChange={setActiveTab} />
        </nav>

        <section className="app-content">
          <ActiveTab {...classifier} />
        </section>
      </main>
    </div>
  );
}

export default App;

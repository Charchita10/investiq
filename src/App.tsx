import { BrowserRouter, Routes, Route } from "react-router-dom";
import { Layout } from "./components/Layout/Layout";
import { Chat } from "./components/Chat/Chat";
import { Quiz } from "./components/Quiz/Quiz";
import { Simulator } from "./components/Simulator/Simulator";
import { Glossary } from "./components/Glossary/Glossary";

function App() {
  return (
    <BrowserRouter>
      <Layout>
        <Routes>
          <Route path="/" element={<Chat />} />
          <Route path="/quiz" element={<Quiz />} />
          <Route path="/simulator" element={<Simulator />} />
          <Route path="/glossary" element={<Glossary />} />
        </Routes>
      </Layout>
    </BrowserRouter>
  );
}

export default App;

import AppRoutes from "./routes/AppRoutes";
import ChatbotWidget from "./components/ChatbotWidget";
import { useEffect } from "react";
import { useSelector } from "react-redux";
import AppearancePanel from "./components/AppearancePanel";

function App() {
  const { theme, fontSize, buttonSize, radius } = useSelector((state) => state.ui);

  useEffect(() => {
    document.documentElement.dataset.theme = theme;
    document.documentElement.dataset.fontSize = fontSize;
    document.documentElement.dataset.buttonSize = buttonSize;
    document.documentElement.dataset.radius = radius;
  }, [theme, fontSize, buttonSize, radius]);

  return (
    <>
      <AppRoutes />
      <ChatbotWidget />
      <AppearancePanel />
    </>
  );
}

export default App;

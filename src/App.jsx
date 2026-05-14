import AppRoutes from "./routes/AppRoutes";
import {ThemeProvider} from "next-themes";
function App() {
  return (
    <ThemeProvider attribute="class" defaultTheme="light" enableSystem={false}>
      <AppRoutes />
    </ThemeProvider>
  );
}

export default App;
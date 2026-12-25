import { Routes, Route } from "react-router";
import { useAuth } from "./context/AuthContext";
import Navbar from "./components/Navbar";
import ProtectedRoute from "./components/ProtectedRoute";
import AuthPage from "./pages/AuthPage";
import JobsApp from "./JobsApp";

function App() {
  const {checking} = useAuth();

  if (checking) {
    return(
      <div className="loading">
        <div className="spinner" />
      </div>
    );
  }

  return (
    <div className="app">
      <Navbar />

        <Routes>
          <Route path="/login" element={<AuthPage mode="login" />} />
          <Route path="/register" element={<AuthPage mode="register" />} />
          <Route path="/*" element={<ProtectedRoute><JobsApp/></ProtectedRoute>} />
        </Routes>
        
    </div>
  );
}

export default App;
import { useContext } from "react";
import { BrowserRouter, Navigate, Route, Routes } from "react-router-dom";
import MainLayout from "./components/layout/MainLayout";
import { AppProvider, AppContext } from "./context/AppContext";
import AssetDetail from "./pages/AssetDetail";
import Explore from "./pages/Explore";
import Home from "./pages/Home";
import Learn from "./pages/Learn";
import AddCrypto from "./pages/AddCrypto";
import Profile from "./pages/Profile";
import SignIn from "./pages/SignIn";
import SignUp from "./pages/SignUp";
import "./App.css";

// Redirects unauthenticated users to /signin
function PrivateRoute({ children }) {
  const { user, authLoading } = useContext(AppContext);
  if (authLoading) return null; // wait for session check before deciding
  return user ? children : <Navigate to="/signin" replace />;
}

function AppRoutes() {
  const { watchlist, toggleWatchlist } = useContext(AppContext);

  return (
    <Routes>
      <Route element={<MainLayout />}>
        <Route path="/" element={<Home watchlist={watchlist} onToggleWatchlist={toggleWatchlist} />} />
        <Route path="/explore" element={<Explore watchlist={watchlist} onToggleWatchlist={toggleWatchlist} />} />
        <Route path="/asset/:assetId" element={<AssetDetail watchlist={watchlist} onToggleWatchlist={toggleWatchlist} />} />
        <Route path="/learn" element={<Learn />} />
        <Route path="/signin" element={<SignIn />} />
        <Route path="/signup" element={<SignUp />} />
        <Route path="/add-crypto" element={<AddCrypto />} />
        <Route
          path="/profile"
          element={
            <PrivateRoute>
              <Profile />
            </PrivateRoute>
          }
        />
      </Route>
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
}

function App() {
  return (
    <AppProvider>
      <BrowserRouter>
        <AppRoutes />
      </BrowserRouter>
    </AppProvider>
  );
}

export default App;

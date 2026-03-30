import { Routes, Route } from "react-router-dom";

import Home from "../pages/Home";
import Feedback from "../pages/Feedback";
import Login from "../pages/Login";
import Upload from "../pages/Upload";
import Library from "../pages/Library";
import Profile from "../pages/Profile";
import Search from "../pages/Search";
import DocumentDetail from "../pages/DocumentDetail";

export default function AppRoutes() {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/login" element={<Login />} />
      <Route path="/upload" element={<Upload />} />
      <Route path="/library" element={<Library />} />
      <Route path="/feedback" element={<Feedback />} />
      <Route path="/profile" element={<Profile />} />
      <Route path="/search" element={<Search />} />
      <Route path="/doc/:id" element={<DocumentDetail />} />
    </Routes>
  );
}

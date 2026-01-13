import { Routes, Route } from "react-router-dom";
import Home from "../pages/Home";
import Notes from "../pages/Notes";
import Tasks from "../pages/Tasks";
import Tags from "../pages/Tags";
import NotFound from "../pages/NotFound";
import Layout from "../components/Layout";
import Login from "../pages/Login";

function RouterConfig() {
  return (
    <div>
      <Routes>
        <Route path="/login" element={<Login />} />
        <Route element={<Layout />}>
          <Route path="/" element={<Home />} />
          <Route path="/notes" element={<Notes />} />
          <Route path="/tasks" element={<Tasks />} />
          <Route path="/tags" element={<Tags />} />
          <Route path="*" element={<NotFound />} />
        </Route>
      </Routes>
    </div>
  );
}

export default RouterConfig;

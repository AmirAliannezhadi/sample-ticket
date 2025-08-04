import { Route, Routes } from "react-router-dom";
import Posts from "./components/templates/Posts";
import PostDetails from "./components/templates/PostDetails";

function App() {
  return (
    <Routes>
      <Route path="/" element={<Posts />} />
      <Route path="/:id" element={<PostDetails />} />
    </Routes>
  );
}

export default App;

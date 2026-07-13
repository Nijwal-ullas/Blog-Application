import {Routes, Route} from "react-router-dom";
import Login from "./pages/Login";
import Register from "./pages/Register";
import BlogList from "./pages/BlogList";
import AddBlog from "./pages/AddBlog";
import EditBlog from "./pages/EditBlog";

function App(){
  return(
    <Routes>
      <Route path="/" element={ <Login /> } />
      <Route path="/register" element={ <Register /> } />
      <Route path="/blogs" element={ <BlogList /> } />
      <Route path="/add" element={ <AddBlog /> } />
      <Route path="/edit/:id" element={ <EditBlog /> } />
    </Routes>
  )
}

export default App;
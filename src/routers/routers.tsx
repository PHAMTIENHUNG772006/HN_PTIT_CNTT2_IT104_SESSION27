import { createBrowserRouter } from "react-router-dom";
// import Navbar from "../components/Navbar";
// import Home from "../components/Home";
// import About from "../components/About";
// import Contact from "../components/Contact";
import ProductList from "../components/ProductList";
import Register from "../components/Register";
import Login from "../components/Login";
import ProductList04 from "../components/ProductList04";
import DetailProduct from "../components/DetailProduct";
import TaskList from "../components/TaskList";
import DetailTask from "../components/DetailTask";
import BolckLayout from "../components/Exercise05/BolckLayout";
import Post from "../components/Exercise05/Post";
import PostDetail from "../components/Exercise05/PostDetail";
import Home from "../components/Exercise06/Home";
import Product from "../components/Exercise06/Product";
import Detail from "../components/Exercise06/Detail";
import Navbar from "../components/Exercise06/Navbar";
import About07 from "../components/Exercise07/About07";
import Home07 from "../components/Exercise07/Home07";
import Error07 from "../components/Exercise07/Error07";

export const routers = createBrowserRouter([
  // {
  //   path: "/",
  //   element: <Navbar />,
  //   children: [
  //     { index: true, element: <Home /> },
  //     { path: "about", element: <About /> },
  //     { path: "contact", element: <Contact /> },
  //   ],
  // },
  { path: "/productList", element: <ProductList></ProductList> },
  { path: "/productList04", element: <ProductList04></ProductList04> },
  { path: "/detailProduct/:id", element: <DetailProduct></DetailProduct> },
  { path: "/taskList", element: <TaskList></TaskList> },
  { path: "/detailTask/:id", element: <DetailTask></DetailTask> },
  { path: "/layout", element: <BolckLayout></BolckLayout> , children : [
  { path: "post", element: <Post></Post> },
  { path: "post/:id", element: <PostDetail></PostDetail> },
  ]},
 {
    path: "/navbar",
    element: <Navbar />,
    children: [
      { index: true, element: <Home/> }, 
      {path: "home", element: <Home/> },
      {path: "product", element:<Product/>},
      {path: "detail", element:<Detail/>},
    ],
  },
  {path:"/about07", element:<About07/>},
  {path:"/home07", element:<Home07/>},
  {path:"*", element:<Error07/>},
  {path:"/register", element:<Register/>},
  {path:"/login", element:<Login/>}

]);

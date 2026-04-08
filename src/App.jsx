import { Route, Routes } from "react-router";
import "./App.css";
import Home from "./pages/Home";
import ProductView from "./pages/ProductView";

// alt + shift + o => remove unwanted/unused imports
// alt + shift + down arrow

function App() {
 
  return (
    <>
     <Routes>
      <Route  path="/" element={<Home/>}/>
      <Route  path="/:id" element={<ProductView/>}/>
     </Routes>
    </>
  );
}

export default App;

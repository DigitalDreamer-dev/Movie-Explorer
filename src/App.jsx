import { BrowserRouter, Routes, Route } from "react-router-dom";

import Home from "./pages/Home";
import Favorites from "./pages/Favorites";
import Landing from "./pages/Landing";
import { FavoritesProvider } from "./context/FavoritesContext";

import "./styles/app.css";

function App(){

return(

<FavoritesProvider>

<BrowserRouter>

<Routes>

<Route path="/" element={<Landing />} />

<Route
path="/browse"
element={<Home />}
/>

<Route
path="/favorites"
element={<Favorites/>}
/>

</Routes>

</BrowserRouter>

</FavoritesProvider>

);

}

export default App;
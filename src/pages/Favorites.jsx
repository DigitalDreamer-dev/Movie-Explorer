import MovieGrid from "../components/MovieGrid";
import Navbar from "../components/Navbar";
import { useFavorites } from "../context/FavoritesContext";

export default function Favorites() {

const { favorites } = useFavorites();

return(

<>

<Navbar/>

<h2
style={{
textAlign:"center",
marginTop:"30px"
}}
>
❤️ My Favorites
</h2>

<MovieGrid movies={favorites}/>

</>

);

}
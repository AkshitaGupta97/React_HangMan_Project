import { Link, useLocation } from "react-router-dom"

function PlayGame(){
    /*
    const [searchParams] = useSearchParams();  // we are destructuring the elements from useSearchParams().
    console.log(searchParams.get('text'));   // navigate(`/play?text=${value}`)
    */

    //const {text} = useParams();

    const {state} = useLocation(); // {state : {wordSelected: value} 
    
    return(
        <>
            <h1 className="bg-blue-600 text-white-800 px-6 py-2 text-2xl rounded-md"> Play Game :-  {state.wordSelected} </h1>
            <Link to="/start" className="bg-yellow-600 text-white-800 px-6 mt-6 py-2 text-2xl rounded-md">Start Game</Link>
        </>
    )
}

export default PlayGame;
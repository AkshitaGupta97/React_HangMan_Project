import { Link } from "react-router-dom"

function PlayGame(){
    return(
        <>
            <h1 className="bg-blue-600 text-white-800 px-6 py-2 text-2xl rounded-md">Play Game</h1>
            <Link to="/start" className="bg-yellow-600 text-white-800 px-6 mt-6 py-2 text-2xl rounded-md">Start Game</Link>
        </>
    )
}

export default PlayGame;
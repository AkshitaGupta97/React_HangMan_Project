import { Link } from "react-router-dom";
function PlayGame() {
    return (
        <div>
        <h1>Play Game</h1>
        {/* Game logic and components will go here */}
         <Link to={'/start'}>    Start GAme</Link>
        </div>
    );
}

export default PlayGame;
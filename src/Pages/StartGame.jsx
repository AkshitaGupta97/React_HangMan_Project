import { Link } from "react-router-dom";
import TextInputFormContainer from "../InputTextForm/TextInputFormContainer";

function StartGame(){
    return (
        <>
            <h1 className="px-6 py-2 bg-gray-600 mt-8 text-2xl text-white-500 border rounded-md">Start Game</h1>
            <TextInputFormContainer/>
            <Link to='/play' className="px-6 py-2 rounded-md bg-pink-600 mt-8 text-2xl">Play Game</Link>
        </>
    )
}

export default StartGame;
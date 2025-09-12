import { Routes, Route, Navigate } from 'react-router-dom';
import './App.css';
import PlayGame from './Pages/PlayGame';
import StartGame from './Pages/StartGame';
/*import ChildPropsDemo from './ChildPropsDemo';
import TextInputFormContainer from './InputTextForm/TextInputFormContainer';
*/
function App() {
  return (
    <div className="bg-black text-white  min-h-screen overflow-hidden  flex flex-col items-center ">
      <h1 className='text-blue-100 font-bold text-center mb-6 py-5 text-4xl underline'>Hangman Game</h1>
        <p className='text-pink-300 font-semibold px-4 py-2 text-center text-lg '>Welcome to the Hangman game! Try to guess the word before you run</p>
     
     {
      /*  <ChildPropsDemo>
        <TextInputFormContainer />
      </ChildPropsDemo>*/
     }

     <Routes>
      <Route path='/' element={< Navigate to="/start" />}  />
       <Route path='/start' element={<StartGame />} />
      <Route path='/play' element={<PlayGame />} />
     </Routes>
      

    </div>

  )
}
export default App;




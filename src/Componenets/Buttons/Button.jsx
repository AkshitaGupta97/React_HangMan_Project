import "./Button.css";

function getButtonStyle(styleType){
    const primaryBtnStyle = "bg-blue-500 text-white font-bold py-2 px-5 rounded hover:bg-blue-800 hover:border-blue-900";
    const secondaryBtnStyle = "bg-yellow-600 text-white font-bold py-2 px-5 rounded hover:bg-yellow-800 hover:border-gray-900";
    const hideBtnStyle = "bg-red-500 text-white font-bold py-2 px-5 rounded hover:bg-red-800 hover:border-red-900";
    const showBtnStyle = "bg-green-600 text-white font-bold py-2 px-5 rounded hover:bg-green-800 hover:border-green-900";

    if(styleType === "primary"){
        return primaryBtnStyle;
    }
    else if(styleType === "secondary"){
        return secondaryBtnStyle;
    }
    else if(styleType === "hide"){
        return hideBtnStyle;
    }
    else if(styleType === "show"){
        return showBtnStyle;
    }
}

function Button({text, type="button",  onClickHandler, styleType="primary"}) {
    return(
       <button type={type} onClick={onClickHandler} className={` ${getButtonStyle(styleType)} mt-6`} >
            {text}
       </button>
    )
}

export default Button;


/*function Button(){
    return (
        <button className="bg-blue-500 text-white font-bold py-2 px-4 rounded hover:bg-blue-800 hover:border-blue-900">
        Click Me  {10*3} {handleClick()}
        </button>
    );
}
*/
/*Props */

/*We are adding styles to each buttons */
/*


function Button({textProp, buttonType, styleType}){
    return (
        <button  type={buttonType} 
        onClick={onClickHandler}
        className={`bg-blue-500 ${getButtonStyle(styleType)} text-white`}>
        {textProp}
        </button>
    );
}
*/

/*function handleClick() {
  //  alert("Button clicked!");
    return (
        <p>Button Clicked</p>
    );
}
*/
//export default Button;


/*import Button  from "./Componenets/Buttons/Button";
function App(){
  return (
    <div>
      <h1 className="font-semibold text-3xl">Hello React</h1>
      <p className="text-gray-700 font-semibold px-2 py-4">This is a simple React application.</p>
      <Button textProp="Primary" styleType="primary" onClickHandler={()=> console.log("Primary Button")}/>
      <Button textProp="Secondary" buttonType="submit" styleType="secondary" onClickHandler={()=> "Secondary Button"}/>
      <Button textProp="Danger" buttonType="reset" styleType="danger" onClickHandler={()=> "Danger Button"}/>
      <Button textProp="Success" buttonType="button" styleType="success" onClickHandler={()=> "Success Button"}/>
    </div>
  )
}
export default App;
*/
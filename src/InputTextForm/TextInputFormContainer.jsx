import InputTextForm from "./InputTextForm";
import { useState } from 'react';
// Importing React and useState hook for managing state in the component
import { useNavigate } from "react-router-dom";

function TextInputFormContainer(){

    //let InputTypeText = "password"; // Default type for the input field
    const [typeText, setInputTypeText] = useState("password"); {/* State to manage input type => Hooks */}
    const [value, setValue] = useState("");

    const navigate = useNavigate(); // useNavigate is a hook that returns a navigate function


    function SubmitEvent(event) {
        event.preventDefault();
        // Handle form submission logic here
        console.log("form Input is : ", value);
        if(value){
            setTimeout(() => {
                navigate(`/play`, {state : {wordSelected: value} });
            }, 2000)
        }
    }

    function handleTextInpuptChanger(event){
        // Handle text input change logic here
       // console.log(event.target.value);
        setValue(event.target.value)
        
    }

    function handleShowHideButton() {
        // Handle show/hide button logic here
      //  console.log("Show/Hide button clicked");
        if(typeText==="password"){
            setInputTypeText("text"); // Change to text type to show input
            //console.log("Input type changed to text");
        }
        else {
            setInputTypeText("password"); // Change back to password type to hide input
            //console.log("Input type changed to password");
        }
    }

    return (
        <InputTextForm 
            value={value}
            typeText={typeText}
            SubmitEvent = {SubmitEvent}
            onTextInputChange = {handleTextInpuptChanger}
            handleShowHideButton = {handleShowHideButton}
        /> 
    )
}

export default TextInputFormContainer;
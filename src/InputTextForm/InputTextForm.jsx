import Button from "../Componenets/Buttons/Button";
import TextInput from "../TextInput/TextInput";

function InputTextForm({typeText, SubmitEvent, onTextInputChange, handleShowHideButton}) {

    return (
        <form onSubmit={SubmitEvent} className="w-full max-w-md mx-auto p-6 bg-gray-800 rounded-lg shadow-lg">
            <div>
                <TextInput
                    type={typeText}
                    label="Enter Your Word..."
                    placeholder="Type here..."
                    onChangeHandler={onTextInputChange}
                />
            </div>

            <div>
                <Button 
                    styleType={typeText === "password" ? "show" : "hide"}
                    text={typeText === "password" ? "Show" : "Hide"}
                    onClickHandler={handleShowHideButton}
                />
            </div>

            <div>
                <Button 
                    styleType="secondary"
                    text="Submit"
                />
            </div>
        </form>
    )
}
export default InputTextForm;
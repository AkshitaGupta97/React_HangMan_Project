import Button from "../Componenets/Buttons/Button";
import TextInput from "../TextInput/TextInput";

function InputTextForm({typeText, value, SubmitEvent, onTextInputChange, handleShowHideButton}) {

    return (
        <form onSubmit={SubmitEvent} className="w-full max-w-md mx-auto px-20 py-10 bg-gray-800 rounded-lg shadow-lg">
            <div>
                <TextInput
                    type={typeText}
                    value={value}
                    label="Enter Your Word..."
                    placeholder="Type here..."
                    onChangeHandler={onTextInputChange}
                />
            </div>

            <div>
                <Button 
                    type="button"
                    styleType={typeText === "password" ? "show" : "hide"}
                    text={typeText === "password" ? "Show" : "Hide"}
                    onClickHandler={handleShowHideButton}
                />
            </div>

            <div>
                <Button 
                    type="submit"
                    styleType="secondary"
                    text="Submit"
                />
            </div>
        </form>
    )
}
export default InputTextForm;
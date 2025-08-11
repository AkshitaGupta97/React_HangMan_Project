
function TextInput({type="text",label, placeholder="Enter Your Input", value, onChangeHandler}) {
    return (
        <label className="block">
            {/* here if label is present then show the label else don't show it. ==> this is short-circuting */}
            {label && <span className="text-gray-100 font-semibold">{label}</span>}  
            <input
                type={type}
                placeholder={placeholder}
                value={value}
                onChange={onChangeHandler}
                className="block border border-gray-300 rounded px-4 py-2 focus:border-transparent"
            />
        </label>
    )
}

export default TextInput;
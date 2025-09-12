

// originalWord -> the word which is given as input and is expected to be guessed. HUMBLE
// guessedLetter -> letters which are guessed by user already.  ['H', 'M' , 'B']
// return -> H_M_ _ E


export function getMaskedCharacter(originalWord, guessedLetter){
    guessedLetter = guessedLetter.map(letter => letter.toUpperCase())  // convert all letter to uppercase
    const guessedLetterSet = new Set(guessedLetter);

    const result = originalWord.toUpperCase().split('').map(char => {
        if(guessedLetter.has(char)){
            return char;
        }
        else {
            return '_';
        }
    });
    return result;
    /*
    originalWord = 'xyz' => XYZ => split = ['X', 'Y', 'Z']  -> by using split we get array of characters. 
    if(guessedLetter.has(char)) =>  x, y else _
    
    */



}
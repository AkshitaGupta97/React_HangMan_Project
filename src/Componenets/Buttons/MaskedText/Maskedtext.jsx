import React from 'react'
import { getMaskedCharacter } from './Masked'

function Masked({text, guessedLetter}) {
    const maskedString = getMaskedCharacter(text, guessedLetter)
  return (
    <div>
        {
            maskedString.map((letter, idx) => {
                return (
                    <span className='mx-1'>
                        {letter}
                    </span>
                )
            })
        }
    </div>
  )
}

export default Masked
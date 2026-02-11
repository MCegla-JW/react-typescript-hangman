import { useState } from 'react';
import words from './wordlist.json';
import HangmanWord from './HangmanWord';
import Keyboard from './Keyboard/Keyboard';
import HangmanDrawing from './HangmanDrawing';

const App = () => {
  const [wordToGuess, setWordToGuess] = useState(() => {
    return words[Math.floor(Math.random() * words.length)]
  })
  const [guessedLetters, setGuessedLetters] = useState<string[]>([])
  console.log(wordToGuess)
  return (
    <>
      <div style={{
        maxWidth: '800px', 
        display: 'flex',
        flexDirection: 'column',
        gap: '2rem',
        margin: '0 auto',
        alignItems: 'center', 
      }}>
      <h1>Hangman Game</h1>
      <div style={{
        fontSize: '2rem', textAlign: 'center'
      }}>
        Lose Win
      </div>
      <HangmanDrawing/>
      <HangmanWord/>
      <div style={{alignSelf: 'stretch'}}>
      <Keyboard/>
      </div>
      </div>
    </>
  )
}

export default App

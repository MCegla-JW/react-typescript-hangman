import { useState, useEffect } from 'react';
import words from './wordlist.json';
import HangmanWord from './HangmanWord';
import Keyboard from './Keyboard/Keyboard';
import HangmanDrawing from './HangmanDrawing';

const App = () => {
  const [wordToGuess, setWordToGuess] = useState(() => {
    return words[Math.floor(Math.random() * words.length)]
  })
  const [guessedLetters, setGuessedLetters] = useState<string[]>([])
  const inCorrectLetters = guessedLetters.filter(letter => !wordToGuess.includes(letter))

  const addGuessedLetter = (letter: string) => {
    if (guessedLetters.includes(letter)) return 
    setGuessedLetters(currentLetters => [...currentLetters, letter])
  }
  useEffect(() => {
    const handler = (e: KeyboardEvent) => {
      const key = e.key
      if (!key.match(/^[a-z]$/)) return
      e.preventDefault()
      addGuessedLetter(key)
    }
    document.addEventListener('keypress', handler)
    return () => {
      document.removeEventListener('keypress', handler)
    }
  }, [])
  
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
      <HangmanDrawing numberOfGuesses={inCorrectLetters.length}/>
      <HangmanWord guessedLetters={guessedLetters} wordToGuess={wordToGuess}/>
      <div style={{alignSelf: 'stretch'}}>
      <Keyboard/>
      </div>
      </div>
    </>
  )
}

export default App

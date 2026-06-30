import { Die } from "./components/Die"
import { useState } from "react"
import {nanoid} from "nanoid"
import ReactConfetti from 'react-confetti'

export const App = () => {

  const generateAllNewDice = () => {
    return new Array(10)
      .fill(0)
      .map(() => ({
        value: Math.ceil(Math.random() * 6), 
        isHeld: false,
        id: nanoid()
    }))
  }
  
  const[dice, setDice] = useState(() => generateAllNewDice())

  let gameWon
  
  if(dice.every(die => die.isHeld) && dice.every(die => die.value === dice[0].value)){
    gameWon = true
  }

  const hold = (id) => {
    setDice(oldDice => oldDice.map(
      die => die.id === id ? {...die, isHeld: !die.isHeld} :
        die  
    ))
  }

  const newDie = dice.map((dice) => 
  <Die 
    key={dice.id} 
    value={dice.value}  
    isHeld={dice.isHeld}
    hold={() => hold(dice.id)}
  />)

  const handleDieRoll = () => {
    if(!gameWon){
      setDice(oldDice => oldDice.map(
      die => die.isHeld ? die : {...die, value: Math.ceil(Math.random() * 6)} 
    ))
    } else {
      setDice(generateAllNewDice)
    }
    
  }
  


  return(
    <main> 
      {gameWon && <ReactConfetti />}
      <h1 className="title">Tenzies</h1>
      <p className="instructions">
        Roll until all dice are the same.
        Click each die to freeze it at its current value between rolls.
      </p>
      <div>
        {newDie}
      </div> 
      <button className="roll-die-btn" onClick={handleDieRoll}>{gameWon ? "New Game" : "roll"}</button>    
    </main>
  )
}
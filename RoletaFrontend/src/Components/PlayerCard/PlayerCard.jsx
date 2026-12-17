import { useEffect, useState } from 'react'
import './PlayerCard.css'
import { motion, useAnimation } from "framer-motion";
import { useSelector } from 'react-redux';
import { letterKey } from '../Match/word';



const PlayerCard = ({spinResult, matchScore, setPlayerLetter, playerLetterArray, animate, setAnimate}) => {
  const [chosenLetter, setChosenLetter] = useState('');
  const { user: currentUser } = useSelector((state) => state.auth);
  const [buttonClicked, setButtonClicked] = useState(false)


  const handleChange = (event) => {
    const value = event.target.value;
    if (value === "" || /^[A-Z]$/.test(letterKey(value))) {
      setChosenLetter(value);
    }
  };

  const controls = useAnimation();

  useEffect(() => {
    if (!spinResult) {
      return;
    }

    const hideDelay = spinResult === "perdeu" ? 1000 : 3000;
    const animationTimer = setTimeout(() => {
      controls.start({ y: animate ? 250 : 0 });
    }, animate ? 9000 : hideDelay);

    let buttonTimer;
    if (spinResult === "perdeu") {
      buttonTimer = setTimeout(() => setButtonClicked(false), 1500);
    }

    return () => {
      clearTimeout(animationTimer);
      clearTimeout(buttonTimer);
    };
  }, [animate, controls, spinResult]);

  const chooseClickHandler = () => {
    const guess = letterKey(chosenLetter);
    if (!guess || playerLetterArray.includes(guess)) {
      return;
    }
    setAnimate(!animate);
    setPlayerLetter(guess);
    setChosenLetter('');
  }

  return (
    <motion.div className="card-container"
      animate={controls}
      transition={{ duration: 1, ease: "easeInOut"}}
    >
      {spinResult === "perdeu"? (<><p>Ah que pena, perdeu tudo!</p>
      <div>Pontuação: {matchScore}</div>
        <button  onClick={() => {
          setAnimate(!animate);
          setButtonClicked(true);       
          }} disabled={buttonClicked} >Continuar</button>
      </>):(<><p>Jogador: {currentUser.username}</p>
      <div>Pontuação: {matchScore}</div>
      <div>Letras escolhidas: {playerLetterArray}</div>
      <div>Escolha uma letra por: {spinResult}
        <input type="text" disabled={!animate} value={chosenLetter}
        onChange={handleChange} maxLength="1" title='Escolha letras'/>
        <button onClick={chooseClickHandler}>Escolher</button>
      </div></>)}    
    </motion.div>
  )
}

export default PlayerCard

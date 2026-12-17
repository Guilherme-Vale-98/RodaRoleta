import React, { useCallback, useEffect, useState } from "react";
import Wheel from "../Wheel/Wheel";
import WordBoard from "../Board/WordBoard";
import "./Match.css";
import { useDispatch, useSelector } from "react-redux";
import { startMatch, saveScore } from "../../slices/sliceMatch";
import PlayerCard from "../PlayerCard/PlayerCard";
import { Navigate } from "react-router-dom";
import { getWordState } from "./word";

const Match = () => {
  const { user: currentUser } = useSelector((state) => state.auth);

  if (!currentUser) {
    return <Navigate to="/" replace />;
  }

  const match = useSelector((state) => state.match);
  const keyword = match.keywords[0];
  const hint = keyword?.hint ?? "";
  const word = keyword?.answer ?? "";
  const [spinResult, setSpinResult] = useState(0);
  const [matchScore, setMatchScore] = useState(0);
  const [playerLetter, setPlayerLetter] = useState("");
  const [playerLetterArray, setPlayerLetterArray] = useState([]);
  const { tiles, matchCount, solved } = getWordState(word, playerLetterArray, playerLetter);
  const dispatch = useDispatch();
  const [animate, setAnimate] = useState(false);
  const [finished, setFinished] = useState(false);
  const [hasRequestedMatch, setHasRequestedMatch] = useState(false);

  const finishMatch = useCallback(() => {
    dispatch(saveScore({ matchId: match.id, score: matchScore }));
    setTimeout(() => setFinished(true), 2800);
  }, [dispatch, match.id, matchScore]);

  useEffect(() => {
    dispatch(startMatch({ username: currentUser.username }));
    setHasRequestedMatch(true);
  }, [currentUser.username, dispatch]);

  useEffect(() => {
    if (!playerLetter || !word) {
      return;
    }
    setPlayerLetterArray((prevArray) => [...prevArray, playerLetter]);
  }, [playerLetter, word]);

  useEffect(() => {
    if (!playerLetter || !word) {
      return;
    }

    if (spinResult === "perdeu") {
      setMatchScore(0);
      return;
    }

    if (typeof spinResult !== "number") {
      return;
    }

    setMatchScore((prevScore) => prevScore + matchCount * spinResult);
    setPlayerLetter(null);
  }, [matchCount, playerLetter, spinResult, word]);

  useEffect(() => {
    if (solved && !finished) {
      finishMatch();
    }
  }, [finishMatch, finished, solved]);

  if (!hasRequestedMatch || match.status === "idle" || match.status === "loading") {
    return <div>Loading...</div>;
  }

  if (match.status === "failed") {
    return <div>{match.error || "Nao foi possivel iniciar a partida."}</div>;
  }

  return (
    <div>
      {finished ? (
        <div>
          <WordBoard tiles={tiles} />
          <div className="finish-card">
            <span>Parabéns você conseguiu !!</span>
            <span>Pontuação: {matchScore}</span>
          </div>
        </div>
      ) : (
        renderMatch()
      )}
    </div>
  );

  function renderMatch() {
    return (
      <div className="match-container">
        <PlayerCard
          spinResult={spinResult}
          matchScore={matchScore}
          setPlayerLetter={setPlayerLetter}
          playerLetterArray={playerLetterArray}
          animate={animate}
          setAnimate={setAnimate}
        />
        <WordBoard tiles={tiles} />
        <div className="hint-container">{hint}</div>
        <Wheel
          setSpinResult={setSpinResult}
          playerLetter={playerLetter}
          animate={animate}
          setAnimate={setAnimate}
          spinResult={spinResult}
        />
      </div>
    );
  }
};

export default Match;

import { useEffect, useState } from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faRotateRight } from "@fortawesome/free-solid-svg-icons";
import Wheel from "../Wheel/Wheel";
import WordBoard from "../Board/WordBoard";
import "./Match.css";
import { useDispatch, useSelector } from "react-redux";
import { startMatch, saveScore } from "../../slices/sliceMatch";
import PlayerCard from "../PlayerCard/PlayerCard";
import { Navigate } from "react-router-dom";
import { getWordState } from "./word";

const Match = () => {
  const username = useSelector((state) => state.auth.user?.username);
  const match = useSelector((state) => state.match);
  const dispatch = useDispatch();
  const [hasRequestedMatch, setHasRequestedMatch] = useState(false);

  useEffect(() => {
    if (username) {
      dispatch(startMatch({ username }));
      setHasRequestedMatch(true);
    }
  }, [dispatch, username]);

  if (!username) {
    return <Navigate to="/" replace />;
  }

  if (!hasRequestedMatch || match.status === "idle" || match.status === "loading") {
    return <div role="status">Carregando partida...</div>;
  }

  if (match.status === "failed") {
    return (
      <div className="finish-card">
        <span role="alert">{match.error || "Não foi possível iniciar a partida."}</span>
        <button
          className="replay-button"
          type="button"
          onClick={() => dispatch(startMatch({ username }))}
        >
          Tentar novamente
        </button>
      </div>
    );
  }

  return <MatchRound key={match.id} />;
};

const MatchRound = () => {
  const match = useSelector((state) => state.match);
  const username = useSelector((state) => state.auth.user?.username);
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
    if (!solved) {
      return;
    }

    dispatch(saveScore({ matchId: match.id, score: matchScore }));
    const timer = setTimeout(() => setFinished(true), 2800);
    return () => clearTimeout(timer);
  }, [dispatch, match.id, matchScore, solved]);

  if (finished) {
    return (
      <div className="finish-screen">
        <WordBoard tiles={tiles} />
        <div className="finish-card">
          <strong>Parabéns, você conseguiu!</strong>
          <span>Pontuação: {matchScore}</span>
          <button
            className="replay-button"
            type="button"
            onClick={() => dispatch(startMatch({ username }))}
          >
            <FontAwesomeIcon icon={faRotateRight} aria-hidden="true" />
            Jogar novamente
          </button>
        </div>
      </div>
    );
  }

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
};

export default Match;

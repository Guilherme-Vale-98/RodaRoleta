export function letterKey(letter) {
  return letter.normalize("NFD").replace(/\p{M}/gu, "").toUpperCase();
}

export function getWordState(word, guessedLetters, currentGuess) {
  let matchCount = 0;
  const tiles = Array.from(word.normalize("NFC"), (letter) => {
    const key = letterKey(letter);
    if (key === currentGuess) {
      matchCount++;
    }
    return { letter, revealed: guessedLetters.includes(key) };
  });

  return {
    tiles,
    matchCount,
    solved: tiles.length > 0 && tiles.every((tile) => tile.revealed),
  };
}

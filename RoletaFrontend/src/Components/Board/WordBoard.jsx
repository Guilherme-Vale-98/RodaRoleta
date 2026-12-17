import Card from "./Card";
import "./WordBoard.css";

const WordBoard = ({ tiles }) => {
  const cards = Array(56).fill(null);
  cards.splice(15, tiles.length, ...tiles);

  return (
    <div className="board">
      {cards.map((tile, index) => {
        if ([0, 13, 42, 55].includes(index)) {
          return <div key={index}></div>;
        }
        return (
          <Card
            key={index}
            letter={tile?.letter ?? ""}
            chosenLetter={tile?.revealed ? "turn" : undefined}
          />
        );
      })}
    </div>
  );
};

export default WordBoard;

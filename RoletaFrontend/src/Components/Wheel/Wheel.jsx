import { useEffect, useState } from "react";
import { motion, useAnimation } from "framer-motion";
import wheel from "../../assets/wheel.png";
import "./Wheel.css";

const Wheel = ({
  setSpinResult,
  playerLetter,
  spinResult,
  animate,
  setAnimate,
}) => {
  const [rotationDegree, setRotationDegree] = useState(0);
  const controls = useAnimation();

  useEffect(() => {
    if (!rotationDegree) {
      return;
    }

    const hideDelay = spinResult === "perdeu" ? 1000 : 3000;
    const animationTimer = setTimeout(() => {
      controls.start({ x: animate ? 900 : 0 });
    }, animate ? 9000 : hideDelay);

    return () => clearTimeout(animationTimer);
  }, [animate, controls, rotationDegree, spinResult]);

  const wheelValues = [
    "perdeu",
    800,
    50,
    500,
    850,
    600,
    "perdeu",
    250,
    700,
    350,
    200,
    950,
    "perdeu",
    750,
    100,
    450,
    900,
    550,
    "perdeu",
    300,
    650,
    400,
    650,
    1000,
  ];
  const handleSpinButtonClick = () => {
    if (animate) {
      return;
    }
    setAnimate(!animate);
    const randomIndex = Math.random() * wheelValues.length;
    setRotationDegree((prevRotationdegree) => {
      const nextRotationDegree = prevRotationdegree + 15 * randomIndex + 360;

      setSpinResult(wheelValues[Math.floor(nextRotationDegree / 15) % 24]);
      return nextRotationDegree;
    });
  };

  return (
    <motion.div
      className="wheel-container toLeft"
      initial={{ x: 0 }}
      animate={controls}
      transition={{ duration: 1, ease: "easeInOut" }}
    >
      <div className="picker"></div>
      <motion.img
        src={wheel}
        alt="Wheel"
        animate={{ rotate: rotationDegree }}
        transition={{
          duration: 7,
          ease: [0.2, 0.8, 0.2, 0.8],
        }}
      />
      <div className="spin-button" onClick={handleSpinButtonClick}>
        <button className="btn-3d" type="button" id="spinBtn" aria-pressed="false">
          <span className="btn-label">Rode a Roleta!</span>
          <span className="btn-shine" aria-hidden="true"></span>
        </button>
      </div>
    </motion.div>
  );
};

export default Wheel;

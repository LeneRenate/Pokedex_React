import styles from "../styles/Header.module.css";
import pokedexImg from "../assets/Pokedex.png";
import logoImg from "../assets/LogoImg.png";
import { Link } from "react-router-dom";

export default function LogoTitle() {
  return (
    <div className="h-9/10 flex justify-between items-center">
      <Link to="/" className="h-full">
        <div className={`${styles.logoWrapper}`}>
          <img
            src={pokedexImg}
            alt="pokedex from the TV show"
            className={styles.pokedexImg}
          />
        </div>
      </Link>

      {/* 
      TODO:
      Make a better alternative for broken image - Big text, type H1
      */}
      <Link to="/" className="h-full">
        <div className={`${styles.logoWrapper}`}>
          <img src={logoImg} alt="PokéDex" className={styles.logoImg} />
        </div>
      </Link>
    </div>
  );
}

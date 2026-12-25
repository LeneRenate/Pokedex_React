import styles from "../styles/Header.module.css";
import { pokemonTypes } from "../api/typesList";
import getTypeStyles from "../utils/typeStyles";
import SearchBar from "./SearchBar";
import capitalize from "../utils/capitalize";
import LogoTitle from "./LogoTitle";

export default function Header() {
  const types = pokemonTypes;

  return (
    <header
      // TODO:
      // Make gaps responsive - smaller for smaller screens
      className={`w-full sticky top-0 flex flex-row justify-around items-center ${styles.wholeHeader}`}
    >
      <div className="border-4 border-red-500">
        <LogoTitle />
      </div>

      {/* 
      FIXME: 
      Turn into a component. 

      TODO:
      * Make responsive
      * make bigger for bigger screens
      * add title for mouse-hover.
      */}
      <div className="m-20 flex gap-1 items-center">
        <p className={`${styles.keyP}`}>Types Key</p>
        <ul className={`grid grid-cols-9 gap-3 ml-2 ${styles.typesKeyList}`}>
          {types.map((t) => (
            <li
              key={t}
              className={`px-0.5 py-1 border rounded-md ${styles.typeKeys}`}
              style={getTypeStyles([t])}
            >
              {capitalize(t)}
            </li>
          ))}
        </ul>
      </div>

      <div>
        <SearchBar />
      </div>
    </header>
  );
}

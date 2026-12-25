import styles from "../styles/Header.module.css";
import getTypeStyles from "../utils/typeStyles";
import { pokemonTypes } from "../api/typesList";
import capitalize from "../utils/capitalize";

export default function TypesKey() {
  const types = pokemonTypes;
  return (
    <>
      <p className={`${styles.keyP}`}>Types Key</p>
      <div className="m-20 flex gap-1 items-center">
        <ul className={`grid grid-cols-9 gap-3 ml-2 ${styles.typesKeyList}`}>
          {types.map((t) => (
            <li
              key={t}
              className={`px-0.5 py-1 border rounded-md ${styles.typeKeys}`}
              style={getTypeStyles([t])}
              title={capitalize(t)}
            >
              {capitalize(t)}
            </li>
          ))}
        </ul>
      </div>
    </>
  );
}

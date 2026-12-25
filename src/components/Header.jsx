import styles from "../styles/Header.module.css";
import SearchBar from "./SearchBar";
import LogoTitle from "./LogoTitle";
import TypesKey from "./TypesKey";

export default function Header() {
  return (
    <header
      // TODO:
      // Make gaps responsive - smaller for smaller screens
      className={`w-full sticky top-0 flex flex-row justify-around items-center ${styles.wholeHeader}`}
    >
      <LogoTitle />

      <TypesKey />

      <SearchBar />
    </header>
  );
}

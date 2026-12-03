/* SearchBar.jsx - formularul de cautare; textul este tinut in App (componenta controlata)
   M v2.1.0 */
import { IoSearchOutline } from 'react-icons/io5';

export default function SearchBar({ value, onChange, onSubmit }) {
  // M v2.1.0: trimiterea formularului, la Enter sau la click pe Cauta
  function handleSubmit(event) {
    event.preventDefault(); // fara reincarcarea paginii
    onSubmit();
  }

  return (
    <form className="search" role="search" onSubmit={handleSubmit}>
      {/* M v2.1.0: iconita de lupa si eticheta citita de cititoarele de ecran */}
      <IoSearchOutline className="search-icon" aria-hidden="true" />
      <label htmlFor="search-input" className="sr-only">Adresa IP sau domeniu</label>
      {/* M v2.1.0: campul controlat: textul vine din App prin value si onChange */}
      <input
        id="search-input"
        value={value}
        onChange={(event) => onChange(event.target.value)}
        placeholder="Cauta o adresa IP sau un domeniu, de exemplu 8.8.8.8 sau github.com"
        autoComplete="off"
        spellCheck={false}
      />
      {/* M v2.1.0: butonul coral "Cauta" (stilul este in Header.css) */}
      <button type="submit">Cauta</button>
    </form>
  );
}

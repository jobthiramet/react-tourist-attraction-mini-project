import { searchFieldClasses } from "../../constants/componentClasses";

export default function TouristSearchField({ searchKeywords, onSearchKeywordsChange }) {
  return (
    <div className={searchFieldClasses.wrapper}>
      <label htmlFor="tourist-search" className={searchFieldClasses.label}>
        ค้นหาที่เที่ยว
      </label>
      <input
        id="tourist-search"
        type="text"
        value={searchKeywords}
        onChange={(event) => onSearchKeywordsChange(event.target.value)}
        placeholder="หาที่เที่ยวแล้วไปกัน ..."
        className={searchFieldClasses.input}
      />
    </div>
  );
}

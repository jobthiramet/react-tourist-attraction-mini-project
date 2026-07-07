import { useState } from "react";
import SiteHeader from "./components/header/SiteHeader";
import TouristAttractionPage from "./components/layout/TouristAttractionPage";
import TouristSearchField from "./components/search/TouristSearchField";
import TripList from "./components/trip/TripList";
import { pageClasses } from "./constants/componentClasses";
import { useTripSearch } from "./hooks/useTripSearch";

function App() {
  const [searchKeywords, setSearchKeywords] = useState("");
  const { trips, errorMessage, isLoading } = useTripSearch(searchKeywords);

  return (
    <TouristAttractionPage>
      <SiteHeader />

      <TouristSearchField
        searchKeywords={searchKeywords}
        onSearchKeywordsChange={setSearchKeywords}
      />

      <div className={pageClasses.resultsContainer}>
        <TripList
          trips={trips}
          isLoading={isLoading}
          errorMessage={errorMessage}
          onCategoryClick={setSearchKeywords}
        />
      </div>
    </TouristAttractionPage>
  );
}

export default App;

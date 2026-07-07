import { pageClasses } from "../../constants/componentClasses";

export default function TouristAttractionPage({ children }) {
  return (
    <main className={pageClasses.root}>
      <section className={pageClasses.container}>{children}</section>
    </main>
  );
}

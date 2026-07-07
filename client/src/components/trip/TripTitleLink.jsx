import { tripCardClasses } from "../../constants/componentClasses";
import ExternalLink from "../common/ExternalLink";

export default function TripTitleLink({ tripUrl, tripTitle }) {
  return (
    <h2 className={tripCardClasses.title}>
      <ExternalLink href={tripUrl} className={tripCardClasses.titleLink}>
        {tripTitle}
      </ExternalLink>
    </h2>
  );
}

import { tripCardClasses } from "../../constants/componentClasses";
import ExternalLink from "../common/ExternalLink";

export default function TripShareLink({ tripUrl, tripTitle }) {
  return (
    <ExternalLink
      href={tripUrl}
      className={tripCardClasses.shareLink}
      aria-label={`เปิดลิงก์ ${tripTitle}`}
    >
      🔗
    </ExternalLink>
  );
}

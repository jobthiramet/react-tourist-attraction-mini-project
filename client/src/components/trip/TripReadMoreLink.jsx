import { tripCardClasses } from "../../constants/componentClasses";
import ExternalLink from "../common/ExternalLink";

export default function TripReadMoreLink({ tripUrl }) {
  return (
    <ExternalLink href={tripUrl} className={tripCardClasses.readMoreLink}>
      อ่านต่อ
    </ExternalLink>
  );
}

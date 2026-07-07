import { headerClasses } from "../../constants/componentClasses";

export default function SiteHeader({ title = "เที่ยวไหนดี" }) {
  return <h1 className={headerClasses.title}>{title}</h1>;
}

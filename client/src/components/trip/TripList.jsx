import FeedbackMessage from "../common/FeedbackMessage";
import TripCard from "./TripCard";

export default function TripList({
  trips,
  isLoading,
  errorMessage,
  onCategoryClick,
}) {
  if (isLoading) {
    return <FeedbackMessage>กำลังโหลดข้อมูล ...</FeedbackMessage>;
  }

  if (errorMessage) {
    return <FeedbackMessage variant="error">{errorMessage}</FeedbackMessage>;
  }

  if (trips.length === 0) {
    return <FeedbackMessage>ไม่พบข้อมูลที่ค้นหา</FeedbackMessage>;
  }

  return trips.map((trip) => (
    <TripCard
      key={trip.eid}
      trip={trip}
      onCategoryClick={onCategoryClick}
    />
  ));
}

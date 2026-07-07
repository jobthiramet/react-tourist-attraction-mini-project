import { DESCRIPTION_MAX_LENGTH, THUMBNAIL_PHOTO_COUNT } from "../../constants/config";
import { tripCardClasses } from "../../constants/componentClasses";
import { truncateText } from "../../utils/truncateText";
import TripCategoryList from "./TripCategoryList";
import TripMainPhoto from "./TripMainPhoto";
import TripReadMoreLink from "./TripReadMoreLink";
import TripShareLink from "./TripShareLink";
import TripThumbnailGallery from "./TripThumbnailGallery";
import TripTitleLink from "./TripTitleLink";

export default function TripCard({ trip, onCategoryClick }) {
  const thumbnailPhotoUrls = trip.photos.slice(1, 1 + THUMBNAIL_PHOTO_COUNT);

  return (
    <article className={tripCardClasses.container}>
      <TripMainPhoto imageUrl={trip.photos[0]} altText={trip.title} />

      <div>
        <TripTitleLink tripUrl={trip.url} tripTitle={trip.title} />

        <p className={tripCardClasses.description}>
          {truncateText(trip.description, DESCRIPTION_MAX_LENGTH)}
        </p>

        <TripReadMoreLink tripUrl={trip.url} />
        <TripCategoryList
          categories={trip.tags}
          onCategoryClick={onCategoryClick}
        />
        <TripThumbnailGallery photoUrls={thumbnailPhotoUrls} altText={trip.title} />
      </div>

      <TripShareLink tripUrl={trip.url} tripTitle={trip.title} />
    </article>
  );
}

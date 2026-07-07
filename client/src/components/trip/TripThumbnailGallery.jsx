import { tripPhotoClasses } from "../../constants/componentClasses";

export default function TripThumbnailGallery({ photoUrls, altText }) {
  return (
    <div className={tripPhotoClasses.thumbnailGallery}>
      {photoUrls.map((photoUrl) => (
        <img
          key={photoUrl}
          src={photoUrl}
          alt={altText}
          className={tripPhotoClasses.thumbnail}
        />
      ))}
    </div>
  );
}

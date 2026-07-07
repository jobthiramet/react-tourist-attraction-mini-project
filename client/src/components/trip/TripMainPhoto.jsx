import { tripPhotoClasses } from "../../constants/componentClasses";

export default function TripMainPhoto({ imageUrl, altText }) {
  return (
    <img
      src={imageUrl}
      alt={altText}
      className={tripPhotoClasses.mainPhoto}
    />
  );
}

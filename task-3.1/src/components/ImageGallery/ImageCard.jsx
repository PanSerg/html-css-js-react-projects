import styles from "./ImageGallery.module.css";

const ImageCard = ({ image }) => {
  return (
    <div className={styles.galleryItem}>
      <div className={styles.galleryWrapper}>
        <img
          src={image.previewURL}
          alt={image.tags}
          title={image.tags}
          className={styles.galleryStyle}
        />
        <div className={styles.galleryCaption}>
          {image.tags.split(",")[0].trim()}
        </div>
      </div>
    </div>
  );
};

export default ImageCard;

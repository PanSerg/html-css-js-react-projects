import { useState } from "react";
import styles from "./ImageGallery.module.css";
import imageData from "../../data/pixabay-images.json";
import ImageCard from "./ImageCard";

const ImageGallery = () => {
  const [images] = useState(imageData);

  return (
    <div className={styles.galleryContainer}>
      {images.map((image) => (
        <ImageCard key={image.id} image={image} />
      ))}
    </div>
  );
};

export default ImageGallery;

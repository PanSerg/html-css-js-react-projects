import { useEffect, useState } from "react";
import "./ImageGallery.css";

const ImageGallery = () => {
  const [images, setImages] = useState([]);

  useEffect(() => {
    fetch("/pixabay-images.json")
      .then((res) => res.json())
      .then((data) => setImages(data))
      .catch((err) => console.error("Error loading JSON:", err));
  }, []);

  return (
    <div className="gallery-container">
      {images.map((image) => (
        <div className="gallery-item" key={image.id}>
          <div className="gallery-wrapper">
            <img
              src={image.previewURL}
              alt={image.tags}
              title={image.tags}
              className="gallery-style"
            />
            <div className="gallery-caption">Text 1</div>
          </div>
        </div>
      ))}
    </div>
  );
};

export default ImageGallery;

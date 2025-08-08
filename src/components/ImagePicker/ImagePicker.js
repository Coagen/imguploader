"use client";
import { useRef, useState } from "react";
import styles from "./imagepicker.module.css";
import Image from "next/image";

function ImagePicker({ label, name }) {
  const [pickedImage, setPickedImage] = useState();
  const imageClick = useRef();

  function handlePickClick() {
    imageClick.current.click();
  }

  function handlePickedImage(e) {
    const file = e.target.files[0];
    if (!file) {
      setPickedImage(null);
      return;
    }
    const fileReader = new FileReader();
    fileReader.onload = () => {
      setPickedImage(fileReader.result);
    };
    fileReader.readAsDataURL(file);
  }

  return (
    <div className={styles.picker}>
      <label htmlFor={name}>{label}</label>
      <div className={styles.controls}>
        <div className={styles.preview}>
          {!pickedImage && <p>No Image Selected Yet</p>}
          {pickedImage && (
            <Image fill src={pickedImage} alt="Image Picked By The User" />
          )}
        </div>

        <input
          // required
          className={styles.input}
          type="file"
          id={name}
          accept="image/png, image/jpeg"
          name={name}
          ref={imageClick}
          onChange={handlePickedImage}
        />
        <button
          className={styles.button}
          type="button"
          onClick={handlePickClick}
        >
          Pick An Image
        </button>
      </div>
    </div>
  );
}

export default ImagePicker;

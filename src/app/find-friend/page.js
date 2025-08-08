import { getImages } from "@/lib/images";
import Image from "next/image";
import styles from "./page.module.css";
export const dynamic = "force-dynamic";
async function FriendFinder() {
  const images = await getImages();

  return (
    <div className={styles.container}>
      {images.map((image) => (
        <div className={styles.cloudImg} key={image.public_id}>
          <Image fill src={image.secure_url} alt={image.public_id} />
        </div>
      ))}
    </div>
  );
}

export default FriendFinder;

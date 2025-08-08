"use client";
import { useActionState } from "react";
import { uploadImage } from "@/lib/upload";

import ImagePicker from "@/components/ImagePicker/ImagePicker";
import SubmitForm from "@/components/ImagePicker/SubmitForm";

import styles from "./page.module.css";
import { redirect } from "next/navigation";
function ShareForm() {
  const [state, formAction] = useActionState(uploadImage, { message: null });

  if (state.message === "Image Uploaded") redirect("/");
  return (
    <>
      <header className={styles.header}>
        <h1>
          Share your <span className={styles.highlight}>Picture</span>
        </h1>
        <p>Or any other Image You Like</p>
      </header>
      <main className={styles.main}>
        <form className={styles.form} action={formAction}>
          <ImagePicker label="Your Image" name="image" />
          {state.message && <p>{state.message}</p>}
          <p className={styles.actions}>
            <SubmitForm />
          </p>
        </form>
      </main>
    </>
  );
}

export default ShareForm;

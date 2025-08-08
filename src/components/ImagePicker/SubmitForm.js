"use client";
import { useFormStatus } from "react-dom";

function SubmitForm() {
  const { pending } = useFormStatus();
  return (
    <button disabled={pending}>
      {pending ? "Submitting..." : "Share Picture"}
    </button>
  );
}

export default SubmitForm;

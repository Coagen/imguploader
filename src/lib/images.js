export async function getImages() {
  const cloudName = "dl1j9antx";
  const apiKey = "341336839347329";
  const apiSecret = "rPmiNIRQp3xW7cf8kX_aSBuGPY0";

  const auth = Buffer.from(`${apiKey}:${apiSecret}`).toString("base64");

  const res = await fetch(
    `https://api.cloudinary.com/v1_1/${cloudName}/resources/image/upload`,
    {
      headers: {
        Authorization: `Basic ${auth}`,
      },
      cache: "no-store",
    }
  );

  if (!res.ok) {
    throw new Error("Failed to fetch images from Cloudinary");
  }

  const data = await res.json();
  return data.resources || [];
}

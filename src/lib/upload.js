export async function uploadImage(previousState, formData) {
  const file = formData.get("image");

  if (!file || !file.size) {
    return { message: "No Image Selected" };
  }

  const cloudName = "dl1j9antx"; // Replace with your Cloudinary cloud name
  const uploadPreset = "Friends_Finder"; // Replace with your unsigned upload preset
  const uploadUrl = `https://api.cloudinary.com/v1_1/${cloudName}/image/upload`;

  const data = new FormData();
  data.append("file", file);
  data.append("upload_preset", uploadPreset);

  try {
    const response = await fetch(uploadUrl, {
      method: "POST",
      body: data,
    });

    const result = await response.json();

    if (!response.ok) {
      return { message: "Upload failed", error: result.error };
    }

    return {
      message: "Image Uploaded",
      // imageUrl: result.secure_url,
      // publicId: result.public_id,
    };
  } catch (error) {
    return { message: "Upload Error", error: error.message };
  }
}

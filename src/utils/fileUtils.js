export const getFileExtension = (filename) => {
  const parts = filename.split(".");
  if (parts.length <= 1) return null;
  const ext = parts[parts.length - 1].toLowerCase();
  // Normalize common variations
  const formatMap = {
    jpg: "jpeg",
    jpe: "jpeg",
    tif: "tiff",
  };
  return formatMap[ext] || ext;
};

export const formatFileSize = (bytes) => {
  if (bytes === 0) return "0 Bytes";
  const k = 1024;
  const sizes = ["Bytes", "KB", "MB", "GB"];
  const i = Math.floor(Math.log(bytes) / Math.log(k));
  return Math.round((bytes / Math.pow(k, i)) * 100) / 100 + " " + sizes[i];
};


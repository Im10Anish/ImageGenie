import { useCallback } from "react";
import imageCompression from "browser-image-compression";
import { supportedFormats } from "../constants/formats";

export const useImageCompression = (updateFile) => {
  const compressImage = useCallback(
    async (fileItem) => {
      if (!fileItem.selectedFormat) return;

      updateFile(fileItem.id, {
        isCompressing: true,
      });

      try {
        const formatInfo = supportedFormats.find(
          (f) => f.value === fileItem.selectedFormat
        );
        const mimeType = formatInfo?.mimeType || "image/jpeg";

        const options = {
          maxSizeMB: 1,
          maxWidthOrHeight: 1920,
          useWebWorker: true,
          initialQuality: (fileItem.quality || 80) / 100,
          fileType: mimeType,
        };

        const compressed = await imageCompression(fileItem.file, options);
        const compressedUrl = URL.createObjectURL(compressed);

        // Calculate compression stats
        const originalSize = fileItem.file.size;
        const compressedSize = compressed.size;
        const sizeReduction =
          ((originalSize - compressedSize) / originalSize) * 100;
        const isSizeIncrease = compressedSize > originalSize;
        const sizeChange = isSizeIncrease
          ? ((compressedSize - originalSize) / originalSize) * 100
          : Math.abs(sizeReduction);

        updateFile(fileItem.id, {
          compressedFile: compressed,
          compressedUrl,
          stats: {
            originalSize,
            compressedSize,
            sizeReduction,
            isSizeIncrease,
            sizeChange,
          },
          status: "completed",
          isCompressing: false,
        });
      } catch (error) {
        console.error("Compression error:", error);
        updateFile(fileItem.id, {
          status: "error",
          isCompressing: false,
        });
        alert(
          `Oops! We couldn't process "${fileItem.file.name}". Please try again or select a different format.`
        );
      }
    },
    [updateFile]
  );

  return { compressImage };
};

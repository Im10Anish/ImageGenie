import { useCallback } from "react";
import JSZip from "jszip";

export const useDownload = (files) => {
  const downloadFile = useCallback((fileItem) => {
    if (fileItem.compressedFile) {
      const url = URL.createObjectURL(fileItem.compressedFile);
      const a = document.createElement("a");
      const originalName = fileItem.file.name.split(".")[0];
      const extension =
        fileItem.selectedFormat || fileItem.detectedExtension || "jpg";
      a.href = url;
      a.download = `compressed-${originalName}.${extension}`;
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
      URL.revokeObjectURL(url);
    }
  }, []);

  const downloadAll = useCallback(async () => {
    const completedFiles = files.filter(
      (f) => f.status === "completed" && f.compressedFile
    );

    if (completedFiles.length === 0) return;

    try {
      const zip = new JSZip();

      // Add all compressed files to the ZIP
      for (const fileItem of completedFiles) {
        const originalName = fileItem.file.name.split(".")[0];
        const extension =
          fileItem.selectedFormat || fileItem.detectedExtension || "jpg";
        const fileName = `compressed-${originalName}.${extension}`;

        // Convert Blob to ArrayBuffer
        const arrayBuffer = await fileItem.compressedFile.arrayBuffer();
        zip.file(fileName, arrayBuffer);
      }

      // Generate ZIP file
      const zipBlob = await zip.generateAsync({ type: "blob" });

      // Download the ZIP file
      const url = URL.createObjectURL(zipBlob);
      const a = document.createElement("a");
      a.href = url;
      a.download = `compressed-images-${Date.now()}.zip`;
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
      URL.revokeObjectURL(url);
    } catch (error) {
      console.error("Error creating ZIP file:", error);
      alert(
        "We couldn't create the ZIP file. Please try downloading files individually."
      );
    }
  }, [files]);

  return { downloadFile, downloadAll };
};

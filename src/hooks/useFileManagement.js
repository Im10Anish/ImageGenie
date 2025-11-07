import { useState, useCallback } from "react";
import { getFileExtension } from "../utils/fileUtils";

export const useFileManagement = () => {
  const [files, setFiles] = useState([]);

  const addFiles = useCallback((fileList) => {
    const validFiles = Array.from(fileList).filter((file) =>
      file.type.startsWith("image/")
    );

    if (validFiles.length === 0) {
      alert("Please select image files to compress or convert");
      return;
    }

    const newFiles = validFiles.map((file) => {
      const extension = getFileExtension(file.name);
      const previewUrl = URL.createObjectURL(file);
      return {
        id: `${Date.now()}-${Math.random()}`,
        file,
        detectedExtension: extension,
        selectedFormat: null,
        quality: 80,
        previewUrl,
        compressedFile: null,
        compressedUrl: null,
        stats: null,
        status: "pending",
        isCompressing: false,
        isExpanded: false,
        isGlobalFormat: false, // Track if format was set globally
      };
    });

    setFiles((prev) => [...prev, ...newFiles]);
  }, []);

  const updateFile = useCallback((fileId, updates) => {
    setFiles((prev) =>
      prev.map((f) => (f.id === fileId ? { ...f, ...updates } : f))
    );
  }, []);

  const removeFile = useCallback((fileId) => {
    setFiles((prev) => {
      const fileToRemove = prev.find((f) => f.id === fileId);
      if (fileToRemove) {
        URL.revokeObjectURL(fileToRemove.previewUrl);
        if (fileToRemove.compressedUrl) {
          URL.revokeObjectURL(fileToRemove.compressedUrl);
        }
      }
      return prev.filter((f) => f.id !== fileId);
    });
  }, []);

  const resetFiles = useCallback(() => {
    files.forEach((fileItem) => {
      URL.revokeObjectURL(fileItem.previewUrl);
      if (fileItem.compressedUrl) {
        URL.revokeObjectURL(fileItem.compressedUrl);
      }
    });
    setFiles([]);
  }, [files]);

  const toggleExpand = useCallback((fileId) => {
    setFiles((prev) =>
      prev.map((f) =>
        f.id === fileId ? { ...f, isExpanded: !f.isExpanded } : f
      )
    );
  }, []);

  return {
    files,
    setFiles,
    addFiles,
    updateFile,
    removeFile,
    resetFiles,
    toggleExpand,
  };
};

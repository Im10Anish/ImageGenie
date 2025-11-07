import { useState, useCallback, useRef } from "react";
import { useFileManagement } from "../../hooks/useFileManagement";
import { useImageCompression } from "../../hooks/useImageCompression";
import { useDownload } from "../../hooks/useDownload";
import DragDropArea from "./DragDropArea";
import FileCard from "./FileCard";
import DownloadAllBar from "./DownloadAllBar";

function Compressor() {
  const [isDragging, setIsDragging] = useState(false);
  const fileInputRef = useRef(null);

  const { files, addFiles, updateFile, removeFile, resetFiles, toggleExpand } =
    useFileManagement();

  const { compressImage } = useImageCompression(updateFile);
  const { downloadFile, downloadAll } = useDownload(files);

  const handleFileInputChange = useCallback(
    (e) => {
      if (e.target.files && e.target.files.length > 0) {
        addFiles(e.target.files);
        e.target.value = "";
      }
    },
    [addFiles]
  );

  const handleDrop = useCallback(
    (e) => {
      e.preventDefault();
      setIsDragging(false);
      if (e.dataTransfer.files && e.dataTransfer.files.length > 0) {
        addFiles(e.dataTransfer.files);
      }
    },
    [addFiles]
  );

  const handleDragOver = useCallback((e) => {
    e.preventDefault();
    setIsDragging(true);
  }, []);

  const handleDragLeave = useCallback((e) => {
    e.preventDefault();
    setIsDragging(false);
  }, []);

  const handleFormatSelect = useCallback(
    async (fileId, format) => {
      const fileItem = files.find((f) => f.id === fileId);
      if (fileItem) {
        updateFile(fileId, {
          selectedFormat: format,
          status: "compressing",
          isGlobalFormat: false, // Mark as individually selected
        });
        if (format) {
          compressImage({ ...fileItem, selectedFormat: format });
        }
      }
    },
    [files, compressImage, updateFile]
  );

  const handleQualityChange = useCallback(
    async (fileId, newQuality) => {
      updateFile(fileId, { quality: newQuality });
      const fileItem = files.find((f) => f.id === fileId);
      if (
        fileItem &&
        fileItem.selectedFormat &&
        fileItem.status === "completed"
      ) {
        updateFile(fileId, { status: "compressing" });
        const updatedFile = { ...fileItem, quality: newQuality };
        await compressImage(updatedFile);
      }
    },
    [files, compressImage, updateFile]
  );

  const handleRetry = useCallback(
    (fileId) => {
      updateFile(fileId, {
        status: "pending",
        selectedFormat: null,
        isGlobalFormat: false,
      });
    },
    [updateFile]
  );

  const handleGlobalFormatSelect = useCallback(
    async (format) => {
      if (!format) {
        // Reset all formats if empty selection
        for (const fileItem of files) {
          updateFile(fileItem.id, {
            selectedFormat: null,
            status: "pending",
            isGlobalFormat: false,
          });
        }
        return;
      }

      // Apply format to ALL files, overriding any existing selection
      for (const fileItem of files) {
        updateFile(fileItem.id, {
          selectedFormat: format,
          status: "compressing",
          isGlobalFormat: true, // Mark as globally selected
        });
        compressImage({ ...fileItem, selectedFormat: format });
      }
    },
    [files, compressImage, updateFile]
  );

  const handleReset = useCallback(() => {
    resetFiles();
    if (fileInputRef.current) {
      fileInputRef.current.value = "";
    }
  }, [resetFiles]);

  const completedCount = files.filter((f) => f.status === "completed").length;
  const totalCount = files.length;

  // Calculate common global format - only if all files have same format and were set globally
  const getCommonGlobalFormat = useCallback(() => {
    if (files.length === 0) return null;

    // Check if all files have isGlobalFormat: true
    const allGlobal = files.every((f) => f.isGlobalFormat === true);
    if (!allGlobal) return null;

    // Check if all files have the same format
    const firstFormat = files[0]?.selectedFormat;
    if (!firstFormat) return null;

    const allSameFormat = files.every((f) => f.selectedFormat === firstFormat);
    return allSameFormat ? firstFormat : null;
  }, [files]);

  const commonGlobalFormat = getCommonGlobalFormat();

  return (
    <div className="space-y-8 pb-24">
      {files.length === 0 ? (
        <DragDropArea
          onDragOver={handleDragOver}
          onDragLeave={handleDragLeave}
          onDrop={handleDrop}
          isDragging={isDragging}
          onFileSelect={handleFileInputChange}
        />
      ) : (
        <div className="space-y-6">
          <div className="space-y-6">
            {files.map((fileItem) => (
              <FileCard
                key={fileItem.id}
                fileItem={fileItem}
                onFormatSelect={handleFormatSelect}
                onDownload={downloadFile}
                onToggleExpand={toggleExpand}
                onRemove={removeFile}
                onQualityChange={handleQualityChange}
                onRetry={handleRetry}
              />
            ))}
          </div>
        </div>
      )}

      {/* Floating DownloadAllBar - Always visible when files exist */}
      {files.length > 0 && (
        <DownloadAllBar
          totalCount={totalCount}
          completedCount={completedCount}
          onDownloadAll={downloadAll}
          onReset={handleReset}
          onGlobalFormatSelect={handleGlobalFormatSelect}
          commonGlobalFormat={commonGlobalFormat}
        />
      )}
    </div>
  );
}

export default Compressor;

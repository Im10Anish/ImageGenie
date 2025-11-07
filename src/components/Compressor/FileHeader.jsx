import { formatFileSize } from "../../utils/fileUtils";

function FileHeader({ fileItem }) {
  return (
    <div className="flex items-center gap-3 flex-1 min-w-0">
      <div className="w-12 h-12 rounded-lg bg-gradient-to-br from-blue-50 to-purple-50 flex items-center justify-center text-xl flex-shrink-0">
        📷
      </div>
      <div className="flex-1 min-w-0">
        <h3 className="font-bold text-gray-800 text-sm mb-0.5 truncate">
          {fileItem.file.name}
        </h3>
        <div className="flex items-center gap-2 text-xs text-gray-500">
          <span>{formatFileSize(fileItem.file.size)}</span>
          <span>•</span>
          <span className="px-1.5 py-0.5 bg-blue-100 text-blue-700 rounded font-semibold">
            {fileItem.detectedExtension?.toUpperCase() || "Unknown"}
          </span>
          {/* Show compression info when completed */}
          {fileItem.status === "completed" && fileItem.stats && (
            <>
              <span>•</span>
              <span className="font-semibold text-gray-700">
                {formatFileSize(fileItem.stats.compressedSize)}
              </span>
              <span
                className={`px-1.5 py-0.5 rounded font-semibold ${
                  fileItem.stats.isSizeIncrease
                    ? "bg-red-100 text-red-700"
                    : "bg-green-100 text-green-700"
                }`}
              >
                {fileItem.stats.isSizeIncrease ? "+" : "-"}
                {fileItem.stats.sizeChange.toFixed(1)}%
              </span>
            </>
          )}
        </div>
      </div>
    </div>
  );
}

export default FileHeader;

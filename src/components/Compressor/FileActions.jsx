import { supportedFormats } from "../../constants/formats";

function FileActions({
  fileItem,
  onFormatSelect,
  onDownload,
  onToggleExpand,
  onRemove,
}) {
  return (
    <div className="flex items-center gap-2 flex-shrink-0">
      {/* Output Format Dropdown */}
      <select
        value={fileItem.selectedFormat || ""}
        onChange={(e) => onFormatSelect(fileItem.id, e.target.value)}
        className="px-2 py-1.5 text-xs bg-white border border-gray-300 rounded-lg focus:border-blue-500 focus:ring-1 focus:ring-blue-200 outline-none transition-all font-medium text-gray-700 cursor-pointer hover:border-blue-400 w-24"
      >
        <option value="">Format</option>
        {supportedFormats.map((format) => (
          <option key={format.value} value={format.value}>
            {format.label}
          </option>
        ))}
      </select>

      {/* Download Icon - Only show if completed */}
      {fileItem.status === "completed" && fileItem.compressedFile && (
        <button
          onClick={() => onDownload(fileItem)}
          className="p-2 text-green-600 hover:text-green-700 hover:bg-green-50 rounded-lg transition-all"
          title="Download"
        >
          <svg
            className="w-5 h-5"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4"
            />
          </svg>
        </button>
      )}

      {/* Expand/Collapse Icon */}
      <button
        onClick={() => onToggleExpand(fileItem.id)}
        className="p-2 text-gray-600 hover:text-blue-600 hover:bg-blue-50 rounded-lg transition-all"
        title={fileItem.isExpanded ? "Collapse" : "Expand"}
      >
        <svg
          className={`w-5 h-5 transition-transform ${
            fileItem.isExpanded ? "rotate-180" : ""
          }`}
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M19 9l-7 7-7-7"
          />
        </svg>
      </button>

      {/* Remove Icon */}
      <button
        onClick={() => onRemove(fileItem.id)}
        className="p-2 text-gray-400 hover:text-red-500 hover:bg-red-50 rounded-lg transition-all"
        title="Remove file"
      >
        <svg
          className="w-5 h-5"
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M6 18L18 6M6 6l12 12"
          />
        </svg>
      </button>
    </div>
  );
}

export default FileActions;


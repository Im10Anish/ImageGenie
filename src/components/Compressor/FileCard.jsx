import FileHeader from "./FileHeader";
import FileActions from "./FileActions";
import ExpandedDetails from "./ExpandedDetails";

function FileCard({
  fileItem,
  onFormatSelect,
  onDownload,
  onToggleExpand,
  onRemove,
  onQualityChange,
  onRetry,
}) {
  return (
    <div className="bg-white rounded-2xl p-4 shadow-md border border-gray-200 hover:shadow-lg transition-shadow">
      {/* File Header - Compact Row */}
      <div className="flex items-center justify-between gap-4">
        <FileHeader fileItem={fileItem} />
        <FileActions
          fileItem={fileItem}
          onFormatSelect={onFormatSelect}
          onDownload={onDownload}
          onToggleExpand={onToggleExpand}
          onRemove={onRemove}
        />
      </div>

      {/* Compressing Status - Inline */}
      {fileItem.status === "compressing" && (
        <div className="mt-3 flex items-center gap-2 text-sm text-blue-600">
          <div className="w-4 h-4 border-2 border-blue-200 border-t-blue-600 rounded-full animate-spin"></div>
          <span>Processing to {fileItem.selectedFormat?.toUpperCase()}...</span>
        </div>
      )}

      {/* Expanded Details */}
      {fileItem.isExpanded && (
        <ExpandedDetails
          fileItem={fileItem}
          onQualityChange={onQualityChange}
          onRetry={onRetry}
        />
      )}
    </div>
  );
}

export default FileCard;

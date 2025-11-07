import { formatFileSize } from "../../utils/fileUtils";

function QualitySlider({ fileItem, onQualityChange }) {
  return (
    <div className="p-4 bg-gray-50 rounded-lg border border-gray-200">
      <div className="flex items-center justify-between mb-3">
        <label className="text-sm font-semibold text-gray-700">
          Compression Quality
        </label>
        <span className="text-lg font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
          {fileItem.quality || 80}%
        </span>
      </div>
      <input
        type="range"
        min="10"
        max="100"
        value={fileItem.quality || 80}
        onChange={(e) => onQualityChange(fileItem.id, Number(e.target.value))}
        className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer accent-blue-500"
        style={{
          background: `linear-gradient(to right, #3b82f6 0%, #3b82f6 ${
            fileItem.quality || 80
          }%, #e5e7eb ${fileItem.quality || 80}%, #e5e7eb 100%)`,
        }}
      />
      <div className="flex justify-between text-xs text-gray-500 mt-2">
        <span>Smaller Size</span>
        <span>Better Quality</span>
      </div>
    </div>
  );
}

function StatsCards({ stats }) {
  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
      <div className="bg-gradient-to-br from-blue-50 to-blue-100 rounded-xl p-5 border border-blue-200">
        <div className="text-xs text-blue-600 font-bold uppercase tracking-wide mb-2">
          Original Size
        </div>
        <div className="text-2xl font-bold text-blue-900">
          {formatFileSize(stats.originalSize)}
        </div>
      </div>
      <div className="bg-gradient-to-br from-purple-50 to-purple-100 rounded-xl p-5 border border-purple-200">
        <div className="text-xs text-purple-600 font-bold uppercase tracking-wide mb-2">
          Compressed Size
        </div>
        <div className="text-2xl font-bold text-purple-900">
          {formatFileSize(stats.compressedSize)}
        </div>
      </div>
      <div
        className={`rounded-xl p-5 border ${
          stats.isSizeIncrease
            ? "bg-gradient-to-br from-red-50 to-red-100 border-red-200"
            : "bg-gradient-to-br from-green-50 to-green-100 border-green-200"
        }`}
      >
        <div
          className={`text-xs font-bold uppercase tracking-wide mb-2 ${
            stats.isSizeIncrease ? "text-red-600" : "text-green-600"
          }`}
        >
          {stats.isSizeIncrease ? "Size Increase" : "Size Reduction"}
        </div>
        <div
          className={`text-2xl font-bold ${
            stats.isSizeIncrease ? "text-red-900" : "text-green-900"
          }`}
        >
          {stats.isSizeIncrease ? "+" : "-"}
          {stats.sizeChange.toFixed(1)}%
        </div>
      </div>
    </div>
  );
}

function ImageComparison({ fileItem, stats }) {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
      <div className="space-y-2">
        <div className="flex items-center justify-between">
          <h4 className="text-sm font-bold text-gray-700 uppercase tracking-wide">
            Original
          </h4>
          <span className="text-xs text-gray-500">
            {formatFileSize(stats.originalSize)}
          </span>
        </div>
        <div className="relative aspect-video bg-gray-100 rounded-xl overflow-hidden border-2 border-gray-200 shadow-sm">
          <img
            src={fileItem.previewUrl}
            alt="Original"
            className="w-full h-full object-contain"
          />
        </div>
      </div>
      <div className="space-y-2">
        <div className="flex items-center justify-between">
          <h4 className="text-sm font-bold text-gray-700 uppercase tracking-wide">
            Compressed ({fileItem.selectedFormat?.toUpperCase()})
          </h4>
          <span className="text-xs text-gray-500">
            {formatFileSize(stats.compressedSize)}
          </span>
        </div>
        <div className="relative aspect-video bg-gray-100 rounded-xl overflow-hidden border-2 border-green-200 shadow-sm">
          <img
            src={fileItem.compressedUrl}
            alt="Compressed"
            className="w-full h-full object-contain"
          />
        </div>
      </div>
    </div>
  );
}

function ExpandedDetails({ fileItem, onQualityChange, onRetry }) {
  return (
    <div className="mt-4 pt-4 border-t border-gray-200 space-y-4">
      <QualitySlider fileItem={fileItem} onQualityChange={onQualityChange} />

      {fileItem.status === "completed" && fileItem.stats && (
        <>
          <StatsCards stats={fileItem.stats} />
          <ImageComparison fileItem={fileItem} stats={fileItem.stats} />
        </>
      )}

      {fileItem.status === "error" && (
        <div className="text-center py-4 text-red-600">
          <p className="font-semibold">Something went wrong</p>
          <p className="text-sm text-gray-600 mt-1">
            We couldn't process this image
          </p>
          <button
            onClick={() => onRetry(fileItem.id)}
            className="mt-3 px-4 py-2 bg-gray-200 text-gray-700 rounded-lg hover:bg-gray-300 transition-colors"
          >
            Try Again
          </button>
        </div>
      )}
    </div>
  );
}

export default ExpandedDetails;

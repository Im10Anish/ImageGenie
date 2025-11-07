import { useRef } from "react";
import { supportedFormats } from "../../constants/formats";

function DownloadAllBar({
  totalCount,
  completedCount,
  onDownloadAll,
  onReset,
  onGlobalFormatSelect,
  commonGlobalFormat,
}) {
  const handleFormatChange = (e) => {
    const format = e.target.value;
    onGlobalFormatSelect(format);
  };

  return (
    <div className="fixed bottom-4 left-1/2 transform -translate-x-1/2 z-50 w-full max-w-7xl px-4 sm:px-6 lg:px-8">
      <div className="bg-white rounded-xl p-4 shadow-2xl border-2 border-green-200">
        <div className="flex items-center justify-between gap-4">
          {/* Left Side - Format Dropdown */}
          <div className="flex items-center gap-3">
            <label className="text-sm font-semibold text-gray-700 whitespace-nowrap">
              Apply Format to All:
            </label>
            <select
              value={commonGlobalFormat || ""}
              onChange={handleFormatChange}
              className="px-3 py-2 text-sm bg-white border-2 border-gray-300 rounded-lg focus:border-blue-500 focus:ring-2 focus:ring-blue-200 outline-none transition-all font-medium text-gray-700 cursor-pointer hover:border-blue-400 min-w-[140px]"
            >
              <option value="">Select Format...</option>
              {supportedFormats.map((format) => (
                <option key={format.value} value={format.value}>
                  {format.icon} {format.label}
                </option>
              ))}
            </select>
          </div>

          {/* Right Side - Info and Actions */}
          <div className="flex items-center gap-4">
            <div className="flex items-center gap-2 text-sm font-semibold text-gray-800">
              <span>
                {totalCount} file{totalCount !== 1 ? "s" : ""}
              </span>
              <span className="text-gray-400">|</span>
              <span
                className={
                  completedCount > 0 ? "text-gray-800" : "text-gray-500"
                }
              >
                {completedCount} ready
              </span>
            </div>
            <div className="flex gap-3">
              <button
                onClick={onReset}
                className="px-6 py-2.5 bg-gray-200 text-gray-700 rounded-lg font-bold shadow-lg hover:shadow-xl transition-all transform hover:scale-105 hover:bg-gray-300 text-sm"
              >
                🔄 Reset All
              </button>
              <button
                onClick={onDownloadAll}
                disabled={completedCount === 0}
                className="px-6 py-2.5 bg-gradient-to-r from-green-500 to-emerald-500 text-white rounded-lg font-bold shadow-lg hover:shadow-xl transition-all transform hover:scale-105 disabled:opacity-50 disabled:cursor-not-allowed text-sm"
              >
                ⬇️ Download All ({completedCount})
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default DownloadAllBar;

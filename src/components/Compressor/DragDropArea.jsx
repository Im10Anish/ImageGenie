function DragDropArea({ onDragOver, onDragLeave, onDrop, isDragging, onFileSelect }) {
  return (
    <div
      onDragOver={onDragOver}
      onDragLeave={onDragLeave}
      onDrop={onDrop}
      className={`
        relative border-4 border-dashed rounded-2xl p-16 text-center
        transition-all duration-300 ease-in-out
        ${
          isDragging
            ? "border-blue-500 bg-blue-50 scale-105 shadow-2xl"
            : "border-gray-300 bg-white/50 hover:border-blue-400 hover:bg-blue-50/50"
        }
      `}
    >
      <div className="space-y-4">
        <div className="text-6xl animate-bounce-slow">📸</div>
        <h2 className="text-2xl font-bold text-gray-700">
          Drop your images here
        </h2>
        <p className="text-gray-500">
          or click to browse (multiple files supported)
        </p>
        <input
          type="file"
          accept="image/*"
          multiple
          onChange={onFileSelect}
          className="hidden"
          id="file-input"
        />
        <label
          htmlFor="file-input"
          className="inline-block px-6 py-3 bg-gradient-to-r from-blue-500 to-purple-500 text-white rounded-lg font-semibold cursor-pointer hover:shadow-lg transition-shadow"
        >
          Select Images
        </label>
      </div>
    </div>
  );
}

export default DragDropArea;


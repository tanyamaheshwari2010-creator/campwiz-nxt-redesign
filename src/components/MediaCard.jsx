import React from "react";

const MediaCard = React.memo(({ media, onRate, onApprove, onReject }) => {
  // Dynamic styling based on status
  const statusClasses =
    media.status === "approved"
      ? "border-green-500 shadow-green-200"
      : media.status === "rejected"
      ? "border-red-500 shadow-red-200"
      : "border-gray-300 shadow-gray-200";

  return (
    <div
      className={`
        border-2 ${statusClasses}
        rounded-lg p-4 w-full sm:w-75
        shadow-md
        transform transition duration-300
        hover:scale-105 hover:shadow-lg
      `}
    >
      {/* Title */}
      <h3 className="font-semibold text-lg mb-2">{media.title}</h3>

      {/* Media */}
      <div className="mb-3">
        {media.type === "image" && (
          <img src={media.url} alt={media.title} className="w-full rounded" />
        )}
        {media.type === "audio" && (
          <audio controls className="w-full">
            <source src={media.url} />
          </audio>
        )}
        {media.type === "video" && (
          <video controls className="w-full rounded">
            <source src={media.url} />
          </video>
        )}
      </div>

      {/* Rating */}
      <div className="flex flex-wrap gap-2 mb-2">
        {[1,2,3,4,5].map(num => (
          <button
            key={num}
            onClick={() => onRate(media.id, num)}
            className={`px-2 py-1 rounded ${
              media.rating === num
                ? "bg-yellow-400 text-white"
                : "bg-gray-200"
            }`}
          >
            {num}⭐
          </button>
        ))}
      </div>

      {/* Actions */}
      <div className="flex gap-2">
        <button
          onClick={() => onApprove(media.id)}
          className="px-3 py-1 bg-green-500 text-white rounded hover:bg-green-800"
        >
          Approve ✅
        </button>

        <button
          onClick={() => onReject(media.id)}
          className="px-3 py-1 bg-red-500 text-white rounded hover:bg-red-600"
        >
          Reject ❌
        </button>
      </div>
    </div>
  );
});

export default MediaCard;
// src/components/MediaList.jsx
import React from "react";
import MediaCard from "./MediaCard";

const MediaList = ({ mediaItems, onRate, onApprove, onReject }) => {
  return (
    <div className="flex flex-wrap gap-6 justify-start">
      {mediaItems.map(item => (
        <MediaCard
          key={item.id}
          media={item}
          onRate={onRate}
          onApprove={onApprove}
          onReject={onReject}
        />
      ))}
    </div>
  );
};

export default MediaList;
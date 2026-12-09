import React from "react";
import FavoriteCard from "./FavoriteCard";

const FavoritesGrid = ({ favorites, onRemove, onDownload }) => {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4 md:gap-5 lg:gap-6">
      {favorites?.map((subtitle) => (
        <FavoriteCard
          key={subtitle?.id}
          subtitle={subtitle}
          onRemove={onRemove}
          onDownload={onDownload}
        />
      ))}
    </div>
  );
};

export default FavoritesGrid;
import React from 'react';
import { Play, Plus, Heart } from 'lucide-react';

const SongListItem = ({ song, variant = 'playable', onPlay, onAdd, onLike }) => {
  return (
    <div className="flex items-center space-x-4 p-3 rounded-lg hover:bg-surface/50 transition-colors group">
      <div className="relative">
        <img
          src={song.artworkUrl}
          alt={song.album}
          className="w-12 h-12 rounded object-cover"
        />
        {variant === 'playable' && (
          <button
            onClick={() => onPlay?.(song)}
            className="absolute inset-0 bg-black/50 rounded flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity"
          >
            <Play className="w-5 h-5 text-white fill-white" />
          </button>
        )}
      </div>

      <div className="flex-1 min-w-0">
        <h4 className="text-sm font-medium text-textPrimary truncate">
          {song.title}
        </h4>
        <p className="text-sm text-textSecondary truncate">
          {song.artist}
        </p>
      </div>

      <div className="flex items-center space-x-2">
        <span className="text-sm text-textSecondary">
          {song.duration}
        </span>
        
        {variant === 'addable' && (
          <button
            onClick={() => onAdd?.(song)}
            className="p-2 rounded-full text-textSecondary hover:text-textPrimary hover:bg-surface transition-colors"
          >
            <Plus className="w-4 h-4" />
          </button>
        )}
        
        <button
          onClick={() => onLike?.(song)}
          className="p-2 rounded-full text-textSecondary hover:text-accent transition-colors"
        >
          <Heart className="w-4 h-4" />
        </button>
      </div>
    </div>
  );
};

export default SongListItem;
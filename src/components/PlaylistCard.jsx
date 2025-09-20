import React from 'react';
import { Music, Users, Edit3 } from 'lucide-react';
import { mockUsers, mockSongs } from '../data/mockData';

const PlaylistCard = ({ playlist, variant = 'view-only', onEdit }) => {
  const creator = mockUsers.find(u => u.userId === playlist.creatorId);
  const collaborators = mockUsers.filter(u => playlist.collaborators.includes(u.userId));
  const songs = mockSongs.filter(s => playlist.songs.includes(s.songId));

  const formatDate = (date) => {
    return new Intl.RelativeTimeFormat('en', { numeric: 'auto' }).format(
      Math.ceil((date - new Date()) / (1000 * 60 * 60 * 24)),
      'day'
    );
  };

  return (
    <div className="bg-surface rounded-lg p-6 hover:bg-surface/80 transition-colors group">
      <div className="flex items-start justify-between mb-4">
        <div className="flex-1">
          <h3 className="text-lg font-semibold text-textPrimary mb-1">
            {playlist.name}
          </h3>
          <p className="text-sm text-textSecondary mb-2">
            {playlist.description}
          </p>
          <p className="text-xs text-textSecondary">
            Created {formatDate(playlist.createdAt)} by {creator?.displayName}
          </p>
        </div>
        {variant === 'editable' && (
          <button
            onClick={() => onEdit?.(playlist)}
            className="opacity-0 group-hover:opacity-100 p-2 rounded-md text-textSecondary hover:text-textPrimary hover:bg-primary transition-all"
          >
            <Edit3 className="w-4 h-4" />
          </button>
        )}
      </div>

      <div className="flex items-center justify-between text-sm text-textSecondary mb-4">
        <div className="flex items-center space-x-4">
          <div className="flex items-center space-x-1">
            <Music className="w-4 h-4" />
            <span>{songs.length} songs</span>
          </div>
          <div className="flex items-center space-x-1">
            <Users className="w-4 h-4" />
            <span>{collaborators.length + 1} collaborators</span>
          </div>
        </div>
      </div>

      {/* Collaborators */}
      <div className="flex items-center space-x-2 mb-4">
        <img
          src={creator?.profilePicUrl}
          alt={creator?.displayName}
          className="w-8 h-8 rounded-full object-cover border-2 border-accent"
        />
        {collaborators.slice(0, 3).map((collaborator) => (
          <img
            key={collaborator.userId}
            src={collaborator.profilePicUrl}
            alt={collaborator.displayName}
            className="w-8 h-8 rounded-full object-cover border-2 border-surface"
          />
        ))}
        {collaborators.length > 3 && (
          <div className="w-8 h-8 rounded-full bg-primary border-2 border-surface flex items-center justify-center text-xs text-textSecondary">
            +{collaborators.length - 3}
          </div>
        )}
      </div>

      {/* Recent songs preview */}
      <div className="space-y-2">
        {songs.slice(0, 2).map((song) => (
          <div key={song.songId} className="flex items-center space-x-3">
            <img
              src={song.artworkUrl}
              alt={song.album}
              className="w-10 h-10 rounded object-cover"
            />
            <div className="flex-1 min-w-0">
              <p className="text-sm font-medium text-textPrimary truncate">
                {song.title}
              </p>
              <p className="text-xs text-textSecondary truncate">
                {song.artist}
              </p>
            </div>
            <span className="text-xs text-textSecondary">
              {song.duration}
            </span>
          </div>
        ))}
        {songs.length > 2 && (
          <p className="text-xs text-textSecondary text-center py-2">
            +{songs.length - 2} more songs
          </p>
        )}
      </div>
    </div>
  );
};

export default PlaylistCard;
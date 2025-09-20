import React, { useState } from 'react';
import { Plus, Search, Filter } from 'lucide-react';
import PlaylistCard from '../components/PlaylistCard';
import CreatePlaylistModal from '../components/CreatePlaylistModal';
import { mockPlaylists } from '../data/mockData';

const PlaylistsView = () => {
  const [playlists, setPlaylists] = useState(mockPlaylists);
  const [searchQuery, setSearchQuery] = useState('');
  const [filterType, setFilterType] = useState('all'); // all, owned, collaborative
  const [isCreateModalOpen, setIsCreateModalOpen] = useState(false);

  const filteredPlaylists = playlists.filter(playlist => {
    const matchesSearch = playlist.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         playlist.description.toLowerCase().includes(searchQuery.toLowerCase());
    
    const matchesFilter = filterType === 'all' || 
                         (filterType === 'owned' && playlist.creatorId === "1") ||
                         (filterType === 'collaborative' && playlist.collaborators.includes("1"));
    
    return matchesSearch && matchesFilter;
  });

  const handleCreatePlaylist = (newPlaylist) => {
    setPlaylists(prev => [newPlaylist, ...prev]);
  };

  const handleEditPlaylist = (playlist) => {
    // In a real app, this would open an edit modal
    console.log('Edit playlist:', playlist);
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold text-textPrimary">Playlists</h1>
          <p className="text-textSecondary mt-1">Manage your music collections</p>
        </div>
        <button
          onClick={() => setIsCreateModalOpen(true)}
          className="inline-flex items-center space-x-2 px-4 py-2 bg-accent hover:bg-accent/80 text-white rounded-lg font-medium transition-colors"
        >
          <Plus className="w-5 h-5" />
          <span>Create Playlist</span>
        </button>
      </div>

      {/* Search and Filters */}
      <div className="flex flex-col sm:flex-row gap-4">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-textSecondary" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full pl-10 pr-4 py-2 bg-surface border border-surface rounded-lg text-textPrimary placeholder-textSecondary focus:border-accent focus:outline-none"
            placeholder="Search playlists..."
          />
        </div>
        
        <div className="flex items-center space-x-2">
          <Filter className="w-5 h-5 text-textSecondary" />
          <select
            value={filterType}
            onChange={(e) => setFilterType(e.target.value)}
            className="px-3 py-2 bg-surface border border-surface rounded-lg text-textPrimary focus:border-accent focus:outline-none"
          >
            <option value="all">All Playlists</option>
            <option value="owned">My Playlists</option>
            <option value="collaborative">Collaborative</option>
          </select>
        </div>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div className="bg-surface rounded-lg p-4 text-center">
          <p className="text-2xl font-bold text-accent">{playlists.filter(p => p.creatorId === "1").length}</p>
          <p className="text-sm text-textSecondary">Created by you</p>
        </div>
        <div className="bg-surface rounded-lg p-4 text-center">
          <p className="text-2xl font-bold text-green-400">{playlists.filter(p => p.collaborators.includes("1")).length}</p>
          <p className="text-sm text-textSecondary">Collaborative</p>
        </div>
        <div className="bg-surface rounded-lg p-4 text-center">
          <p className="text-2xl font-bold text-purple-400">{playlists.reduce((acc, p) => acc + p.songs.length, 0)}</p>
          <p className="text-sm text-textSecondary">Total songs</p>
        </div>
      </div>

      {/* Playlist Grid */}
      {filteredPlaylists.length > 0 ? (
        <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-6">
          {filteredPlaylists.map((playlist) => (
            <PlaylistCard
              key={playlist.playlistId}
              playlist={playlist}
              variant={playlist.creatorId === "1" ? "editable" : "view-only"}
              onEdit={handleEditPlaylist}
            />
          ))}
        </div>
      ) : (
        <div className="text-center py-12">
          <div className="w-16 h-16 bg-surface rounded-full flex items-center justify-center mx-auto mb-4">
            <Plus className="w-8 h-8 text-textSecondary" />
          </div>
          <h3 className="text-lg font-medium text-textPrimary mb-2">No playlists found</h3>
          <p className="text-textSecondary mb-4">
            {searchQuery ? 'Try adjusting your search terms' : 'Create your first playlist to get started'}
          </p>
          <button
            onClick={() => setIsCreateModalOpen(true)}
            className="inline-flex items-center space-x-2 px-4 py-2 bg-accent hover:bg-accent/80 text-white rounded-lg font-medium transition-colors"
          >
            <Plus className="w-5 h-5" />
            <span>Create Playlist</span>
          </button>
        </div>
      )}

      {/* Create Playlist Modal */}
      <CreatePlaylistModal
        isOpen={isCreateModalOpen}
        onClose={() => setIsCreateModalOpen(false)}
        onCreatePlaylist={handleCreatePlaylist}
      />
    </div>
  );
};

export default PlaylistsView;
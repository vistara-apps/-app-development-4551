import React, { useState } from 'react';
import { X, Search, Plus } from 'lucide-react';
import { mockUsers, mockSongs } from '../data/mockData';
import SongListItem from './SongListItem';

const CreatePlaylistModal = ({ isOpen, onClose, onCreatePlaylist }) => {
  const [playlistName, setPlaylistName] = useState('');
  const [description, setDescription] = useState('');
  const [selectedCollaborators, setSelectedCollaborators] = useState([]);
  const [selectedSongs, setSelectedSongs] = useState([]);
  const [searchQuery, setSearchQuery] = useState('');
  const [currentStep, setCurrentStep] = useState(1); // 1: Basic info, 2: Collaborators, 3: Songs

  const filteredSongs = mockSongs.filter(song => 
    song.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
    song.artist.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const handleCreatePlaylist = () => {
    if (!playlistName.trim()) return;

    const newPlaylist = {
      playlistId: Date.now().toString(),
      name: playlistName.trim(),
      description: description.trim(),
      creatorId: "1", // Current user
      collaborators: selectedCollaborators,
      songs: selectedSongs,
      createdAt: new Date()
    };

    onCreatePlaylist(newPlaylist);
    
    // Reset form
    setPlaylistName('');
    setDescription('');
    setSelectedCollaborators([]);
    setSelectedSongs([]);
    setCurrentStep(1);
    onClose();
  };

  const toggleCollaborator = (userId) => {
    setSelectedCollaborators(prev => 
      prev.includes(userId) 
        ? prev.filter(id => id !== userId)
        : [...prev, userId]
    );
  };

  const toggleSong = (songId) => {
    setSelectedSongs(prev => 
      prev.includes(songId) 
        ? prev.filter(id => id !== songId)
        : [...prev, songId]
    );
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      <div className="fixed inset-0 bg-black/50 backdrop-blur-sm" onClick={onClose} />
      <div className="relative bg-primary rounded-xl w-full max-w-2xl max-h-[90vh] overflow-hidden animate-slide-up">
        {/* Header */}
        <div className="flex items-center justify-between p-6 border-b border-surface">
          <h2 className="text-xl font-semibold text-textPrimary">
            Create New Playlist
          </h2>
          <button
            onClick={onClose}
            className="p-2 rounded-lg text-textSecondary hover:text-textPrimary hover:bg-surface transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Progress indicator */}
        <div className="flex items-center px-6 py-4 bg-surface/50">
          {[1, 2, 3].map((step) => (
            <div key={step} className="flex items-center">
              <div className={`
                w-8 h-8 rounded-full flex items-center justify-center text-sm font-medium
                ${currentStep >= step ? 'bg-accent text-white' : 'bg-surface text-textSecondary'}
              `}>
                {step}
              </div>
              {step < 3 && (
                <div className={`
                  w-8 h-0.5 mx-2
                  ${currentStep > step ? 'bg-accent' : 'bg-surface'}
                `} />
              )}
            </div>
          ))}
        </div>

        <div className="p-6 overflow-y-auto max-h-[60vh]">
          {currentStep === 1 && (
            <div className="space-y-4">
              <h3 className="text-lg font-medium text-textPrimary mb-4">Basic Information</h3>
              <div>
                <label className="block text-sm font-medium text-textPrimary mb-2">
                  Playlist Name *
                </label>
                <input
                  type="text"
                  value={playlistName}
                  onChange={(e) => setPlaylistName(e.target.value)}
                  className="w-full px-3 py-2 bg-surface border border-surface rounded-lg text-textPrimary placeholder-textSecondary focus:border-accent focus:outline-none"
                  placeholder="Enter playlist name"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-textPrimary mb-2">
                  Description
                </label>
                <textarea
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                  rows={3}
                  className="w-full px-3 py-2 bg-surface border border-surface rounded-lg text-textPrimary placeholder-textSecondary focus:border-accent focus:outline-none resize-none"
                  placeholder="Describe your playlist"
                />
              </div>
            </div>
          )}

          {currentStep === 2 && (
            <div className="space-y-4">
              <h3 className="text-lg font-medium text-textPrimary mb-4">Add Collaborators</h3>
              <div className="space-y-3">
                {mockUsers.filter(u => u.userId !== "1").map((user) => (
                  <div
                    key={user.userId}
                    className={`
                      flex items-center space-x-3 p-3 rounded-lg cursor-pointer transition-colors
                      ${selectedCollaborators.includes(user.userId) 
                        ? 'bg-accent/20 border border-accent' 
                        : 'bg-surface hover:bg-surface/80'
                      }
                    `}
                    onClick={() => toggleCollaborator(user.userId)}
                  >
                    <img
                      src={user.profilePicUrl}
                      alt={user.displayName}
                      className="w-10 h-10 rounded-full object-cover"
                    />
                    <div className="flex-1">
                      <p className="font-medium text-textPrimary">{user.displayName}</p>
                      <p className="text-sm text-textSecondary">@{user.farcasterId}</p>
                    </div>
                    {selectedCollaborators.includes(user.userId) && (
                      <div className="w-5 h-5 bg-accent rounded-full flex items-center justify-center">
                        <Plus className="w-3 h-3 text-white rotate-45" />
                      </div>
                    )}
                  </div>
                ))}
              </div>
            </div>
          )}

          {currentStep === 3 && (
            <div className="space-y-4">
              <h3 className="text-lg font-medium text-textPrimary mb-4">Add Songs</h3>
              <div className="relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-textSecondary" />
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full pl-10 pr-4 py-2 bg-surface border border-surface rounded-lg text-textPrimary placeholder-textSecondary focus:border-accent focus:outline-none"
                  placeholder="Search for songs..."
                />
              </div>
              <div className="space-y-2 max-h-64 overflow-y-auto">
                {filteredSongs.map((song) => (
                  <div
                    key={song.songId}
                    className={`
                      p-2 rounded-lg cursor-pointer transition-colors
                      ${selectedSongs.includes(song.songId) 
                        ? 'bg-accent/20 border border-accent' 
                        : 'hover:bg-surface/50'
                      }
                    `}
                    onClick={() => toggleSong(song.songId)}
                  >
                    <SongListItem 
                      song={song} 
                      variant="addable"
                      onAdd={() => toggleSong(song.songId)}
                    />
                  </div>
                ))}
              </div>
              {selectedSongs.length > 0 && (
                <p className="text-sm text-accent">
                  {selectedSongs.length} song{selectedSongs.length !== 1 ? 's' : ''} selected
                </p>
              )}
            </div>
          )}
        </div>

        {/* Footer */}
        <div className="flex items-center justify-between p-6 border-t border-surface">
          <button
            onClick={() => currentStep > 1 ? setCurrentStep(currentStep - 1) : onClose()}
            className="px-4 py-2 rounded-lg font-medium text-textSecondary bg-surface hover:bg-surface/80 transition-colors"
          >
            {currentStep > 1 ? 'Back' : 'Cancel'}
          </button>
          
          {currentStep < 3 ? (
            <button
              onClick={() => setCurrentStep(currentStep + 1)}
              disabled={currentStep === 1 && !playlistName.trim()}
              className="px-4 py-2 rounded-lg font-medium bg-accent hover:bg-accent/80 text-white transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
            >
              Next
            </button>
          ) : (
            <button
              onClick={handleCreatePlaylist}
              disabled={!playlistName.trim()}
              className="px-4 py-2 rounded-lg font-medium bg-accent hover:bg-accent/80 text-white transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
            >
              Create Playlist
            </button>
          )}
        </div>
      </div>
    </div>
  );
};

export default CreatePlaylistModal;
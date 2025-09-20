import React, { useState } from 'react';
import { Search, TrendingUp, Star, Heart } from 'lucide-react';
import SongListItem from '../components/SongListItem';
import TipButton from '../components/TipButton';
import { mockSongs, mockArtists } from '../data/mockData';

const DiscoverView = () => {
  const [searchQuery, setSearchQuery] = useState('');
  const [activeCategory, setActiveCategory] = useState('trending'); // trending, new, artists
  const [likedSongs, setLikedSongs] = useState(new Set());

  const filteredSongs = mockSongs.filter(song =>
    song.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
    song.artist.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const handleLikeSong = (song) => {
    setLikedSongs(prev => {
      const newLiked = new Set(prev);
      if (newLiked.has(song.songId)) {
        newLiked.delete(song.songId);
      } else {
        newLiked.add(song.songId);
      }
      return newLiked;
    });
  };

  const handlePlaySong = (song) => {
    console.log('Playing song:', song.title);
    // In a real app, this would integrate with audio player
  };

  const categories = [
    { id: 'trending', label: 'Trending', icon: TrendingUp },
    { id: 'new', label: 'New Releases', icon: Star },
    { id: 'artists', label: 'Artists', icon: Heart },
  ];

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-3xl font-bold text-textPrimary">Discover</h1>
        <p className="text-textSecondary mt-1">Find new music and support artists</p>
      </div>

      {/* Search */}
      <div className="relative">
        <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-textSecondary" />
        <input
          type="text"
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          className="w-full pl-10 pr-4 py-3 bg-surface border border-surface rounded-lg text-textPrimary placeholder-textSecondary focus:border-accent focus:outline-none text-lg"
          placeholder="Search for songs, artists, or albums..."
        />
      </div>

      {/* Categories */}
      <div className="flex space-x-1 bg-surface rounded-lg p-1">
        {categories.map((category) => {
          const Icon = category.icon;
          return (
            <button
              key={category.id}
              onClick={() => setActiveCategory(category.id)}
              className={`
                flex-1 flex items-center justify-center space-x-2 px-4 py-2 rounded-md font-medium transition-colors
                ${activeCategory === category.id 
                  ? 'bg-accent text-white' 
                  : 'text-textSecondary hover:text-textPrimary'
                }
              `}
            >
              <Icon className="w-5 h-5" />
              <span className="hidden sm:inline">{category.label}</span>
            </button>
          );
        })}
      </div>

      {/* Content */}
      {activeCategory === 'trending' && (
        <div className="space-y-6">
          <h2 className="text-xl font-semibold text-textPrimary">Trending Songs</h2>
          <div className="bg-surface rounded-lg divide-y divide-primary">
            {(searchQuery ? filteredSongs : mockSongs).map((song, index) => (
              <div key={song.songId} className="p-4">
                <div className="flex items-center space-x-4 mb-2">
                  <span className="text-2xl font-bold text-accent w-8">#{index + 1}</span>
                  <div className="flex-1">
                    <SongListItem
                      song={song}
                      variant="playable"
                      onPlay={handlePlaySong}
                      onLike={handleLikeSong}
                    />
                  </div>
                </div>
                <div className="ml-12 flex items-center justify-between">
                  <div className="flex items-center space-x-4 text-sm text-textSecondary">
                    <span>👁️ 1.2K plays</span>
                    <span>❤️ {likedSongs.has(song.songId) ? '1' : '0'} likes</span>
                  </div>
                  <TipButton 
                    artist={mockArtists.find(a => a.artistId === song.artistId)}
                    variant="secondary"
                  />
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {activeCategory === 'new' && (
        <div className="space-y-6">
          <h2 className="text-xl font-semibold text-textPrimary">New Releases</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {(searchQuery ? filteredSongs : mockSongs).map((song) => (
              <div key={song.songId} className="bg-surface rounded-lg p-4 hover:bg-surface/80 transition-colors">
                <img
                  src={song.artworkUrl}
                  alt={song.album}
                  className="w-full aspect-square rounded-lg object-cover mb-4"
                />
                <h3 className="font-semibold text-textPrimary mb-1 truncate">{song.title}</h3>
                <p className="text-sm text-textSecondary mb-3 truncate">{song.artist}</p>
                <div className="flex items-center justify-between">
                  <button
                    onClick={() => handlePlaySong(song)}
                    className="flex items-center space-x-2 px-3 py-2 bg-accent hover:bg-accent/80 text-white rounded-lg text-sm font-medium transition-colors"
                  >
                    <Search className="w-4 h-4" />
                    <span>Play</span>
                  </button>
                  <button
                    onClick={() => handleLikeSong(song)}
                    className={`p-2 rounded-full transition-colors ${
                      likedSongs.has(song.songId) 
                        ? 'text-accent bg-accent/20' 
                        : 'text-textSecondary hover:text-accent'
                    }`}
                  >
                    <Heart className={`w-5 h-5 ${likedSongs.has(song.songId) ? 'fill-current' : ''}`} />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {activeCategory === 'artists' && (
        <div className="space-y-6">
          <h2 className="text-xl font-semibold text-textPrimary">Featured Artists</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {mockArtists.map((artist) => (
              <div key={artist.artistId} className="bg-surface rounded-lg p-6 text-center">
                <img
                  src={artist.profileUrl}
                  alt={artist.name}
                  className="w-24 h-24 rounded-full mx-auto mb-4 object-cover"
                />
                <h3 className="text-xl font-semibold text-textPrimary mb-2">{artist.name}</h3>
                <p className="text-sm text-textSecondary mb-4 line-clamp-2">{artist.bio}</p>
                
                {/* Artist stats */}
                <div className="flex justify-center space-x-6 mb-4 text-sm">
                  <div className="text-center">
                    <p className="font-bold text-accent">12K</p>
                    <p className="text-textSecondary">Listeners</p>
                  </div>
                  <div className="text-center">
                    <p className="font-bold text-green-400">25</p>
                    <p className="text-textSecondary">Tracks</p>
                  </div>
                  <div className="text-center">
                    <p className="font-bold text-yellow-400">0.5 ETH</p>
                    <p className="text-textSecondary">Tips</p>
                  </div>
                </div>

                <div className="flex space-x-2">
                  <button className="flex-1 px-3 py-2 bg-primary hover:bg-primary/80 text-textPrimary border border-surface rounded-lg text-sm font-medium transition-colors">
                    View Profile
                  </button>
                  <TipButton artist={artist} variant="primary" />
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* No results */}
      {searchQuery && filteredSongs.length === 0 && (
        <div className="text-center py-12">
          <Search className="w-16 h-16 text-textSecondary mx-auto mb-4" />
          <h3 className="text-lg font-medium text-textPrimary mb-2">No results found</h3>
          <p className="text-textSecondary">
            Try adjusting your search terms or browse our featured content
          </p>
        </div>
      )}
    </div>
  );
};

export default DiscoverView;
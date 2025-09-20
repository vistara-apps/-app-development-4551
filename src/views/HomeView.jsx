import React from 'react';
import { Music, Users, TrendingUp, Play } from 'lucide-react';
import PlaylistCard from '../components/PlaylistCard';
import { mockPlaylists, mockActivity, mockUsers } from '../data/mockData';

const HomeView = () => {
  const recentPlaylists = mockPlaylists.slice(0, 2);
  
  const formatActivityText = (activity) => {
    const user = mockUsers.find(u => u.userId === activity.userId);
    const userName = user?.displayName || 'Someone';
    
    switch (activity.type) {
      case 'playlist_created':
        return `${userName} created "${activity.target}"`;
      case 'song_added':
        return `${userName} added "${activity.target}" to ${activity.playlist}`;
      case 'artist_tipped':
        return `${userName} tipped ${activity.target} ${activity.amount}`;
      case 'playlist_collaborated':
        return `${userName} joined "${activity.target}" as collaborator`;
      default:
        return `${userName} did something`;
    }
  };

  const getActivityIcon = (type) => {
    switch (type) {
      case 'playlist_created':
        return <Music className="w-4 h-4 text-accent" />;
      case 'song_added':
        return <Play className="w-4 h-4 text-green-400" />;
      case 'artist_tipped':
        return <TrendingUp className="w-4 h-4 text-yellow-400" />;
      case 'playlist_collaborated':
        return <Users className="w-4 h-4 text-purple-400" />;
      default:
        return <Music className="w-4 h-4 text-textSecondary" />;
    }
  };

  const formatTimeAgo = (timestamp) => {
    const now = new Date();
    const diff = now - timestamp;
    const hours = Math.floor(diff / (1000 * 60 * 60));
    const minutes = Math.floor(diff / (1000 * 60));
    
    if (hours >= 24) {
      const days = Math.floor(hours / 24);
      return `${days}d ago`;
    } else if (hours > 0) {
      return `${hours}h ago`;
    } else {
      return `${minutes}m ago`;
    }
  };

  return (
    <div className="space-y-8">
      {/* Hero Section */}
      <div className="text-center py-12 bg-gradient-to-r from-accent/20 to-purple-600/20 rounded-xl">
        <h1 className="text-4xl md:text-5xl font-bold text-textPrimary mb-4">
          Welcome to TuneSphere
        </h1>
        <p className="text-xl text-textSecondary mb-8 max-w-2xl mx-auto">
          Share, discover, and tip your music vibe with friends on Base
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <button className="px-8 py-3 bg-accent hover:bg-accent/80 text-white rounded-lg font-medium transition-colors">
            Create Playlist
          </button>
          <button className="px-8 py-3 bg-surface hover:bg-surface/80 text-textPrimary rounded-lg font-medium transition-colors">
            Discover Music
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Main Content */}
        <div className="lg:col-span-2 space-y-8">
          {/* Recent Playlists */}
          <section>
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-2xl font-semibold text-textPrimary">Recent Playlists</h2>
              <button className="text-accent hover:text-accent/80 font-medium">
                View All
              </button>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {recentPlaylists.map((playlist) => (
                <PlaylistCard key={playlist.playlistId} playlist={playlist} />
              ))}
            </div>
          </section>

          {/* Stats Cards */}
          <section>
            <h2 className="text-2xl font-semibold text-textPrimary mb-6">Your Stats</h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="bg-surface rounded-lg p-6 text-center">
                <Music className="w-8 h-8 text-accent mx-auto mb-2" />
                <p className="text-2xl font-bold text-textPrimary mb-1">12</p>
                <p className="text-sm text-textSecondary">Playlists Created</p>
              </div>
              <div className="bg-surface rounded-lg p-6 text-center">
                <Users className="w-8 h-8 text-green-400 mx-auto mb-2" />
                <p className="text-2xl font-bold text-textPrimary mb-1">45</p>
                <p className="text-sm text-textSecondary">Collaborations</p>
              </div>
              <div className="bg-surface rounded-lg p-6 text-center">
                <TrendingUp className="w-8 h-8 text-yellow-400 mx-auto mb-2" />
                <p className="text-2xl font-bold text-textPrimary mb-1">0.25</p>
                <p className="text-sm text-textSecondary">ETH Tipped</p>
              </div>
            </div>
          </section>
        </div>

        {/* Sidebar */}
        <div className="space-y-6">
          {/* Friend Activity */}
          <section>
            <h3 className="text-lg font-semibold text-textPrimary mb-4">Friend Activity</h3>
            <div className="bg-surface rounded-lg p-4 space-y-4">
              {mockActivity.slice(0, 5).map((activity) => {
                const user = mockUsers.find(u => u.userId === activity.userId);
                return (
                  <div key={activity.id} className="flex items-start space-x-3">
                    <img
                      src={user?.profilePicUrl}
                      alt={user?.displayName}
                      className="w-8 h-8 rounded-full object-cover flex-shrink-0"
                    />
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center space-x-2 mb-1">
                        {getActivityIcon(activity.type)}
                        <span className="text-xs text-textSecondary">
                          {formatTimeAgo(activity.timestamp)}
                        </span>
                      </div>
                      <p className="text-sm text-textPrimary">
                        {formatActivityText(activity)}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>
          </section>

          {/* Quick Actions */}
          <section>
            <h3 className="text-lg font-semibold text-textPrimary mb-4">Quick Actions</h3>
            <div className="space-y-3">
              <button className="w-full p-3 bg-surface hover:bg-surface/80 rounded-lg text-left transition-colors">
                <div className="flex items-center space-x-3">
                  <Music className="w-5 h-5 text-accent" />
                  <span className="text-textPrimary">Create Playlist</span>
                </div>
              </button>
              <button className="w-full p-3 bg-surface hover:bg-surface/80 rounded-lg text-left transition-colors">
                <div className="flex items-center space-x-3">
                  <Users className="w-5 h-5 text-green-400" />
                  <span className="text-textPrimary">Find Friends</span>
                </div>
              </button>
              <button className="w-full p-3 bg-surface hover:bg-surface/80 rounded-lg text-left transition-colors">
                <div className="flex items-center space-x-3">
                  <TrendingUp className="w-5 h-5 text-yellow-400" />
                  <span className="text-textPrimary">Trending Artists</span>
                </div>
              </button>
            </div>
          </section>
        </div>
      </div>
    </div>
  );
};

export default HomeView;
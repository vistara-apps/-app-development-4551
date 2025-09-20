import React, { useState } from 'react';
import { Users, UserPlus, Search, Activity } from 'lucide-react';
import UserProfile from '../components/UserProfile';
import { mockUsers, mockActivity } from '../data/mockData';

const FriendsView = () => {
  const [searchQuery, setSearchQuery] = useState('');
  const [activeTab, setActiveTab] = useState('friends'); // friends, activity, discover

  const currentUser = mockUsers[0]; // Mock current user
  const friends = mockUsers.slice(1); // Other users as friends
  const filteredFriends = friends.filter(user =>
    user.displayName.toLowerCase().includes(searchQuery.toLowerCase()) ||
    user.farcasterId.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const formatActivityText = (activity) => {
    const user = mockUsers.find(u => u.userId === activity.userId);
    const userName = user?.displayName || 'Someone';
    
    switch (activity.type) {
      case 'playlist_created':
        return `created "${activity.target}"`;
      case 'song_added':
        return `added "${activity.target}" to ${activity.playlist}`;
      case 'artist_tipped':
        return `tipped ${activity.target} ${activity.amount}`;
      case 'playlist_collaborated':
        return `joined "${activity.target}" as collaborator`;
      default:
        return 'did something';
    }
  };

  const getActivityIcon = (type) => {
    switch (type) {
      case 'playlist_created':
        return '🎵';
      case 'song_added':
        return '➕';
      case 'artist_tipped':
        return '💰';
      case 'playlist_collaborated':
        return '🤝';
      default:
        return '🎵';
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

  const tabs = [
    { id: 'friends', label: 'Friends', icon: Users },
    { id: 'activity', label: 'Activity', icon: Activity },
    { id: 'discover', label: 'Discover', icon: UserPlus },
  ];

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-3xl font-bold text-textPrimary">Friends</h1>
        <p className="text-textSecondary mt-1">Connect with your music community</p>
      </div>

      {/* User Profile */}
      <div className="bg-surface rounded-lg p-6">
        <h2 className="text-lg font-semibold text-textPrimary mb-4">Your Profile</h2>
        <UserProfile user={currentUser} variant="detailed" />
      </div>

      {/* Tabs */}
      <div className="flex space-x-1 bg-surface rounded-lg p-1">
        {tabs.map((tab) => {
          const Icon = tab.icon;
          return (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`
                flex-1 flex items-center justify-center space-x-2 px-4 py-2 rounded-md font-medium transition-colors
                ${activeTab === tab.id 
                  ? 'bg-accent text-white' 
                  : 'text-textSecondary hover:text-textPrimary'
                }
              `}
            >
              <Icon className="w-5 h-5" />
              <span>{tab.label}</span>
            </button>
          );
        })}
      </div>

      {/* Tab Content */}
      {activeTab === 'friends' && (
        <div className="space-y-6">
          {/* Search */}
          <div className="relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-textSecondary" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-10 pr-4 py-2 bg-surface border border-surface rounded-lg text-textPrimary placeholder-textSecondary focus:border-accent focus:outline-none"
              placeholder="Search friends..."
            />
          </div>

          {/* Friends Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredFriends.map((friend) => (
              <div key={friend.userId} className="bg-surface rounded-lg p-6">
                <UserProfile user={friend} variant="detailed" />
                <div className="mt-4 flex space-x-2">
                  <button className="flex-1 px-3 py-2 bg-accent hover:bg-accent/80 text-white rounded-lg text-sm font-medium transition-colors">
                    View Profile
                  </button>
                  <button className="px-3 py-2 bg-primary hover:bg-primary/80 text-textPrimary border border-surface rounded-lg text-sm font-medium transition-colors">
                    Message
                  </button>
                </div>
              </div>
            ))}
          </div>

          {filteredFriends.length === 0 && (
            <div className="text-center py-12">
              <Users className="w-16 h-16 text-textSecondary mx-auto mb-4" />
              <h3 className="text-lg font-medium text-textPrimary mb-2">No friends found</h3>
              <p className="text-textSecondary">
                {searchQuery ? 'Try adjusting your search terms' : 'Connect with other music lovers to get started'}
              </p>
            </div>
          )}
        </div>
      )}

      {activeTab === 'activity' && (
        <div className="space-y-4">
          <h2 className="text-xl font-semibold text-textPrimary">Recent Activity</h2>
          <div className="bg-surface rounded-lg divide-y divide-primary">
            {mockActivity.map((activity) => {
              const user = mockUsers.find(u => u.userId === activity.userId);
              return (
                <div key={activity.id} className="p-4 flex items-start space-x-4">
                  <img
                    src={user?.profilePicUrl}
                    alt={user?.displayName}
                    className="w-12 h-12 rounded-full object-cover flex-shrink-0"
                  />
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center space-x-2 mb-1">
                      <span className="text-lg">{getActivityIcon(activity.type)}</span>
                      <span className="font-medium text-textPrimary">{user?.displayName}</span>
                      <span className="text-textSecondary">{formatActivityText(activity)}</span>
                    </div>
                    <p className="text-sm text-textSecondary">
                      {formatTimeAgo(activity.timestamp)}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}

      {activeTab === 'discover' && (
        <div className="space-y-6">
          <h2 className="text-xl font-semibold text-textPrimary">Discover New Friends</h2>
          
          {/* Suggested Friends */}
          <div className="bg-surface rounded-lg p-6">
            <h3 className="text-lg font-medium text-textPrimary mb-4">Suggested for You</h3>
            <div className="space-y-4">
              {friends.slice(0, 3).map((user) => (
                <div key={user.userId} className="flex items-center justify-between">
                  <UserProfile user={user} variant="compact" />
                  <button className="px-4 py-2 bg-accent hover:bg-accent/80 text-white rounded-lg text-sm font-medium transition-colors">
                    Follow
                  </button>
                </div>
              ))}
            </div>
          </div>

          {/* Popular Users */}
          <div className="bg-surface rounded-lg p-6">
            <h3 className="text-lg font-medium text-textPrimary mb-4">Popular This Week</h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {friends.map((user) => (
                <div key={user.userId} className="bg-primary rounded-lg p-4 text-center">
                  <img
                    src={user.profilePicUrl}
                    alt={user.displayName}
                    className="w-16 h-16 rounded-full mx-auto mb-3 object-cover"
                  />
                  <h4 className="font-medium text-textPrimary mb-1">{user.displayName}</h4>
                  <p className="text-sm text-textSecondary mb-3">@{user.farcasterId}</p>
                  <button className="w-full px-3 py-2 bg-accent hover:bg-accent/80 text-white rounded-lg text-sm font-medium transition-colors">
                    Follow
                  </button>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default FriendsView;
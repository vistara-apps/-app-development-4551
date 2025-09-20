import React, { useState } from 'react';
import AppShell from './components/AppShell';
import HomeView from './views/HomeView';
import PlaylistsView from './views/PlaylistsView';
import FriendsView from './views/FriendsView';
import DiscoverView from './views/DiscoverView';

function App() {
  const [currentView, setCurrentView] = useState('home');

  const renderView = () => {
    switch (currentView) {
      case 'home':
        return <HomeView />;
      case 'playlists':
        return <PlaylistsView />;
      case 'friends':
        return <FriendsView />;
      case 'discover':
        return <DiscoverView />;
      default:
        return <HomeView />;
    }
  };

  return (
    <AppShell currentView={currentView} onViewChange={setCurrentView}>
      {renderView()}
    </AppShell>
  );
}

export default App;
export const mockUsers = [
  {
    userId: "1",
    farcasterId: "alice.eth",
    displayName: "Alice Cooper",
    profilePicUrl: "https://images.unsplash.com/photo-1494790108755-2616b612b786?w=150&h=150&fit=crop&crop=face",
    followedArtists: ["1", "2"],
    followers: 250,
    following: 180
  },
  {
    userId: "2",
    farcasterId: "bob.base",
    displayName: "Bob Dylan Jr",
    profilePicUrl: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&h=150&fit=crop&crop=face",
    followedArtists: ["2", "3"],
    followers: 180,
    following: 220
  },
  {
    userId: "3",
    farcasterId: "charlie.music",
    displayName: "Charlie Waves",
    profilePicUrl: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150&h=150&fit=crop&crop=face",
    followedArtists: ["1", "3"],
    followers: 320,
    following: 150
  }
];

export const mockArtists = [
  {
    artistId: "1",
    name: "Luna Soundwave",
    profileUrl: "https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?w=150&h=150&fit=crop&crop=face",
    bio: "Electronic artist creating ethereal soundscapes",
    walletAddress: "0x1234...5678"
  },
  {
    artistId: "2", 
    name: "Nova Bass",
    profileUrl: "https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=150&h=150&fit=crop&crop=face",
    bio: "Bass-heavy beats and cosmic vibes",
    walletAddress: "0xabcd...efgh"
  },
  {
    artistId: "3",
    name: "Echo Starlight",
    profileUrl: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=150&h=150&fit=crop&crop=face",
    bio: "Indie pop with a dreamy twist",
    walletAddress: "0x9876...5432"
  }
];

export const mockSongs = [
  {
    songId: "1",
    title: "Midnight Frequencies",
    artist: "Luna Soundwave",
    artistId: "1",
    album: "Digital Dreams",
    artworkUrl: "https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?w=300&h=300&fit=crop",
    previewUrl: "#",
    duration: "4:23"
  },
  {
    songId: "2",
    title: "Bass Drop Paradise",
    artist: "Nova Bass",
    artistId: "2",
    album: "Cosmic Beats",
    artworkUrl: "https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=300&h=300&fit=crop",
    previewUrl: "#",
    duration: "3:45"
  },
  {
    songId: "3",
    title: "Starlight Serenade",
    artist: "Echo Starlight",
    artistId: "3",
    album: "Dreamy Nights",
    artworkUrl: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=300&h=300&fit=crop",
    previewUrl: "#",
    duration: "5:12"
  },
  {
    songId: "4",
    title: "Neon Pulse",
    artist: "Luna Soundwave",
    artistId: "1",
    album: "Digital Dreams",
    artworkUrl: "https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?w=300&h=300&fit=crop",
    previewUrl: "#",
    duration: "3:58"
  },
  {
    songId: "5",
    title: "Gravity Waves",
    artist: "Nova Bass",
    artistId: "2",
    album: "Cosmic Beats",
    artworkUrl: "https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=300&h=300&fit=crop",
    previewUrl: "#",
    duration: "4:34"
  }
];

export const mockPlaylists = [
  {
    playlistId: "1",
    name: "Friday Vibes",
    description: "Perfect tracks for ending the week",
    creatorId: "1",
    collaborators: ["2", "3"],
    songs: ["1", "2", "3"],
    createdAt: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000)
  },
  {
    playlistId: "2",
    name: "Study Session",
    description: "Focus music for productive sessions",
    creatorId: "2",
    collaborators: ["1"],
    songs: ["1", "4"],
    createdAt: new Date(Date.now() - 5 * 24 * 60 * 60 * 1000)
  },
  {
    playlistId: "3",
    name: "Road Trip Mix",
    description: "Long drive soundtrack",
    creatorId: "3",
    collaborators: ["1", "2"],
    songs: ["2", "3", "5"],
    createdAt: new Date(Date.now() - 1 * 24 * 60 * 60 * 1000)
  }
];

export const mockActivity = [
  {
    id: "1",
    userId: "2",
    type: "playlist_created",
    target: "Study Session",
    timestamp: new Date(Date.now() - 2 * 60 * 60 * 1000)
  },
  {
    id: "2",
    userId: "1",
    type: "song_added",
    target: "Midnight Frequencies",
    playlist: "Friday Vibes",
    timestamp: new Date(Date.now() - 4 * 60 * 60 * 1000)
  },
  {
    id: "3",
    userId: "3",
    type: "artist_tipped",
    target: "Luna Soundwave",
    amount: "0.005 ETH",
    timestamp: new Date(Date.now() - 6 * 60 * 60 * 1000)
  },
  {
    id: "4",
    userId: "2",
    type: "playlist_collaborated",
    target: "Road Trip Mix",
    timestamp: new Date(Date.now() - 8 * 60 * 60 * 1000)
  }
];
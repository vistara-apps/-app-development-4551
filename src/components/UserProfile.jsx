import React from 'react';
import { User } from 'lucide-react';

const UserProfile = ({ user, variant = 'compact' }) => {
  if (!user) return null;

  if (variant === 'compact') {
    return (
      <div className="flex items-center space-x-3">
        <img
          src={user.profilePicUrl}
          alt={user.displayName}
          className="w-10 h-10 rounded-full object-cover"
          onError={(e) => {
            e.target.style.display = 'none';
            e.target.nextSibling.style.display = 'flex';
          }}
        />
        <div className="hidden w-10 h-10 bg-surface rounded-full items-center justify-center">
          <User className="w-5 h-5 text-textSecondary" />
        </div>
        <div className="flex-1 min-w-0">
          <p className="text-sm font-medium text-textPrimary truncate">
            {user.displayName}
          </p>
          <p className="text-xs text-textSecondary truncate">
            @{user.farcasterId}
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-surface rounded-lg p-6 text-center">
      <img
        src={user.profilePicUrl}
        alt={user.displayName}
        className="w-20 h-20 rounded-full mx-auto mb-4 object-cover"
        onError={(e) => {
          e.target.style.display = 'none';
          e.target.nextSibling.style.display = 'flex';
        }}
      />
      <div className="hidden w-20 h-20 bg-primary rounded-full mx-auto mb-4 items-center justify-center">
        <User className="w-10 h-10 text-textSecondary" />
      </div>
      <h3 className="text-xl font-semibold text-textPrimary mb-1">
        {user.displayName}
      </h3>
      <p className="text-textSecondary mb-4">@{user.farcasterId}</p>
      <div className="grid grid-cols-2 gap-4 text-center">
        <div>
          <p className="text-2xl font-bold text-accent">{user.followers}</p>
          <p className="text-sm text-textSecondary">Followers</p>
        </div>
        <div>
          <p className="text-2xl font-bold text-accent">{user.following}</p>
          <p className="text-sm text-textSecondary">Following</p>
        </div>
      </div>
    </div>
  );
};

export default UserProfile;
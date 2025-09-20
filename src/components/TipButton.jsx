import React, { useState } from 'react';
import { Heart, Loader2, DollarSign } from 'lucide-react';
import { usePaymentContext } from '../hooks/usePaymentContext';

const TipButton = ({ artist, variant = 'primary' }) => {
  const [isLoading, setIsLoading] = useState(false);
  const [showTipModal, setShowTipModal] = useState(false);
  const [tipAmount, setTipAmount] = useState('0.001');
  const [hasTipped, setHasTipped] = useState(false);
  const { createSession } = usePaymentContext();

  const handleTip = async () => {
    try {
      setIsLoading(true);
      await createSession(`$${tipAmount}`);
      setHasTipped(true);
      setShowTipModal(false);
      // In a real app, you'd update the backend here
    } catch (error) {
      console.error('Tip failed:', error);
      alert(error.message || 'Tip failed. Please try again.');
    } finally {
      setIsLoading(false);
    }
  };

  const buttonClasses = variant === 'primary' 
    ? 'bg-accent hover:bg-accent/80 text-white'
    : 'bg-surface hover:bg-surface/80 text-textPrimary border border-surface';

  return (
    <>
      <button
        onClick={() => setShowTipModal(true)}
        disabled={isLoading}
        className={`
          inline-flex items-center space-x-2 px-4 py-2 rounded-lg font-medium transition-colors
          ${buttonClasses}
          ${isLoading ? 'opacity-50 cursor-not-allowed' : ''}
          ${hasTipped ? 'bg-green-600 hover:bg-green-600/80' : ''}
        `}
      >
        {isLoading ? (
          <Loader2 className="w-4 h-4 animate-spin" />
        ) : hasTipped ? (
          <Heart className="w-4 h-4 fill-current" />
        ) : (
          <DollarSign className="w-4 h-4" />
        )}
        <span>
          {isLoading ? 'Tipping...' : hasTipped ? 'Tipped!' : 'Tip Artist'}
        </span>
      </button>

      {/* Tip Modal */}
      {showTipModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <div className="fixed inset-0 bg-black/50 backdrop-blur-sm" onClick={() => setShowTipModal(false)} />
          <div className="relative bg-primary rounded-xl p-6 w-full max-w-md animate-slide-up">
            <h3 className="text-xl font-semibold text-textPrimary mb-4">
              Tip {artist.name}
            </h3>
            
            <div className="flex items-center space-x-4 mb-6">
              <img
                src={artist.profileUrl}
                alt={artist.name}
                className="w-16 h-16 rounded-full object-cover"
              />
              <div>
                <h4 className="font-medium text-textPrimary">{artist.name}</h4>
                <p className="text-sm text-textSecondary">{artist.bio}</p>
              </div>
            </div>

            <div className="mb-6">
              <label className="block text-sm font-medium text-textPrimary mb-2">
                Tip Amount (ETH)
              </label>
              <div className="flex space-x-2">
                {['0.001', '0.005', '0.01', '0.05'].map((amount) => (
                  <button
                    key={amount}
                    onClick={() => setTipAmount(amount)}
                    className={`
                      flex-1 py-2 px-3 rounded-lg text-sm font-medium transition-colors
                      ${tipAmount === amount 
                        ? 'bg-accent text-white' 
                        : 'bg-surface text-textSecondary hover:text-textPrimary'
                      }
                    `}
                  >
                    {amount}
                  </button>
                ))}
              </div>
              <input
                type="number"
                step="0.001"
                min="0.001"
                value={tipAmount}
                onChange={(e) => setTipAmount(e.target.value)}
                className="w-full mt-3 px-3 py-2 bg-surface border border-surface rounded-lg text-textPrimary placeholder-textSecondary focus:border-accent focus:outline-none"
                placeholder="Custom amount"
              />
            </div>

            <div className="flex space-x-3">
              <button
                onClick={() => setShowTipModal(false)}
                className="flex-1 py-2 px-4 rounded-lg font-medium text-textSecondary bg-surface hover:bg-surface/80 transition-colors"
              >
                Cancel
              </button>
              <button
                onClick={handleTip}
                disabled={isLoading || !tipAmount}
                className="flex-1 py-2 px-4 rounded-lg font-medium bg-accent hover:bg-accent/80 text-white transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {isLoading ? 'Processing...' : `Tip ${tipAmount} ETH`}
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
};

export default TipButton;
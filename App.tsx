import React, { useState, useCallback } from 'react';
import { DuckPool } from './components/DuckPool';
import { DonationButton } from './components/DonationButton';
import { Header } from './components/Header';
import { Leaderboard } from './components/Leaderboard';
import { DonationModal } from './components/DonationModal';
import type { DuckData } from './types';

const playSplashSound = () => {
    try {
        const audioContext = new (window.AudioContext || (window as any).webkitAudioContext)();
        if (!audioContext) return;

        const duration = 0.5;
        const now = audioContext.currentTime;

        const bufferSize = audioContext.sampleRate * duration;
        const buffer = audioContext.createBuffer(1, bufferSize, audioContext.sampleRate);
        const output = buffer.getChannelData(0);
        for (let i = 0; i < bufferSize; i++) {
            output[i] = Math.random() * 2 - 1;
        }

        const noiseSource = audioContext.createBufferSource();
        noiseSource.buffer = buffer;

        const filter = audioContext.createBiquadFilter();
        filter.type = 'lowpass';
        filter.frequency.setValueAtTime(2000, now);
        filter.frequency.exponentialRampToValueAtTime(100, now + duration * 0.75);
        filter.Q.setValueAtTime(5, now);

        const gainNode = audioContext.createGain();
        gainNode.gain.setValueAtTime(0, now);
        gainNode.gain.linearRampToValueAtTime(0.5, now + 0.05);
        gainNode.gain.exponentialRampToValueAtTime(0.001, now + duration);

        noiseSource.connect(filter);
        filter.connect(gainNode);
        gainNode.connect(audioContext.destination);

        noiseSource.start(now);
        noiseSource.onended = () => {
            noiseSource.disconnect();
            filter.disconnect();
            gainNode.disconnect();
            if (audioContext.state !== 'closed') {
                audioContext.close();
            }
        };
    } catch (error) {
        console.error("Could not play splash sound:", error);
    }
};


const App: React.FC = () => {
  const [ducks, setDucks] = useState<DuckData[]>([]);
  const [isDonating, setIsDonating] = useState<boolean>(false);
  const [totalAmountRaised, setTotalAmountRaised] = useState<number>(0);
  const [keyCounter, setKeyCounter] = useState<number>(0);

  const [isModalOpen, setIsModalOpen] = useState<boolean>(false);
  const [currentDonorName, setCurrentDonorName] = useState<string>('');
  const [donationAmount, setDonationAmount] = useState<number>(1);
  const [donors, setDonors] = useState<{ [key: string]: number }>({});
  const [latestDonor, setLatestDonor] = useState<{ name: string; amount: number } | null>(null);

  const handleDonateClick = useCallback(() => {
    setIsModalOpen(true);
  }, []);
  
  const handleConfirmDonation = useCallback((amount: number) => {
    setIsModalOpen(false);
    setIsDonating(true);
    // Simulate a donation processing delay
    setTimeout(() => {
      const nameToAdd = currentDonorName.trim() === '' ? 'Anónimo' : currentDonorName.trim();
      const finalAmount = amount > 0 ? amount : 1;

      // 1. Calculate the next state for donors to find the top one
      const nextDonors = {
          ...donors,
          [nameToAdd]: (donors[nameToAdd] || 0) + finalAmount
      };

      // 2. Find the top donor from the next state
      let maxAmount = -1;
      let topDonorName: string | null = null;
      for (const [name, totalAmount] of Object.entries(nextDonors)) {
          if (totalAmount > maxAmount) {
              maxAmount = totalAmount;
              topDonorName = name;
          }
      }
      
      // 3. Create new duck data
      let x, y;
      const poolRadius = 45; // 50% radius with 5% margin
      do {
        x = Math.random() * 100;
        y = Math.random() * 100;
      } while (Math.sqrt(Math.pow(x - 50, 2) + Math.pow(y - 50, 2)) > poolRadius);

      const newDuck: DuckData = {
          id: keyCounter,
          x,
          y,
          rotation: Math.random() * 360,
          scale: 0, // Placeholder, will be calculated in the next step
          animationDelay: `0s`,
          animationDuration: `${10 + Math.min(15, finalAmount * 0.5) + Math.random() * 10}s`, // Bigger ducks are more graceful
          donorName: nameToAdd,
          amount: finalAmount,
      };

      // 4. Add the new duck and resize ALL ducks based on the top donor status
      const allDucks = [...ducks, newDuck];
      const updatedDucks = allDucks.map(duck => {
        // Base size is determined by the individual donation amount
        const normalScale = Math.min(3, 0.8 + duck.amount * 0.1);
        
        // Check if this duck belongs to the current top donor
        const isTopDonor = duck.donorName === topDonorName;

        // If it's the top donor, double the duck's size!
        const targetScale = isTopDonor ? normalScale * 2 : normalScale;

        // Apply the new scale, with a maximum cap to keep things tidy
        return { ...duck, scale: Math.min(6, targetScale) };
      });
      
      playSplashSound();

      // 5. Set all new states
      setDucks(updatedDucks);
      setTotalAmountRaised((prev) => prev + finalAmount);
      setKeyCounter((prev) => prev + 1);
      setDonors(nextDonors);
      
      // Track the latest donor for the leaderboard
      setLatestDonor({ name: nameToAdd, amount: finalAmount });

      setIsDonating(false);
      setCurrentDonorName(''); // Reset for next time
      setDonationAmount(1); // Reset amount for next time
    }, 700);
  }, [ducks, donors, currentDonorName, keyCounter]);

  const handleCloseModal = () => {
    setIsModalOpen(false);
    setDonationAmount(1); // Also reset amount on close
  }

  return (
    <div className="bg-slate-100 min-h-screen w-full flex flex-col items-center justify-start p-4 lg:p-8 font-sans overflow-y-auto">
        <div className="w-full max-w-7xl mx-auto h-full flex flex-col lg:flex-row items-center lg:items-start justify-center gap-8">
            {/* Main content: Header + Pool + Button */}
            <div className="flex flex-col items-center w-full max-w-2xl">
                <Header totalAmountRaised={totalAmountRaised} duckCount={ducks.length} />
                <DuckPool ducks={ducks} />
                <div className="w-full mt-8 flex justify-center">
                    <DonationButton onClick={handleDonateClick} isLoading={isDonating} />
                </div>
            </div>

            {/* Leaderboard */}
            <Leaderboard donors={donors} latestDonor={latestDonor} />
        </div>

      <DonationModal
        isOpen={isModalOpen}
        onClose={handleCloseModal}
        onConfirm={handleConfirmDonation}
        name={currentDonorName}
        setName={setCurrentDonorName}
        amount={donationAmount}
        setAmount={setDonationAmount}
      />
    </div>
  );
};

export default App;
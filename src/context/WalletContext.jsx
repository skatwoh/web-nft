import React, { createContext, useContext, useState, useEffect } from 'react';

const WalletContext = createContext();

export const WalletProvider = ({ children }) => {
  const [account, setAccount] = useState(null);
  const [balance, setBalance] = useState("0.00");
  const [isConnecting, setIsConnecting] = useState(false);

  const connectWallet = async () => {
    setIsConnecting(true);
    // Simulate wallet connection delay
    setTimeout(() => {
      setAccount("0x71C765...d897");
      setBalance("12.45");
      setIsConnecting(false);
    }, 1000);
  };

  const disconnectWallet = () => {
    setAccount(null);
    setBalance("0.00");
  };

  return (
    <WalletContext.Provider value={{
      account,
      balance,
      isConnecting,
      connectWallet,
      disconnectWallet
    }}>
      {children}
    </WalletContext.Provider>
  );
};

export const useWallet = () => useContext(WalletContext);

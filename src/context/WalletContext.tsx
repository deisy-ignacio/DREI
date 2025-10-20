import  { useState, createContext, useContext } from 'react';
type WalletContextType = {
  isConnected: boolean;
  address: string | null;
  isAdmin: boolean;
  isLoading: boolean;
  connectWallet: () => void;
  disconnectWallet: () => void;
};
const WalletContext = createContext<WalletContextType | undefined>(undefined);
export function WalletProvider({
  children
}: {
  children: React.ReactNode;
}) {
  const [isConnected, setIsConnected] = useState(false);
  const [address, setAddress] = useState<string | null>(null);
  const [isAdmin, setIsAdmin] = useState(false);
   const [isLoading, setIsLoading] = useState(false); 

  
   const connectWallet = async () => {
    setIsLoading(true);     
    try {
      await new Promise(resolve => setTimeout(resolve, 3000));
      
      setIsConnected(true);
      setAddress('0x1234...5678');
      
      setIsAdmin(Math.random() > 0.8); 
    } catch (error) {
      console.error('Failed to connect wallet:', error);
    } finally {
      setIsLoading(false); 
    }
  };

  const disconnectWallet = () => {
    setIsConnected(false);
    setAddress(null);
    setIsAdmin(false);
  };
  return <WalletContext.Provider value={{
    isConnected,
    address,
    isAdmin,
    isLoading,
    connectWallet,
    disconnectWallet
  }}>
      {children}
    </WalletContext.Provider>;
}
export const useWallet = () => {
  const context = useContext(WalletContext);
  if (context === undefined) {
    throw new Error('useWallet must be used within a WalletProvider');
  }
  return context;
};
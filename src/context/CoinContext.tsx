import React, { createContext, useContext, useState, ReactNode } from "react";
import { mockUser } from "../utils/dummyData";

interface CoinContextType {
  coins: number;
  addCoins: (amount: number) => void;
  spendCoins: (amount: number) => boolean;
  getCoins: () => number;
}

const CoinContext = createContext<CoinContextType | undefined>(undefined);

export const useCoins = () => {
  const context = useContext(CoinContext);
  if (!context) {
    throw new Error("useCoins must be used within a CoinProvider");
  }
  return context;
};

export const CoinProvider: React.FC<{ children: ReactNode }> = ({
  children,
}) => {
  const [coins, setCoins] = useState(mockUser.coins);

  const addCoins = (amount: number) => {
    setCoins((prev) => prev + amount);
  };

  const spendCoins = (amount: number): boolean => {
    if (coins >= amount) {
      setCoins((prev) => prev - amount);
      return true;
    }
    return false;
  };

  const getCoins = () => coins;

  const value: CoinContextType = {
    coins,
    addCoins,
    spendCoins,
    getCoins,
  };

  return <CoinContext.Provider value={value}>{children}</CoinContext.Provider>;
};

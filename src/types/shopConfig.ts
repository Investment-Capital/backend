import Upgrade from "./upgrade";

type ShopConfig = {
  permanent: boolean;
  name: string;
  icon: string;
  id: string;

  rewards: {
    upgrade: Upgrade;
    xp: number;
  };

  basePrice: number;
  tiers: number;
  priceScale: number;
};

export default ShopConfig;

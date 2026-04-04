import Upgrade from "./upgrade";

type ShopConfig = {
  permanent: boolean;
  name: string;
  icon: string;
  id: string;
  upgrade: Upgrade;

  basePrice: number;
  tiers: number;
  priceScale: number;
};

export default ShopConfig;

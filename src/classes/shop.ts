import ShopConfig from "../types/shopConfig";

class Shop {
  static cost = (tier: number, shopConfig: ShopConfig) => {
    return shopConfig.basePrice * shopConfig.priceScale ** (tier - 1);
  };
}

export default Shop;

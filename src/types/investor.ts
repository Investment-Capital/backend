type Investor = {
  account: {
    infomation: {
      password: string;
      authorization: string;
    };
    profile: {
      username: string;
      id: string;
    };
  };

  cash: number;
  xp: number;
  prestige: number;

  stocks: Map<string, number>;
  shop: Map<string, number>;

  admin: boolean;
  created: number;
};

export default Investor;

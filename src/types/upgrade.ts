import UpgradeEnum from "../enums/upgrade";

type Upgrade = {
  amount: number;
  effect: "addition" | "multiplication";
  type: UpgradeEnum;
};

export default Upgrade;

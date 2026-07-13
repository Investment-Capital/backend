import Route from "../../../types/route";

export default {
  method: "ws",
  event: "levelConfig",
  path: "/levels/updates",
} satisfies Route;

import DatabaseWatcher from "../../types/databaseWatcher";
import shopConfig from "../schemas/shopConfig";

export default {
  model: shopConfig,
  execute: (cache, change) => {
    if (change.operationType == "insert" || change.operationType == "update")
      cache.events.emit("shop", change.fullDocument);
  },
} satisfies DatabaseWatcher;

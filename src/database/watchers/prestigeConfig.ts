import DatabaseWatcher from "../../types/databaseWatcher";
import prestigeConfig from "../schemas/prestigeConfig";

export default {
  model: prestigeConfig,
  execute: (cache, change) => {
    if (change.operationType == "insert" || change.operationType == "update")
      cache.events.emit("prestigeConfig", change.fullDocument);
  },
} satisfies DatabaseWatcher;

import { openDB } from "idb";

export const dbPromise = openDB("virtual-wardrobe-db", 2, {
  upgrade(db) {

    if (!db.objectStoreNames.contains("items")) {
      db.createObjectStore("items", {
        keyPath: "id",
        autoIncrement: true
      });
    }

    if (!db.objectStoreNames.contains("plans")) {
      db.createObjectStore("plans", {
        keyPath: "id",
        autoIncrement: true
      });
    }

  },
});
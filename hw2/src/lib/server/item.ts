import { ObjectId, type WithId } from "mongodb";

import { ObjectId } from "mongodb";
import { db } from "./mongo";

export interface Item {
  userId: string;
  text: string;
  done: boolean;
  createdAt: Date;
}

const items = db.collection<Item>("items");

export async function createItem(userId: string, text: string): Promise<string> {
  const result = await items.insertOne({
    userId,
    text,
    done: false,
    createdAt: new Date(),
  });
  return result.insertedId.toString();
}

export async function getItem(userId: string, id: string): Promise<WithId<Item> | null> {
  if (!ObjectId.isValid(id)) return null;
  return items.findOne({ _id: new ObjectId(id), userId });
}

export async function listItems(filter: { userId: string; done?: boolean }): Promise<WithId<Item>[]> {
  return items.find(filter).sort({ createdAt: -1 }).toArray();
}
export async function getItem(id: string): Promise<Item | null> {
  if (!ObjectId.isValid(id)) return null;
  return items.findOne({ _id: new ObjectId(id) });
}

export async function listItems(filter: { userId: string; done?: boolean }): Promise<Item[]> {
  return items.find(filter).sort({ createdAt: -1 }).toArray();
}

export async function editItem(userId: string, id: string, updates: { done?: boolean, text?: string }): Promise<boolean> {
  if (!ObjectId.isValid(id)) return false;
  if (Object.keys(updates).length === 0) return false;
  const result = await items.updateOne(
    { _id: new ObjectId(id), userId },
    { $set: updates }
  );
  return result.matchedCount > 0;
}

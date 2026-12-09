<<<<<<< HEAD
import { ObjectId, type WithId } from "mongodb";
=======
import { ObjectId } from "mongodb";
>>>>>>> 7cc8e41aa0e050f225248f0f9f06d762befc16c5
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

<<<<<<< HEAD
export async function getItem(userId: string, id: string): Promise<WithId<Item> | null> {
  if (!ObjectId.isValid(id)) return null;
  return items.findOne({ _id: new ObjectId(id), userId });
}

export async function listItems(filter: { userId: string; done?: boolean }): Promise<WithId<Item>[]> {
=======
export async function getItem(id: string): Promise<Item | null> {
  if (!ObjectId.isValid(id)) return null;
  return items.findOne({ _id: new ObjectId(id) });
}

export async function listItems(filter: { userId: string; done?: boolean }): Promise<Item[]> {
>>>>>>> 7cc8e41aa0e050f225248f0f9f06d762befc16c5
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
import { ObjectId, type WithId } from "mongodb";
import { db } from "./mongo";

export interface Item {
  userId: string;
  text: string;
  done: boolean;
  createdAt: Date;
  categoryId: string | null;
}

export interface Category {
  name: string;
}

const categories = db.collection<Category>("categories");

const items = db.collection<Item>("items");

// items 

export async function createItem(userId: string, text: string): Promise<string> {
  const result = await items.insertOne({
    userId,
    text,
    done: false,
    createdAt: new Date(),
    categoryId: null,
  });
  return result.insertedId.toString();
}

export async function getItem(userId: string, id: string): Promise<WithId<Item> | null> {
  if (!ObjectId.isValid(id)) return null;
  return items.findOne({ _id: new ObjectId(id), userId });
}

export async function listItems(filter: { userId: string; done?: boolean; categoryId?: string }): Promise<WithId<Item>[]> {
  return items.find(filter).sort({ createdAt: -1 }).toArray();
}

export async function editItem(userId: string, id: string, updates: { done?: boolean, text?: string, categoryId?: string }): Promise<boolean> {
  if (!ObjectId.isValid(id)) return false;
  if (Object.keys(updates).length === 0) return false;
  const result = await items.updateOne(
    { _id: new ObjectId(id), userId },
    { $set: updates }
  );
  return result.matchedCount > 0;
}

// categories

export async function getCategory(id: string): Promise<WithId<Category> | null> {
  if (!ObjectId.isValid(id)) return null;
  return categories.findOne({ _id: new ObjectId(id), id });
}
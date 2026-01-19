import { ObjectId } from 'mongodb';
import clientPromise from './mongodb';

export async function getItemsFromDB() {
  try {
    const client = await clientPromise;
    const db = client.db(process.env.DB_NAME);
    const collection = db.collection("items");

    const fruits = await collection
      .find({})
      .sort({ createdAt: -1 })
      .limit(50)
      .toArray();
    
    // Convert MongoDB ObjectId to string for JSON serialization
    return fruits.map(fruit => ({
      ...fruit,
      _id: fruit._id.toString(),
    }));
  } catch (error) {
    console.error('Error fetching items from database:', error);
    return [];
  }
}

export async function getItemByIdFromDB(id) {
  try {
    // Validate ObjectId
    if (!ObjectId.isValid(id)) {
      return null;
    }

    const client = await clientPromise;
    const db = client.db(process.env.DB_NAME);
    const collection = db.collection("items");

    const fruit = await collection.findOne({ _id: new ObjectId(id) });
    
    if (!fruit) {
      return null;
    }

    // Convert MongoDB ObjectId to string for JSON serialization
    return {
      ...fruit,
      _id: fruit._id.toString(),
    };
  } catch (error) {
    console.error('Error fetching item from database:', error);
    return null;
  }
}

export async function addItemToDB(itemData) {
  try {
    const client = await clientPromise;
    const db = client.db(process.env.DB_NAME);
    const collection = db.collection("items");

    const fruit = {
      ...itemData,
      price: parseFloat(itemData.price),
      createdAt: new Date(),
    };

    const result = await collection.insertOne(fruit);
    
    return {
      ...fruit,
      _id: result.insertedId.toString(),
    };
  } catch (error) {
    console.error('Error adding item to database:', error);
    throw error;
  }
}

export async function deleteItemFromDB(id) {
  try {
    // Validate ObjectId
    if (!ObjectId.isValid(id)) {
      return false;
    }

    const client = await clientPromise;
    const db = client.db(process.env.DB_NAME);
    const collection = db.collection("items");

    const result = await collection.deleteOne({ _id: new ObjectId(id) });
    
    return result.deletedCount > 0;
  } catch (error) {
    console.error('Error deleting item from database:', error);
    return false;
  }
}
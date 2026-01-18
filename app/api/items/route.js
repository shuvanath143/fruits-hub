import { NextResponse } from "next/server";
import clientPromise from "../../../lib/mongodb";

export async function GET() {
  try {
    const client = await clientPromise;
    const db = client.db(process.env.DB_NAME);
    const collection = db.collection("items");

    const fruits = await collection
      .find({})
      .sort({ createdAt: -1 })
      .limit(50)
      .toArray();
    
    return NextResponse.json(fruits);
  } catch (error) {
    console.error("Error fetching fruits:", error);
    return NextResponse.json({ message: "Server error", error: error.message }, { status: 500 });
  }
}

export async function POST(request) {
  try {
    const body = await request.json();
    const {
      name,
      description,
      price,
      unit,
      image,
      category,
      origin,
      inStock,
    } = body;

    if (!name || !description || !price || !unit || !image || !category) {
      return NextResponse.json(
        { message: "Missing required fields" },
        { status: 400 }
      );
    }

    const fruit = {
      name,
      description,
      price: parseFloat(price),
      unit,
      image,
      category,
      origin: origin || "",
      inStock: inStock !== undefined ? inStock : true,
      createdAt: new Date(),
    };

    const client = await clientPromise;
    const db = client.db(process.env.DB_NAME);
    const collection = db.collection("items");

    const result = await collection.insertOne(fruit);

    return NextResponse.json({ ...fruit, _id: result.insertedId }, { status: 201 });
  } catch (error) {
    console.error("Error creating fruit:", error);
    return NextResponse.json({ message: "Server error" }, { status: 500 });
  }
}
// import { NextResponse } from 'next/server';
// import { ObjectId } from 'mongodb';
// import clientPromise from '../../../../lib/mongodb';

// // GET /api/items/[id] - Get single fruit
// export async function GET(request, { params }) {
//   try {
//     const { id } = params;

//     // Validate ObjectId
//     if (!ObjectId.isValid(id)) {
//       return NextResponse.json(
//         { message: 'Invalid fruit ID' },
//         { status: 400 }
//       );
//     }

//     const client = await clientPromise;
//     const db = client.db(process.env.DB_NAME);
//     const collection = db.collection('items');

//     const fruit = await collection.findOne(
//       { _id: new ObjectId(id) },
//       { maxTimeMS: 5000 } // 5 second timeout
//     );

//     if (!fruit) {
//       return NextResponse.json(
//         { message: 'Fruit not found' },
//         { status: 404 }
//       );
//     }

//     return NextResponse.json(fruit, {
//       headers: {
//         'Cache-Control': 'public, s-maxage=300, stale-while-revalidate=600'
//       }
//     });
//   } catch (error) {
//     console.error('Error fetching fruit:', error);
//     return NextResponse.json(
//       { message: 'Server error while fetching fruit' },
//       { status: 500 }
//     );
//   }
// }

// // DELETE /api/items/[id] - Delete fruit
// export async function DELETE(request, { params }) {
//   try {
//     const { id } = params;

//     // Validate ObjectId
//     if (!ObjectId.isValid(id)) {
//       return NextResponse.json(
//         { message: 'Invalid fruit ID' },
//         { status: 400 }
//       );
//     }

//     const client = await clientPromise;
//     const db = client.db(process.env.DB_NAME);
//     const collection = db.collection('items');

//     const result = await collection.deleteOne(
//       { _id: new ObjectId(id) },
//       { maxTimeMS: 5000 } // 5 second timeout
//     );

//     if (result.deletedCount === 0) {
//       return NextResponse.json(
//         { message: 'Fruit not found' },
//         { status: 404 }
//       );
//     }

//     return NextResponse.json(
//       { message: 'Fruit deleted successfully' },
//       { status: 200 }
//     );
//   } catch (error) {
//     console.error('Error deleting fruit:', error);
//     return NextResponse.json(
//       { message: 'Server error while deleting fruit' },
//       { status: 500 }
//     );
//   }
// }

import { NextResponse } from "next/server";
import { ObjectId } from "mongodb";
import clientPromise from "../../../../lib/mongodb";

export async function GET(request, { params }) {
  try {
    const { id } = await params;

    if (!ObjectId.isValid(id)) {
      return NextResponse.json({ message: "Invalid ID" }, { status: 400 });
    }

    const client = await clientPromise;
    const db = client.db(process.env.DB_NAME);
    const collection = db.collection("items");

    const fruit = await collection.findOne({ _id: new ObjectId(id) });

    if (!fruit) {
      return NextResponse.json({ message: "Not found" }, { status: 404 });
    }

    return NextResponse.json(fruit);
  } catch (error) {
    console.error("Error fetching item:", error);
    return NextResponse.json({ message: "Server error" }, { status: 500 });
  }
}

export async function DELETE(request, { params }) {
  try {
    const { id } = params;

    if (!ObjectId.isValid(id)) {
      return NextResponse.json({ message: "Invalid ID" }, { status: 400 });
    }

    const client = await clientPromise;
    const db = client.db(process.env.DB_NAME);
    const collection = db.collection("items");

    const result = await collection.deleteOne({ _id: new ObjectId(id) });

    if (result.deletedCount === 0) {
      return NextResponse.json({ message: "Not found" }, { status: 404 });
    }

    return NextResponse.json({ message: "Deleted" });
  } catch (error) {
    console.error("Error deleting item:", error);
    return NextResponse.json({ message: "Server error" }, { status: 500 });
  }
}

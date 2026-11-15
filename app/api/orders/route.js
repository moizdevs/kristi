import connectToDatabase from "@/lib/dbConnect";
import { Order } from "@/Models/Order";
import { Product } from "@/Models/Product";

export async function GET() {
  try {
    await connectToDatabase();

    // The admin screens read only a title and thumbnail from each ordered product.
    const orders = await Order.find()
      .populate({ path: 'products.productId', select: { title: 1, images: { $slice: 1 } } })
      .sort({ createdAt: -1 })
      .lean();
    return new Response(JSON.stringify({ orders }), { status: 200 });
  } catch (error) {
    console.error('Error fetching orders:', error);
    return new Response(JSON.stringify({ error: 'Failed to fetch orders' }), { status: 500 });
  }
}

export async function POST(request) {
  await connectToDatabase();

  try {
    const body = await request.json();
    const order = new Order(body);
    await order.save();
    return new Response(JSON.stringify({ message: 'Order created successfully', order }), { status: 201 });
  } catch (error) {
    console.error('Error creating order:', error);
    return new Response(JSON.stringify({ error: 'Failed to create order' }), { status: 500 });
  }
}
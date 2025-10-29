// src/app/api/banners/route.ts
import { db } from "@/lib/db";
import { banners } from "@/lib/db/schema/banners";
import { products, productImages } from "@/lib/db/schema";
import { eq } from "drizzle-orm";

export async function GET() {
  try {
    // ✅ Step 1: Try active banners
    const activeBanners = await db
      .select()
      .from(banners)
      .where(eq(banners.isActive, true))
      .orderBy(banners.displayOrder);

    if (activeBanners.length > 0) {
      return Response.json({ banners: activeBanners, products: [] });
    }

    // ✅ Step 2: Fallback to featured products
    const featuredProducts = await db
      .select({
        id: products.id,
        name: products.name,
        price: products.price,
        imageUrl: productImages.url,
      })
      .from(products)
      .leftJoin(productImages, eq(products.id, productImages.productId))
      .where(eq(products.isfeatured, true))
      .limit(6);

    return Response.json({ banners: [], products: featuredProducts });
  } catch (error) {
    console.error("Error fetching banners/products:", error);
    return new Response("Failed to fetch banners/products", { status: 500 });
  }
}

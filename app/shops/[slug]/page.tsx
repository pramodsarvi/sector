import { ShopDetail } from "../../shop-detail";

export default async function ShopPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  return <ShopDetail slug={slug} />;
}

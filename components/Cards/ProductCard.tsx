import Image from "next/image";
import { Card, CardContent } from "../ui/card";

type Product = {
  id: string;
  title: string;
  price: string;
  description: string;
  category: string;
  brand: string;
  stock: string;
  image: string;
  specs: {
    color: string;
    weight: string;
    storage: string;
  };
  rating: {
    rate: number;
    count: number;
  };
};
async function ProductCard({
  brand,
  category,
  id,
  description,
  image,
  price,
  rating,
  specs,
  stock,
  title,
}: Product) {
  return (
    <Card>
      <CardContent>
        <Image src={image} width={100} loading="eager" height={100} alt={title} />
      </CardContent>
    </Card>
  );
}

export default ProductCard;

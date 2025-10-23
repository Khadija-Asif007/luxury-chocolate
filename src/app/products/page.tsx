import ProductCard from "@/components/productcard";

const products = [
  { name: "Dark Chocolate Truffle", price: "$15", image: "/chocolate1.jpg" },
  { name: "Milk Chocolate Bar", price: "$10", image: "/chocolate2.jpg" },
  { name: "Hazelnut Bonbons", price: "$20", image: "/chocolate3.jpg" },
  { name: "Chocolate Macarons", price: "$18", image: "/chocolate4.jpg" },
];

export default function Products() {
  return (
    <section className="py-20 px-6 text-center">
      <h1 className="text-4xl font-bold text-brown mb-12">Our Collection</h1>
      <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-10">
        {products.map((p, i) => (
          <ProductCard key={i} {...p} />
        ))}
      </div>
    </section>
  );
}

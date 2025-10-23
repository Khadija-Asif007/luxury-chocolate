import Image from "next/image";

export default function ProductCard({ name, price, image }: any) {
  return (
    <div className="border rounded-2xl shadow-sm hover:shadow-lg transition p-4 bg-cream">
      <Image src={image} alt={name} width={400} height={400} className="rounded-lg" />
      <h3 className="mt-4 text-xl font-semibold text-brown">{name}</h3>
      <p className="text-brown/70">{price}</p>
      <button className="mt-3 bg-brown text-cream px-5 py-2 rounded-full hover:bg-brown/80 transition">
        Order Now
      </button>
    </div>
  );
}

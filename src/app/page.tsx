import Image from "next/image";
import ChocolatePourAnimation from "@/components/chocolatepouranimation";

export default function Home() {
  return (
    <section className="relative text-center py-32 px-6">
      <Image
        src="/cl.jpg"
        alt="Luxury Chocolate Hero"
        width={1200}
        height={600}
        className="rounded-2xl shadow-lg object-cover"
      />
      <div className="absolute top-1/3 left-1/2 -translate-x-1/2 text-brown">
        <h1 className="text-6xl font-bold drop-shadow-lg">ChocoLux</h1>
        <p className="text-lg mt-4">Indulge in the finest chocolates and desserts</p>
      </div>
      <ChocolatePourAnimation />
    </section>
  );
}

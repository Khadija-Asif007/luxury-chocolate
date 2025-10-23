export default function Contact() {
  return (
    <section className="py-20 text-center max-w-md mx-auto">
      <h2 className="text-4xl font-bold text-brown mb-6">Contact Us</h2>
      <form className="flex flex-col gap-4">
        <input type="text" placeholder="Your Name" className="border p-3 rounded-md" />
        <input type="email" placeholder="Your Email" className="border p-3 rounded-md" />
        <textarea placeholder="Your Message" className="border p-3 rounded-md h-32"></textarea>
        <button className="bg-brown text-cream py-2 rounded-md">Send Message</button>
      </form>
    </section>
  );
}

export default function Footer() {
  return (
    <footer className="bg-cream py-12 mt-20 border-t border-brown/20 text-center">
      <h4 className="text-2xl font-bold text-brown mb-4">Join Our Newsletter</h4>
      <form className="flex justify-center gap-2 mb-6 flex-wrap">
        <input
          type="email"
          placeholder="Enter your email"
          className="border p-3 rounded-md w-64"
        />
        <button className="bg-brown text-cream px-6 py-3 rounded-md hover:bg-brown/80 transition">
          Subscribe
        </button>
      </form>
      <p className="text-brown/50 text-sm">
        © 2025 ChocoLux. All rights reserved.
      </p>
    </footer>
  );
}

export default function ContactPage() {
  return (
    <div className="min-h-screen bg-linear-to-br from-sky-50 to-white py-16 px-6">
      <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-12 items-center">
        {/* Left Content */}
        <div>
          <h1 className="text-4xl font-bold text-sky-600 mb-4">Contact Us</h1>
          <p className="text-gray-600 mb-8">
            Planning your next adventure? Get in touch with us and let us create
            unforgettable travel experiences for you.
          </p>

          <div className="space-y-4 text-gray-700">
            <p>
              <span className="font-semibold">📍 Address:</span> Bhubaneswar,
              Odisha
            </p>
            <p>
              <span className="font-semibold">📧 Email:</span>{" "}
              travelguide@gmail.com
            </p>
            <p>
              <span className="font-semibold">📞 Phone:</span> +91 98765 43210
            </p>
          </div>
        </div>

        {/* Contact Form */}
        <div className="bg-white shadow-lg rounded-2xl p-8">
          <h2 className="text-2xl font-semibold text-gray-800 mb-6">
            Send Us a Message
          </h2>

          <form className="space-y-5">
            <input
              type="text"
              placeholder="Your Name"
              className="w-full px-4 py-3 border rounded-xl focus:outline-none focus:ring-2 focus:ring-sky-500"
              required
            />

            <input
              type="email"
              placeholder="Your Email"
              className="w-full px-4 py-3 border rounded-xl focus:outline-none focus:ring-2 focus:ring-sky-500"
              required
            />

            <textarea
              rows="4"
              placeholder="Your Message"
              className="w-full px-4 py-3 border rounded-xl focus:outline-none focus:ring-2 focus:ring-sky-500"
              required
            ></textarea>

            <button
              type="submit"
              className="w-full bg-sky-600 text-white py-3 rounded-xl font-semibold hover:bg-sky-700 transition"
            >
              Send Message
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}

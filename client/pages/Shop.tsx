import Header from "@/components/Header";

export default function Shop() {
  return (
    <div className="min-h-screen bg-amber-50">
      <Header />
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="text-center">
          <h2 className="text-4xl font-bold text-amber-900 mb-4">Shop</h2>
          <p className="text-lg text-amber-800 mb-6">
            The shop page is coming soon. Continue with your next prompt to customize this page!
          </p>
          <div className="bg-white rounded-lg p-8 max-w-2xl mx-auto border border-amber-200">
            <p className="text-amber-700">
              Tell us what you'd like to see here - product listings, filters, featured items, or anything else!
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

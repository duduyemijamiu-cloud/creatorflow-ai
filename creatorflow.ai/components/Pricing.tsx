export default function Pricing() {
  return (
    <section
      id="pricing"
      className="py-24 bg-slate-950 text-white"
    >
      <div className="max-w-6xl mx-auto px-8">

        <h2 className="text-4xl font-bold text-center mb-12">
          Pricing Plans
        </h2>

        <div className="grid md:grid-cols-3 gap-8">

          <div className="bg-slate-900 p-8 rounded-xl">
            <h3 className="text-2xl font-bold mb-4">
              Free
            </h3>

            <p className="text-4xl font-bold mb-6">
              $0
            </p>

            <ul className="space-y-3">
              <li>✓ 5 AI Scripts</li>
              <li>✓ Basic Images</li>
              <li>✓ Community Support</li>
            </ul>
          </div>

          <div className="bg-blue-600 p-8 rounded-xl">
            <h3 className="text-2xl font-bold mb-4">
              Pro
            </h3>

            <p className="text-4xl font-bold mb-6">
              $19/month
            </p>

            <ul className="space-y-3">
              <li>✓ Unlimited Scripts</li>
              <li>✓ AI Images</li>
              <li>✓ AI Voice</li>
              <li>✓ AI Videos</li>
            </ul>
          </div>

          <div className="bg-slate-900 p-8 rounded-xl">
            <h3 className="text-2xl font-bold mb-4">
              Business
            </h3>

            <p className="text-4xl font-bold mb-6">
              $49/month
            </p>

            <ul className="space-y-3">
              <li>✓ Everything in Pro</li>
              <li>✓ Team Accounts</li>
              <li>✓ Priority Support</li>
            </ul>
          </div>

        </div>

      </div>
    </section>
  );
}
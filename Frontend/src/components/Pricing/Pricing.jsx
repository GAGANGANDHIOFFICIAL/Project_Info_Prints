import BulkPricingCard from "./Bulk";
import UploadSection from "./UploadSection";
import PriceEstimate from "./PriceEstimate";
import PrintConfiguration from "./PrintConfiguration";


export default function Pricing() {
    return (
    <>
    <div className="mx-auto max-w-7xl px-4 py-16">
    <div className="mb-8">
        <h2 className="mt-8 text-4xl font-bold text-gray-900">
        Instant Print Quote
        </h2>
        <p className="mt-2 text-gray-600">
        Configure your print job and see live pricing — no surprises at checkout.
        </p>
    </div>

    <div className="grid gap-8 lg:grid-cols-[2fr_1fr]">
    {/* Left Side */}
    <div className="space-y-6">
        <UploadSection />
        <PrintConfiguration />
    </div>

    {/* Right Side */}
    <div className="space-y-6">
        <PriceEstimate />
        <BulkPricingCard />
    </div>

    </div>
    </div>
    </>
    );
}

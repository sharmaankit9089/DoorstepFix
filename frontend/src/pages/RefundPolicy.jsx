import React from "react";
import { LegalPage } from "../components/LegalPage";

const RefundPolicy = () => {
  return (
    <LegalPage title="Refund & Cancellation Policy">

      <p>
        At <strong>DoorstepScreens</strong> (doorstepscreens.com), we value your time and ours. 
        This policy explains how cancellations and refunds are handled.
      </p>

      <h2 className="text-white font-bold text-2xl mt-8">1. Service Cancellation by Customer</h2>
      <ul className="list-disc pl-6 space-y-2">
        <li>Cancellations made at least 4 hours before the scheduled time incur no fee.</li>
        <li>If cancellation is made after the technician has been dispatched, a <strong>₹299</strong> compensation fee applies.</li>
        <li>If a customer refuses repair at the doorstep after prior confirmation, the <strong>₹299</strong> fee applies.</li>
      </ul>

      <h2 className="text-white font-bold text-2xl mt-8">2. Refund Policy</h2>
      <ul className="list-disc pl-6 space-y-2">
        <li><strong>Diagnostic Fees:</strong> Non-refundable.</li>
        <li><strong>Repair Charges:</strong> Once a repair is completed successfully, no refunds will be issued.</li>
        <li><strong>Advance Payments:</strong> If a part becomes unavailable, advance payments are refunded in full.</li>
        <li><strong>Warranty Repairs:</strong> Handled through repair/replacement, not refunds.</li>
      </ul>

      <h2 className="text-white font-bold text-2xl mt-8">3. Refund Processing</h2>
      <p>
        Eligible refunds will be processed within <strong>7–10 business days</strong> to the 
        original payment method.
      </p>

      <h2 className="text-white font-bold text-2xl mt-8">4. Contact Us</h2>
      <p>
        Phone: <strong>+91 83054 14198</strong><br />
        Email: <strong>info@doorstepscreens.com</strong>
      </p>
    </LegalPage>
  );
};

export default RefundPolicy;

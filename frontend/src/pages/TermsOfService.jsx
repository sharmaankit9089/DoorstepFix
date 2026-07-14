import React from "react";
import { LegalPage } from "../components/LegalPage";

const TermsOfService = () => {
  return (
    <LegalPage title="Terms of Service">
      <p>
        Welcome to <strong>DoorstepScreens</strong> (doorstepscreens.com). By using our services, 
        you agree to the following Terms of Service.
      </p>

      <h2 className="text-white font-bold text-2xl mt-8">1. Scope of Services</h2>
      <p>We provide professional doorstep repair services for:</p>
      <ul className="list-disc pl-6 space-y-2">
        <li>Smartphones (Android, iPhone)</li>
      </ul>

      <h2 className="text-white font-bold text-2xl mt-8">2. Free Home Visit Policy</h2>
      <ul className="list-disc pl-6 space-y-2">
        <li>Visits are free if you proceed with the repair service.</li>
        <li>If repair is denied after visit confirmation, a <strong>₹299</strong> compensation fee applies.</li>
      </ul>

      <h2 className="text-white font-bold text-2xl mt-8">3. Charges & Payment</h2>
      <p>Payment must be made immediately after service completion via UPI, Cash, Credit Card, or Debit Card.</p>

      <h2 className="text-white font-bold text-2xl mt-8">4. Warranty</h2>
      <p>
        Eligible repairs come with a <strong>365 Days Warranty</strong>. This covers the same part 
        and issue originally fixed. Warranty is void in case of physical damage, liquid damage, 
        or tampering by third parties.
      </p>

      <h2 className="text-white font-bold text-2xl mt-8">5. Liability Limitations</h2>
      <p>
        While we take every precaution, we are not responsible for data loss. Customers are 
        strongly advised to backup their data before repair. Our liability is limited to 
        refunding the repair charges paid in case of critical hardware failure during repair.
      </p>

      <h2 className="text-white font-bold text-2xl mt-8">6. Governing Law</h2>
      <p>These Terms are governed by the laws of India. Any disputes shall be subject to the jurisdiction of the courts in New Delhi, India.</p>

      <h2 className="text-white font-bold text-2xl mt-8">7. Contact Us</h2>
      <p>
        Phone: <strong>+91 83054 14198</strong><br />
        Email: <strong>info@doorstepscreens.com</strong>
      </p>
    </LegalPage>
  );
};

export default TermsOfService;

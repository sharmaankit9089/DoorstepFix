import React from "react";
import { LegalPage } from "../components/LegalPage";

const WarrantyPolicy = () => {
  return (
    <LegalPage title="Warranty Policy">

      <p>
        At <strong>DoorstepScreens</strong> (doorstepscreens.com), we stand behind the quality of our repairs. 
        To give you peace of mind, we provide a 365-day warranty on eligible repairs and replacement parts.
      </p>

      <h2 className="text-white font-bold text-2xl mt-8">1. Warranty Coverage</h2>
      <ul className="list-disc pl-6 space-y-2">
        <li>All eligible repairs (Screen, Battery, Charging Port, Speaker) come with a <strong>365 Days Warranty</strong>.</li>
        <li>Warranty applies only to the specific issue repaired and the specific part replaced during the original service.</li>
        <li>If the repaired part fails under normal usage conditions within 365 days, we will repair or replace it at no additional part or labor cost.</li>
      </ul>

      <h2 className="text-white font-bold text-2xl mt-8">2. Warranty Eligibility</h2>
      <p>To qualify for warranty coverage:</p>
      <ul className="list-disc pl-6 space-y-2">
        <li>The repair must have been performed by DoorstepScreens.</li>
        <li>The customer must present the original invoice/receipt.</li>
        <li>The warranty period begins from the date of original repair.</li>
      </ul>

      <h2 className="text-white font-bold text-2xl mt-8">3. Warranty Exclusions</h2>
      <p>The warranty does not cover:</p>
      <ul className="list-disc pl-6 space-y-2">
        <li>Physical damage after repair (Display Green Lines, cracks, dents, broken glass, accidental drops).</li>
        <li>Liquid damage (water, moisture, or other liquid exposure).</li>
        <li>Tampering or unauthorized repairs by another technician after our service.</li>
        <li>Software issues unless software repair was part of the original service.</li>
        <li>Data loss during or after repair.</li>
      </ul>

      <h2 className="text-white font-bold text-2xl mt-8">4. Contact for Warranty Support</h2>
      <p>
        Website: <strong>doorstepscreens.com</strong><br />
        Phone: <strong>+91 83054 14198</strong><br />
        Email: <strong>info@doorstepscreens.com</strong>
      </p>
    </LegalPage>
  );
};

export default WarrantyPolicy;

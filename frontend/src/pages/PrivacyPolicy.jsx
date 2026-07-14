import React from "react";
import { LegalPage } from "../components/LegalPage";

const PrivacyPolicy = () => {
  return (
    <LegalPage title="Privacy Policy">
      
      <p>
        This Privacy Policy describes how <strong>DoorstepScreens</strong> (the "Site", "we", "us", or "our") 
        collects, uses, and discloses your personal information when you visit, use our services, 
        or make a purchase from <strong>doorstepscreens.com</strong> (the "Site") or otherwise 
        communicate with us (collectively, the "Services").
      </p>

      <h2 className="text-white font-bold text-2xl mt-8">How We Collect and Use Your Personal Information</h2>
      <p>
        To provide the Services, we collect and have collected over the past 12 months personal 
        information about you from a variety of sources. The information that we collect and 
        use varies depending on how you interact with us.
      </p>

      <h3 className="text-white font-bold text-xl mt-6">What Personal Information We Collect</h3>
      <ul className="list-disc pl-6 space-y-2">
        <li><strong>Basic contact details:</strong> name, address, phone number, email.</li>
        <li><strong>Order information:</strong> billing address, shipping address, payment confirmation.</li>
        <li><strong>Account information:</strong> username, password, security questions.</li>
        <li><strong>Customer support information:</strong> information you choose to include in communications with us.</li>
      </ul>

      <h2 className="text-white font-bold text-2xl mt-8">How We Use Your Personal Information</h2>
      <ul className="list-disc pl-6 space-y-2">
        <li><strong>Providing Products and Services:</strong> To process payments, fulfill orders, and manage your account.</li>
        <li><strong>Marketing and Advertising:</strong> To send promotional communications and tailor advertising.</li>
        <li><strong>Security and Fraud Prevention:</strong> To detect and investigate fraudulent or illegal activity.</li>
        <li><strong>Communicating with you:</strong> To provide customer support and improve our Services.</li>
      </ul>

      <h2 className="text-white font-bold text-2xl mt-8">Cookies</h2>
      <p>
        Like many websites, we use Cookies on our Site. We use Cookies to power and improve 
        our Site and our Services, to run analytics and better understand user interaction.
      </p>

      <h2 className="text-white font-bold text-2xl mt-8">Your Rights and Choices</h2>
      <p>
        Depending on where you live, you may have rights in relation to your personal information, 
        including the right to access, delete, correct, or port your information.
      </p>

      <h2 className="text-white font-bold text-2xl mt-8">Contact</h2>
      <p>
        Should you have any questions about our privacy practices or this Privacy Policy, 
        please email us at <strong>info@doorstepscreens.com</strong> or contact us at:
      </p>
      <p className="mt-4">
        DoorstepScreens<br />
        New Delhi, India<br />
        Phone: +91 83054 14198
      </p>
    </LegalPage>
  );
};

export default PrivacyPolicy;

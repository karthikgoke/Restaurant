/**
 * Razorpay — browser (publishable key only)
 * -----------------------------------------
 * 1. Log in: https://dashboard.razorpay.com/
 * 2. Settings → API Keys → generate Test mode keys.
 * 3. Copy "Key Id" (looks like rzp_test_xxxxxxxxxxxx).
 * 4. Paste it inside the quotes below as razorpayKeyId.
 *
 * Server (secret — never paste here)
 * ----------------------------------
 * Put the same Key Id plus Key Secret in a file named .env in the project folder:
 *   RAZORPAY_KEY_ID=rzp_test_xxxxxxxxxxxx
 *   RAZORPAY_KEY_SECRET=your_secret_here
 * Copy from .env.example if needed. Then run: npm start
 * Open: http://localhost:3000 (not file://)
 */
window.HOTEL_PAY = {
    // IMPORTANT: This Key Id MUST match the Key Id in your .env (RAZORPAY_KEY_ID).
    // Example: "rzp_test_..."
    razorpayKeyId: "rzp_test_SaELqC2HE5MGBS",
    orderApi: "/api/create-order",
};
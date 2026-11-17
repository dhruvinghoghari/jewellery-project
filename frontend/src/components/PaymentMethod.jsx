import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faMoneyBillWave,
  faCreditCard,
  faCheck,
  faWallet,
  faLock,
  faCircleCheck,
} from "@fortawesome/free-solid-svg-icons";
import Swal from "sweetalert2";

// ===============================
// Reusable Payment Option
// ===============================
const PaymentOption = ({
  selected,
  onClick,
  icon,
  title,
  description,
  badge,
}) => {
  return (
    <button
      type="button"
      role="radio"
      aria-checked={selected}
      onClick={onClick}
      className={`group flex w-full items-center gap-3 rounded-xl border p-3.5 text-left transition-colors duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#A47743] focus-visible:ring-offset-2 sm:gap-4 sm:p-4 ${
        selected
          ? "border-[#A47743] bg-[#FCF6ED]"
          : "border-[#E9DDCE] bg-white hover:border-[#C5A47E] hover:bg-[#FFFCF7]"
      }`}
    >
      {/* Icon */}
      <div
        className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-lg transition-colors sm:h-12 sm:w-12 ${
          selected
            ? "bg-[#75452D] text-white"
            : "bg-[#F8F0E5] text-[#A47743] group-hover:bg-[#F3E6D3]"
        }`}
      >
        <FontAwesomeIcon icon={icon} className="text-base sm:text-lg" />
      </div>

      {/* Text */}
      <div className="min-w-0 flex-1">
        <div className="flex flex-wrap items-center gap-x-2 gap-y-1">
          <h3 className="text-sm font-semibold text-[#493527] sm:text-[15px]">
            {title}
          </h3>

          {badge && (
            <span className="rounded-full border border-emerald-200 bg-emerald-50 px-2 py-0.5 text-[10px] font-semibold text-emerald-700">
              {badge}
            </span>
          )}
        </div>

        <p className="mt-0.5 text-xs leading-5 text-[#8F7B67] sm:text-[13px]">
          {description}
        </p>
      </div>

      {/* Radio indicator */}
      <span
        aria-hidden="true"
        className={`flex h-5 w-5 shrink-0 items-center justify-center rounded-full border-2 transition-colors ${
          selected
            ? "border-[#A47743] bg-[#A47743] text-white"
            : "border-[#D6C6B3] bg-white text-transparent"
        }`}
      >
        <FontAwesomeIcon icon={faCheck} className="text-[9px]" />
      </span>
    </button>
  );
};

// ===============================
// Payment Method Component
// ===============================
const PaymentMethod = ({
  paymentMethod,
  setPaymentMethod,
  paymentDone,
  setPaymentDone,
  total,
  formatPrice,
}) => {
  // Change Payment Method
  const handlePaymentMethod = (method) => {
    setPaymentMethod(method);
    setPaymentDone(false);
  };

  // Demo Card Payment
  const handleCardPayment = async () => {
    const result = await Swal.fire({
      title: "Payment successful",
      html: `
        <p style="color:#927D69;font-size:14px;">Demo payment amount</p>

        <h2 style="color:#75452D;margin-top:8px;font-size:28px;font-weight:700;">
          ₹${formatPrice(total)}
        </h2>

        <p style="font-size:12px;color:#A99580;margin-top:12px;">
          This is a demo payment. No actual money has been charged.
        </p>
      `,
      icon: "success",
      confirmButtonText: "Continue",
      confirmButtonColor: "#75452D",
      allowOutsideClick: false,
      width: "min(92vw, 420px)",
    });

    if (result.isConfirmed) {
      setPaymentDone(true);
    }
  };

  return (
    <section className="w-full rounded-2xl border border-[#EDE1D2] bg-white p-4 shadow-[0_1px_3px_rgba(73,53,39,0.06)] sm:p-6 lg:p-8">
      {/* Section Header */}
      <header className="mb-5 flex items-center gap-3 border-b border-[#F0E7DC] pb-4 sm:mb-6 sm:gap-4 sm:pb-5">
        <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#F8F0E5] text-[#A47743] sm:h-12 sm:w-12">
          <FontAwesomeIcon icon={faWallet} className="text-base sm:text-lg" />
        </div>

        <div className="min-w-0">
          <h2 className="text-base font-bold text-[#493527] sm:text-xl">
            Payment method
          </h2>

          <p className="mt-0.5 text-xs text-[#9A8774] sm:text-sm">
            Choose how you would like to pay
          </p>
        </div>
      </header>

      {/* Payment Options */}
      <div role="radiogroup" aria-label="Payment method" className="space-y-3">
        <PaymentOption
          selected={paymentMethod === "cod"}
          onClick={() => handlePaymentMethod("cod")}
          icon={faMoneyBillWave}
          title="Cash on delivery"
          description="Pay in cash when your order arrives"
          badge="Available"
        />

        <PaymentOption
          selected={paymentMethod === "card"}
          onClick={() => handlePaymentMethod("card")}
          icon={faCreditCard}
          title="Credit / Debit card"
          description="Pay securely with your bank card"
        />
      </div>

      {/* COD Message */}
      {paymentMethod === "cod" && (
        <div
          role="status"
          className="mt-5 flex items-start gap-3 rounded-xl border border-emerald-100 bg-emerald-50/70 p-3.5 sm:p-4"
        >
          <FontAwesomeIcon
            icon={faCircleCheck}
            className="mt-0.5 shrink-0 text-emerald-600"
          />

          <p className="text-xs leading-5 text-emerald-800 sm:text-[13px]">
            Keep the exact amount ready. You can pay in cash when your
            jewellery order is delivered.
          </p>
        </div>
      )}

      {/* Card Message */}
      {paymentMethod === "card" && (
        <div className="mt-5 rounded-xl border border-[#EBDCC6] bg-[#FBF5EA] p-4 sm:p-5">
          <div className="flex items-center gap-2 text-[#75452D]">
            <FontAwesomeIcon icon={faLock} className="text-xs" />
            <p className="text-sm font-semibold">Secure card payment</p>
          </div>

          <p className="mt-1.5 text-xs leading-5 text-[#8F7B67] sm:text-[13px]">
            This is a demo checkout. Click the button below to test the
            payment flow.
          </p>

          {!paymentDone ? (
            <button
              type="button"
              onClick={handleCardPayment}
              className="mt-4 flex w-full items-center justify-center gap-2 rounded-xl bg-[#75452D] px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#5E3724] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#75452D] focus-visible:ring-offset-2 active:bg-[#4E2E1E]"
            >
              <FontAwesomeIcon icon={faCreditCard} />
              Pay ₹{formatPrice(total)}
            </button>
          ) : (
            <div
              role="status"
              className="mt-4 flex items-center gap-2 rounded-lg border border-emerald-200 bg-emerald-50 p-3 text-xs font-semibold text-emerald-800 sm:text-[13px]"
            >
              <FontAwesomeIcon icon={faCircleCheck} className="shrink-0" />
              Demo payment completed successfully.
            </div>
          )}
        </div>
      )}
    </section>
  );
};

export default PaymentMethod;
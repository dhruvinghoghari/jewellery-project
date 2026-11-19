
import Swal from "sweetalert2";

const OrderSuccessPopup = async ({
  total = 0,
  paymentMethod = "cod",
  onContinue,
}) => {
  const formatAmount = (amount) =>
    new Intl.NumberFormat("en-IN", {
      style: "currency",
      currency: "INR",
      maximumFractionDigits: 2,
    }).format(Number(amount) || 0);

  const result = await Swal.fire({
    icon: "success",
    title: "Order Placed Successfully!",
    html: `
      <p>Thank you for shopping with <b>Jewelora!</b></p>
      <h2 style="color:#75452D; margin:15px 0;">
        ${formatAmount(total)}
      </h2>
      <p>Payment Method: <b>${
        paymentMethod === "cod" ? "Cash on Delivery" : "Demo Payment"
      }</b></p>
      <p>We will prepare your jewellery order with care.</p>
    `,
    confirmButtonText: "Continue Shopping",
    confirmButtonColor: "#75452D",
    background: "#FFFCF7",
    color: "#3D2B1F",
    allowOutsideClick: false,
    allowEscapeKey: false,
  });

  if (result.isConfirmed && onContinue) {
    onContinue();
  }

  return result;
};

export default OrderSuccessPopup;

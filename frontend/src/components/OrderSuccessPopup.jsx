import Swal from "sweetalert2";

const OrderSuccessPopup = async ({
  orderId = "",
  total = 0,
  paymentMethod = "cod",
  onContinue,
  onMyOrders,
}) => {
  const formatAmount = (amount) =>
    new Intl.NumberFormat("en-IN", {
      style: "currency",
      currency: "INR",
      minimumFractionDigits: 2,
      maximumFractionDigits: 2,
    }).format(Number(amount) || 0);

  const result = await Swal.fire({
    icon: "success",
    iconColor: "#16A34A",

    title: '<span style="color:#15803D;">Order Placed Successfully!</span>',

    html: `
      <div style="
        margin-top: 0;
        text-align: center;
      ">

        <p style="
          font-size: 14px;
          color: #3D2B1F;
          margin: 8px 0 18px;
        ">
          Thank you for shopping with
          <b style="color:#75452D;">Jewelora!</b>
        </p>

        <div style="
          background: #F0FDF4;
          border: 1px solid #BBF7D0;
          border-radius: 14px;
          padding: 13px;
          margin-bottom: 16px;
        ">

          <p style="
            font-size: 11px;
            font-weight: 700;
            letter-spacing: 1.5px;
            color: #15803D;
            margin: 0 0 6px;
          ">
            TOTAL AMOUNT
          </p>

          <h2 style="
            font-size: 30px;
            font-weight: 700;
            color: #166534;
            margin: 0;
          ">
            ${formatAmount(total)}
          </h2>

        </div>

      <div style="
      background: #FCF6ED;
      border: 1px solid #E9D9C5;
      border-radius: 10px;
      padding: 12px 15px;
      margin-bottom: 16px;
      text-align: center;
      ">
      <span style="
      font-size: 13px;
      font-weight: 700;
      color: #75452D;
      letter-spacing: 0.3px;
      ">
      ORDER ID:
      </span>

      <b style="
       display: inline;
      font-size: 13px;
      font-weight: 700;
      color: #75452D;
      letter-spacing: 0.3px;
      margin-left: 4px;
      word-break: break-word;
      ">
      ${orderId || "N/A"}
      </b>
      </div>

        <p style="
          font-size: 13px;
          color: #3D2B1F;
          margin: 0 0 16px;
        ">
          Payment Method:
          <b style="
            color: #3D2B1F;
            margin-left: 5px;
          ">
            ${paymentMethod === "cod" ? "Cash on Delivery" : "Demo Payment"}
          </b>
        </p>

        <p style="
          font-size: 13px;
          color: #927D69;
          margin: 0;
        ">
          Your order is now confirmed. Thank you for choosing Jewelora.
        </p>

      </div>
    `,

    showConfirmButton: true,
    showDenyButton: true,

    confirmButtonText: "Continue Shopping",
    denyButtonText: "My Orders",

    confirmButtonColor: "#75452D",
    denyButtonColor: "#A47743",

    background: "#FFFCF7",
    color: "#3D2B1F",

    width: "560px",
    padding: "24px",

    allowOutsideClick: false,
    allowEscapeKey: false,

    reverseButtons: false,
    buttonsStyling: true,

    customClass: {
      popup: "jewelora-success-popup",
      title: "jewelora-success-title",
      confirmButton: "jewelora-continue-btn",
      denyButton: "jewelora-orders-btn",
    },
  });

  if (result.isConfirmed && onContinue) {
    onContinue();
  }

  if (result.isDenied && onMyOrders) {
    onMyOrders();
  }

  return result;
};

export default OrderSuccessPopup;

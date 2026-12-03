
import Swal from "sweetalert2";

const OrderSuccessPopup = async ({
  orderId = "",
  total = 0,
  paymentMethod = "cod",
  onContinue,
  onMyOrders,
}) => {
  const isMobile = window.innerWidth <= 576;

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

    title: "Order Placed Successfully!",

    html: `
      <div style="text-align:center;">

        <p style="
          font-size:13px;
          color:#3D2B1F;
          margin:0 0 14px;
        ">
          Thank you for shopping with
          <b style="color:#75452D;">Jewelora!</b>
        </p>

        <div style="
          background:#F0FDF4;
          border:1px solid #BBF7D0;
          border-radius:12px;
          padding:10px;
          margin-bottom:12px;
        ">
          <p style="
            font-size:10px;
            font-weight:700;
            letter-spacing:1.2px;
            color:#15803D;
            margin:0 0 5px;
          ">
            TOTAL AMOUNT
          </p>

          <h2 style="
            font-size:25px;
            font-weight:700;
            color:#166534;
            margin:0;
          ">
            ${formatAmount(total)}
          </h2>
        </div>

        <div style="
          background:#FCF6ED;
          border:1px solid #E9D9C5;
          border-radius:10px;
          padding:10px;
          margin-bottom:12px;
          overflow-wrap:anywhere;
        ">
          <span style="
            font-size:12px;
            font-weight:700;
            color:#75452D;
          ">
            ORDER ID:
          </span>

          <b style="
            font-size:12px;
            color:#75452D;
            margin-left:4px;
            overflow-wrap:anywhere;
          ">
            ${orderId || "N/A"}
          </b>
        </div>

        <p style="
          font-size:12px;
          color:#3D2B1F;
          margin:0 0 10px;
        ">
          Payment Method:
          <b style="margin-left:4px;">
            ${paymentMethod === "cod" ? "Cash on Delivery" : "Demo Payment"}
          </b>
        </p>

        <p style="
          font-size:11px;
          color:#927D69;
          margin:0;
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

    width: isMobile ? "360px" : "480px",
    padding: isMobile ? "16px" : "22px",

    heightAuto: false,
    scrollbarPadding: false,

    allowOutsideClick: false,
    allowEscapeKey: false,

    reverseButtons: false,
    buttonsStyling: true,

    didOpen: () => {
      const popup = Swal.getPopup();
      const container = Swal.getContainer();
      const icon = popup.querySelector(".swal2-icon");
      const title = popup.querySelector(".swal2-title");
      const actions = popup.querySelector(".swal2-actions");

      // Center popup
      container.style.display = "flex";
      container.style.alignItems = "center";
      container.style.justifyContent = "center";
      container.style.padding = "12px";
      container.style.boxSizing = "border-box";

      // Compact popup box
      popup.style.width = isMobile ? "360px" : "480px";
      popup.style.maxWidth = "calc(100vw - 30px)";
      popup.style.height = "auto";
      popup.style.minHeight = "0";
      popup.style.maxHeight = "calc(100dvh - 30px)";
      popup.style.margin = "auto";
      popup.style.padding = isMobile ? "16px" : "22px";
      popup.style.boxSizing = "border-box";
      popup.style.overflowY = "auto";
      popup.style.borderRadius = "12px";
      popup.style.background = "#FFFCF7";

      // Success icon - keep original checkmark
      if (icon) {
        icon.style.margin = "0 auto 10px";
      }

      // Title spacing
      if (title) {
        title.style.fontSize = isMobile ? "21px" : "26px";
        title.style.lineHeight = "1.2";
        title.style.margin = "0 0 12px";
        title.style.padding = "0";
        title.style.color = "#15803D";
      }

      // Buttons
      if (actions) {
        actions.style.display = "flex";
        actions.style.justifyContent = "center";
        actions.style.flexWrap = "nowrap";
        actions.style.width = "100%";
        actions.style.gap = "7px";
        actions.style.margin = "14px auto 0";
      }

      actions?.querySelectorAll("button").forEach((button) => {
        button.style.flex = "1";
        button.style.fontSize = isMobile ? "11px" : "13px";
        button.style.fontWeight = "600";
        button.style.padding = isMobile ? "10px 5px" : "11px 14px";
        button.style.margin = "0";
        button.style.borderRadius = "7px";
      });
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

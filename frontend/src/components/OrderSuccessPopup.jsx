
import Swal from "sweetalert2";

const OrderSuccessPopup = ({
  total = 0,
  paymentMethod = "cod",
  onContinue,
}) => {
  const isCOD = paymentMethod === "cod";

  const formatAmount = (amount) => {
    return new Intl.NumberFormat("en-IN", {
      style: "currency",
      currency: "INR",
      maximumFractionDigits: 2,
    }).format(Number(amount) || 0);
  };

  const showOrderSuccess = () => {
    Swal.fire({
      title: `
        <div style="color:#3D2B1F;font-size:25px;font-weight:700;">
          Order Placed Successfully!
        </div>
      `,

      html: `
        <div style="text-align:center;padding:5px 10px;">

          <div style="
            width:75px;
            height:75px;
            background:#F1E3CF;
            border-radius:50%;
            display:flex;
            align-items:center;
            justify-content:center;
            margin:0 auto 18px;
            color:#75452D;
            font-size:38px;
            font-weight:bold;
          ">
            ✓
          </div>

          <p style="
            color:#8B735D;
            font-size:14px;
            margin-bottom:5px;
          ">
            Thank you for choosing Jewelora!
          </p>

          <h2 style="
            color:#75452D;
            font-size:28px;
            font-weight:700;
            margin:15px 0;
          ">
            ${formatAmount(total)}
          </h2>

          <div style="
            background:#F8F0E5;
            border:1px solid #E8D9C5;
            border-radius:12px;
            padding:15px;
            text-align:left;
            margin-top:15px;
          ">

            <div style="
              display:flex;
              justify-content:space-between;
              gap:10px;
              margin-bottom:12px;
              font-size:13px;
            ">
              <span style="color:#795D45;">Payment Method</span>
              <strong style="color:#75452D;">
                ${isCOD ? "Cash on Delivery" : "Demo Card Payment"}
              </strong>
            </div>

            <div style="
              border-top:1px solid #E5D5C0;
              margin-bottom:12px;
            "></div>

            <div style="
              display:flex;
              justify-content:space-between;
              gap:10px;
              font-size:13px;
            ">
              <span style="color:#795D45;">Payment Status</span>
              <strong style="color:${isCOD ? "#B7791F" : "#15803D"};">
                ${isCOD ? "Pay on Delivery" : "Demo Payment Successful"}
              </strong>
            </div>

          </div>

          <p style="
            color:#8B735D;
            font-size:13px;
            line-height:1.6;
            margin-top:18px;
          ">
            Your jewellery order has been successfully placed.
            We will prepare your order with care.
          </p>

          <p style="
            color:#A18A72;
            font-size:12px;
            margin-top:12px;
          ">
            Thank you for shopping with Jewelora ❤️
          </p>

        </div>
      `,

      confirmButtonText: "Continue Shopping",

      confirmButtonColor: "#75452D",

      background: "#FFFCF7",

      width: "430px",

      padding: "25px",

      allowOutsideClick: false,

      allowEscapeKey: false,

      showCloseButton: false,

      customClass: {
        popup: "jewelora-success-popup",
        confirmButton: "jewelora-success-button",
      },
    }).then((result) => {
      if (result.isConfirmed && onContinue) {
        onContinue();
      }
    });
  };

  return showOrderSuccess();
};

export default OrderSuccessPopup;

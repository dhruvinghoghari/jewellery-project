
import jsPDF from "jspdf";

const generateInvoice = (order) => {
  const doc = new jsPDF("p", "mm", "a4");

  const W = 210;
  const H = 297;

  const M = 12;
  const R = W - M;
  const CONTENT = R - M;

  // Jewelora colors
  const C = {
    brown: [61, 43, 31],
    gold: [181, 138, 80],
    muted: [135, 124, 112],
    border: [228, 220, 211],
    cream: [249, 245, 238],
    white: [255, 255, 255],
  };

  // --------------------------------
  // HELPER FUNCTIONS
  // --------------------------------
  const safe = (value, fallback = "N/A") => {
    if (value === undefined || value === null || value === "") {
      return fallback;
    }
    return String(value);
  };

  const money = (value) => {
    return `Rs. ${Number(value || 0).toLocaleString("en-IN", {
      minimumFractionDigits: 2,
      maximumFractionDigits: 2,
    })}`;
  };

  const formatDate = (value) => {
    const date = value ? new Date(value) : new Date();

    if (Number.isNaN(date.getTime())) return "N/A";

    return date.toLocaleDateString("en-IN", {
      day: "2-digit",
      month: "long",
      year: "numeric",
    });
  };

  const setColor = (color) => {
    doc.setTextColor(...color);
  };

  const drawLine = (y, color = C.border, width = 0.25) => {
    doc.setDrawColor(...color);
    doc.setLineWidth(width);
    doc.line(M, y, R, y);
  };

  const heading = (text, x, y) => {
    doc.setFont("helvetica", "bold");
    doc.setFontSize(7.5);
    setColor(C.gold);
    doc.text(text.toUpperCase(), x, y);
  };

  const label = (text, x, y) => {
    doc.setFont("helvetica", "normal");
    doc.setFontSize(6.2);
    setColor(C.muted);
    doc.text(text.toUpperCase(), x, y);
  };

  const text = (value, x, y, size = 7.5, options = {}) => {
    doc.setFont("helvetica", "normal");
    doc.setFontSize(size);
    setColor(C.brown);
    doc.text(String(value), x, y, options);
  };

  const bold = (value, x, y, size = 8, options = {}) => {
    doc.setFont("helvetica", "bold");
    doc.setFontSize(size);
    setColor(C.brown);
    doc.text(String(value), x, y, options);
  };

  const creamBox = (x, y, width, height) => {
    doc.setFillColor(...C.cream);
    doc.roundedRect(x, y, width, height, 1.5, 1.5, "F");
  };

  // --------------------------------
  // ORDER INFORMATION
  // --------------------------------
  const orderId = safe(order.orderId);

  const customerName = safe(
    order.fullname || order.name
  );

  const customerEmail = safe(order.email);
  const customerPhone = safe(order.phone);

  const orderDate = formatDate(
    order.createdAt || order.orderDate
  );

  const orderStatus = safe(order.status, "Pending");

  const paymentMethod = safe(
    order.paymentMethod,
    "COD"
  );

  const paymentStatus = safe(
    order.paymentStatus,
    "Pending"
  );

  const items = Array.isArray(order.items)
    ? order.items
    : [];

  // --------------------------------
  // PRODUCT DATA HELPERS
  // --------------------------------
  const getProductName = (item) =>
    item.productname ||
    item.productName ||
    item.name ||
    item.product?.productname ||
    item.product?.productName ||
    item.product?.name ||
    "Jewellery Product";

  const getQty = (item) =>
    Number(item.quantity || item.qty || 1);

  const getPrice = (item) =>
    Number(
      item.price ||
      item.product?.price ||
      item.unitPrice ||
      0
    );

  const getAmount = (item) =>
    Number(
      item.subtotal ??
      item.itemTotal ??
      item.total ??
      getPrice(item) * getQty(item)
    );

  const getGst = (item) =>
    Number(
      item.gstRate ??
      item.gst ??
      item.gstPercentage ??
      0
    );

  // --------------------------------
  // PAGE BACKGROUND
  // --------------------------------
  // Pure white A4 page. No card, no outer border.
  doc.setFillColor(...C.white);
  doc.rect(0, 0, W, H, "F");

  // --------------------------------
  // HEADER
  // --------------------------------
  bold("JEWELORA", M, 13, 20);

  text(
    "Timeless Jewellery, Beautifully Yours.",
    M,
    18,
    7
  );

  bold("INVOICE", R, 13, 14, {
    align: "right",
  });

  doc.setFont("helvetica", "normal");
  doc.setFontSize(6.8);
  setColor(C.muted);

  doc.text("ORDER RECEIPT", R, 18, {
    align: "right",
  });

  drawLine(23, C.gold, 0.45);

  // --------------------------------
  // INVOICE INFORMATION
  // --------------------------------
  heading("Invoice Information", M, 31);

  const infoCols = [M, 74, 136];

  label("Order ID", infoCols[0], 39);
  bold(orderId, infoCols[0], 44, 7.2);

  label("Order Date", infoCols[1], 39);
  bold(orderDate, infoCols[1], 44, 7.2);

  label("Order Status", infoCols[2], 39);
  bold(orderStatus, infoCols[2], 44, 7.2);

  drawLine(53);

  // --------------------------------
  // CUSTOMER INFORMATION
  // --------------------------------
  heading("Customer Information", M, 61);

  // Customer name - left
  label("Customer Name", M, 68);
  bold(customerName, M, 73, 7.8);

  // Email - right
  label("Email Address", 105, 68);
  bold(customerEmail, 105, 73, 7.8);

  // Phone - below customer name
  label("Phone Number", M, 82);
  bold(customerPhone, M, 87, 7.8);

  drawLine(94);

  // --------------------------------
  // SHIPPING ADDRESS
  // --------------------------------
  heading("Shipping Address", M, 101);

  const addressParts = [
    order.address,
    order.city,
    order.state,
    order.country,
    order.pincode,
  ].filter(Boolean);

  const shippingAddress = addressParts.length
    ? addressParts.join(", ")
    : "N/A";

  doc.setFont("helvetica", "normal");
  doc.setFontSize(7.2);
  setColor(C.brown);

  const addressLines = doc.splitTextToSize(
    shippingAddress,
    CONTENT
  );

  doc.text(addressLines.slice(0, 2), M, 108);

  drawLine(119);

  // --------------------------------
  // ORDERED PRODUCTS
  // --------------------------------
  heading("Ordered Products", M, 127);

  const tableY = 135;

  const col = {
    product: M + 3,
    qty: 121,
    price: 153,
    amount: R - 3,
  };

  // Cream table heading
  creamBox(M, tableY - 5, CONTENT, 8);

  doc.setFont("helvetica", "bold");
  doc.setFontSize(6.3);
  setColor(C.brown);

  doc.text("PRODUCT", col.product, tableY);

  doc.text("QTY", col.qty, tableY, {
    align: "center",
  });

  doc.text("UNIT PRICE", col.price, tableY, {
    align: "center",
  });

  doc.text("SUBTOTAL", col.amount, tableY, {
    align: "right",
  });

  // --------------------------------
  // PRODUCT ROWS
  // --------------------------------
  const rowStart = 146;

  // Keep product rows within one-page layout
  const availableTableHeight = 38;

  const rowHeight = items.length
    ? Math.max(
        5,
        Math.min(9, availableTableHeight / items.length)
      )
    : 8;

  let currentY = rowStart;

  items.forEach((item) => {
    const name = getProductName(item);
    const qty = getQty(item);
    const price = getPrice(item);
    const amount = getAmount(item);
    const gst = getGst(item);

    const compact = rowHeight < 6;

    doc.setFont("helvetica", "bold");
    doc.setFontSize(compact ? 6 : 7.2);
    setColor(C.brown);

    const nameLines = doc.splitTextToSize(
      String(name),
      76
    );

    doc.text(
      nameLines.slice(0, compact ? 1 : 2),
      col.product,
      currentY
    );

    doc.setFont("helvetica", "normal");
    doc.setFontSize(7);

    doc.text(String(qty), col.qty, currentY, {
      align: "center",
    });

    doc.text(money(price), col.price, currentY, {
      align: "center",
    });

    doc.setFont("helvetica", "bold");

    doc.text(money(amount), col.amount, currentY, {
      align: "right",
    });

    // GST below product name
    if (gst && !compact) {
      doc.setFont("helvetica", "normal");
      doc.setFontSize(5.8);
      setColor(C.muted);

      doc.text(
        `GST: ${gst}%`,
        col.product,
        currentY + 3.5
      );
    }

    currentY += rowHeight;

    drawLine(currentY - 2, C.border, 0.2);
  });

  if (!items.length) {
    text("No products found.", M + 3, currentY);
    currentY += 8;
  }

  // --------------------------------
  // PRICE SUMMARY
  // --------------------------------
  const subtotal = Number(
    order.subtotal ??
    order.subTotal ??
    items.reduce((sum, item) => sum + getAmount(item), 0)
  );

  const gstAmount = Number(
    order.gstAmount ??
    order.totalGst ??
    0
  );

  const shipping = Number(
    order.shippingCharges ??
    order.shipping ??
    0
  );

  const discount = Number(order.discount || 0);

  const grandTotal = Number(
    order.total ??
    order.totalAmount ??
    order.grandTotal ??
    subtotal + gstAmount + shipping - discount
  );

  // For one product this starts at the same position as reference
  const summaryY = Math.max(161, currentY + 6);

  heading("Price Summary", M, summaryY);

  drawLine(summaryY + 5, C.gold, 0.35);

  const summaryRows = [
    ["Product Subtotal", money(subtotal)],
    ["GST Amount", money(gstAmount)],
    [
      "Shipping Charges",
      shipping === 0 ? "FREE" : money(shipping),
    ],
  ];

  if (discount > 0) {
    summaryRows.push([
      "Discount",
      `- ${money(discount)}`,
    ]);
  }

  let priceY = summaryY + 12;

  summaryRows.forEach(([name, amount]) => {
    text(name, M, priceY, 7.2);

    text(amount, R, priceY, 7.2, {
      align: "right",
    });

    priceY += 6;
  });

  // Grand Total
  creamBox(M, priceY - 5, CONTENT, 11);

  bold("GRAND TOTAL", M + 4, priceY + 2, 8.8);

  doc.setFont("helvetica", "bold");
  doc.setFontSize(9.5);
  setColor(C.brown);

  doc.text(
    money(grandTotal),
    R - 4,
    priceY + 2,
    { align: "right" }
  );

  // --------------------------------
  // PAYMENT DETAILS
  // --------------------------------
  const paymentY = priceY + 23;

  heading("Payment Details", M, paymentY);

  label("Payment Method", M, paymentY + 8);
  bold(paymentMethod.toUpperCase(), M, paymentY + 14, 7.8);

  label("Payment Status", 105, paymentY + 8);
  bold(
    paymentStatus.toUpperCase(),
    105,
    paymentY + 14,
    7.8
  );

  // --------------------------------
  // FOOTER
  // --------------------------------
  // Footer remains on white background.
  // Fixed position at bottom of A4 page.

  drawLine(283, C.gold, 0.35);

  bold(
    "Thank you for shopping with Jewelora!",
    W / 2,
    289,
    7.5,
    { align: "center" }
  );

  doc.setFont("helvetica", "normal");
  doc.setFontSize(6.2);
  setColor(C.muted);

  doc.text(
    "Elegance in Every Detail.",
    W / 2,
    294,
    { align: "center" }
  );

  // --------------------------------
  // DOWNLOAD PDF
  // -------------------------------

 doc.save("jewellery.pdf");
};

export default generateInvoice;

/**
 * Opens a print window with a shipping label for `selectedOrder`. The label is
 * plain black and white on purpose: it is printed, not shown in the admin theme.
 * Markup and behaviour are unchanged from the original orders page.
 */
export default function printShippingLabel(selectedOrder) {
  if (!selectedOrder) return;
  const printWindow = window.open("", "_blank");
  const labelContent = `
<html>
  <head>
    <title>Shipping Label - Order #${selectedOrder._id.slice(-6)}</title>
    <script src="https://cdnjs.cloudflare.com/ajax/libs/qrcodejs/1.0.0/qrcode.min.js"></script>
    <style>
      body { font-family: Arial, sans-serif; margin: 20px; color: #000; background: #fff; }
      .label { border: 2px solid #000; padding: 15px; max-width: 600px; margin: 0 auto; }
      .header { display: flex; justify-content: space-between; align-items: center; margin-bottom: 15px; border-bottom: 2px solid #000; padding-bottom: 10px; }
      .logo { font-size: 24px; font-weight: bold; }
      .order-id { font-size: 16px; font-weight: bold; }
      .barcode { display: inline-block; height: 40px; width: 200px; background: repeating-linear-gradient(90deg, #000 0px, #000 2px, #fff 2px, #fff 4px); margin-top: 5px; }
      .sections { display: table; width: 100%; margin-bottom: 15px; }
      .section { display: table-cell; width: 50%; padding: 10px; border: 1px solid #ccc; vertical-align: top; }
      .section h3 { font-size: 14px; margin-bottom: 5px; text-transform: uppercase; font-weight: bold; }
      .products { list-style: none; padding: 0; margin: 0; }
      .products li { margin-bottom: 10px; display: flex; align-items: center; justify-content: space-between; padding: 5px; border-bottom: 1px dashed #ccc; }
      .qr { width: 50px; height: 50px; margin-left: 10px; }
      .footer { text-align: center; font-size: 12px; margin-top: 15px; border-top: 1px solid #000; padding-top: 10px; }
      .total { font-weight: bold; font-size: 14px; }
      @media print { body { margin: 0; } .label { border: none; } }
    </style>
  </head>
  <body>
    <div class="label">
      <div class="header">
        <div class="logo">Kristi</div>
        <div>
          <div class="order-id">Order #${selectedOrder._id.slice(-6)}</div>
          <div class="barcode"></div>
        </div>
      </div>
      <div class="sections">
        <div class="section">
          <h3>From</h3>
          <p>Kristi<br>Malikpur Aiwan E Khas, Sheikhupura Road, Faisalabad<br>+92 315 7378892<br>kristi@gmail.com</p>
        </div>
        <div class="section">
          <h3>To</h3>
          <p><strong>${selectedOrder.buyerName || "N/A"}</strong><br>${selectedOrder.buyerPhone || "N/A"}<br>${selectedOrder.shippingAddress?.street || "N/A"}, ${selectedOrder.shippingAddress?.city || "N/A"}, ${selectedOrder.shippingAddress?.state || "N/A"} ${selectedOrder.shippingAddress?.zipCode || "N/A"}, ${selectedOrder.shippingAddress?.country || "N/A"}</p>
        </div>
      </div>
      <div class="section" style="width:100%;display:block;">
        <h3>Products</h3>
        <ul class="products">
          ${selectedOrder.products?.map((p, i) => `
            <li id="product-${i}">
              <div>
                <strong>${p.productId?.title || (typeof p.productId === "string" ? p.productId : "N/A")}</strong><br>
                Qty: ${p.quantity} - Rs. ${p.price}
              </div>
              <div class="qr" id="qr-${i}"></div>
            </li>
          `).join("") || "<li>No products</li>"}
        </ul>
      </div>
      <div class="footer">
        <p class="total">Total: Rs. ${selectedOrder.totalAmount} | Status: ${selectedOrder.status} | Payment: ${selectedOrder.paymentMethod}</p>
        <p>Printed on: ${new Date().toLocaleString()}</p>
      </div>
    </div>
    <script>
      ${selectedOrder.products?.map((p, i) => {
        const qrData = p.productId?.title || (typeof p.productId === "string" ? p.productId : "N/A");
        return `try { new QRCode(document.getElementById('qr-${i}'), { text: '${qrData}', width: 50, height: 50 }); } catch(e) { document.getElementById('qr-${i}').innerHTML = '<span>QR N/A</span>'; }`;
      }).join("")}
    </script>
  </body>
</html>`;
  printWindow.document.write(labelContent);
  printWindow.document.close();
  printWindow.onload = () => setTimeout(() => { printWindow.print(); printWindow.close(); }, 500);
}

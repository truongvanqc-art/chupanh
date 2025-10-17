const video = document.getElementById("camera");
const canvas = document.getElementById("canvas");
const captureBtn = document.getElementById("capture");
const result = document.getElementById("result");
const dateInput = document.getElementById("date");

// 🗓️ Tự động điền ngày hiện tại
const today = new Date();
const day = String(today.getDate()).padStart(2, "0");
const month = String(today.getMonth() + 1).padStart(2, "0");
const year = today.getFullYear();
dateInput.value = `${day}/${month}/${year}`;

// 🎥 Bật camera
navigator.mediaDevices.getUserMedia({ video: true })
  .then(stream => (video.srcObject = stream))
  .catch(err => alert("Không thể mở camera: " + err));

// 📸 Khi nhấn chụp ảnh
captureBtn.onclick = () => {
  const ctx = canvas.getContext("2d");
  canvas.width = video.videoWidth;
  canvas.height = video.videoHeight;
  ctx.drawImage(video, 0, 0);

  // Lấy dữ liệu từ input
  const date = document.getElementById("date").value;
  const buy = document.getElementById("buy").value || "--";
  const sell = document.getElementById("sell").value || "--";

  // Vẽ khung nền mờ để hiển thị text
  ctx.fillStyle = "rgba(0, 0, 0, 0.5)";
  ctx.fillRect(0, canvas.height - 100, canvas.width, 100);

  // Chèn nội dung chữ
  ctx.fillStyle = "yellow";
  ctx.font = "22px Arial";
  ctx.fillText(`Giá vàng ngày ${date}`, 20, canvas.height - 60);

  ctx.fillStyle = "white";
  ctx.font = "20px Arial";
  ctx.fillText(`Mua vào: ${buy} VND`, 20, canvas.height - 35);
  ctx.fillText(`Bán ra: ${sell} VND`, 20, canvas.height - 15);

  // Xuất ảnh
  const imgURL = canvas.toDataURL("image/png");
  result.innerHTML = `
    <p>📷 Ảnh sau khi chèn nội dung:</p>
    <img src="${imgURL}" width="300">
    <br>
    <a href="${imgURL}" download="giavang.png">
      <button>Tải ảnh xuống</button>
    </a>
  `;
};

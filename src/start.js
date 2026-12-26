import "./styles.css";

import("./main.js").catch(error => {
  console.error("Could not start interview practice",error);
  const screen = document.querySelector("#screen");
  screen.innerHTML = '<h1>暫時未能載入練習</h1><p role="alert">請檢查連線。若你使用下載版，請從本機預覽網址開啟。</p><button class="cta">重新載入</button>';
  screen.querySelector("button").onclick = () => location.reload();
});

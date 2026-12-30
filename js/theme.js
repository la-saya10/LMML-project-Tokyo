// 前回選んだテーマを使う（なければ classic）
document.documentElement.dataset.theme = localStorage.getItem("theme") || "classic";

// nav bar のボタンを押したときの処理
function setTheme(name) {
  document.documentElement.dataset.theme = name;
  localStorage.setItem("theme", name);
}

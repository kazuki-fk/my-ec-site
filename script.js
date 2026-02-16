window.addEventListener('DOMContentLoaded', () => {

// --- 1. データの初期化（保存データがなければ初期値をセット） ---
const defaultProducts = [
    { name: "スニーカー", price: 12800, stock: 10 },
    { name: "Tシャツ", price: 5000, stock: 20 },
    { name: "MA-1", price: 58500, stock: 5 }
];

// ブラウザの保存場所（LocalStorage）からデータを読み込む
let products = JSON.parse(localStorage.getItem('ec_stock')) || defaultProducts;

// データを保存する関数
function saveToStorage() {
    localStorage.setItem('ec_stock', JSON.stringify(products));
}

// --- 2. 客側（index.html）の処理 ---
if (document.querySelector('.buy-button')) {
    const buttons = document.querySelectorAll('.buy-button');
    const inputs = document.querySelectorAll('input[type="number"]');
    const stockTexts = document.querySelectorAll('.product-card p:nth-of-type(2)');

    // 画面を開いた時に最新の在庫を表示
    products.forEach((p, i) => {
        stockTexts[i].innerText = `在庫: ${p.stock}`;
        if(p.stock <= 5) stockTexts[i].classList.add('low-stock');
    });

    buttons.forEach((button, i) => {
        button.addEventListener('click', () => {
            const quantity = parseInt(inputs[i].value);
            if (quantity > 0 && products[i].stock >= quantity) {
                products[i].stock -= quantity;
                saveToStorage(); // ✅ 購入したら保存！
                location.reload(); // 画面を更新して店側にも反映させる準備
                alert("購入完了！");
            } else {
                alert("在庫不足です");
            }
        });
    });
}

// --- 3. 店側（admin.html）の処理 ---
if (document.getElementById('admin-stock-0')) {
    products.forEach((p, i) => {
        const display = document.getElementById(`admin-stock-${i}`);
        if (display) display.innerText = p.stock;
    });

    window.restock = function(i) {
        const addAmount = parseInt(document.getElementById(`restock-${i}`).value);
        products[i].stock += addAmount;
        saveToStorage(); // ✅ 入荷したら保存！
        location.reload();
        alert("入荷しました！");
    };
}

});
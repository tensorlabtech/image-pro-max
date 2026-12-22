// Căn chữ vừa khung: mỗi .vua > .dong được phóng cỡ chữ để chiều rộng dòng bằng chiều rộng khối .vua.
// Khối có max-height (CSS) thì sau khi căn rộng, cả khối thu nhỏ đều lại cho vừa chiều cao đó.
// Dùng cho chữ lớn kiểu poster. Chạy sau khi font đã tải; dung.py chờ trang xong mới chụp.
document.fonts.ready.then(() => {
  for (const khoi of document.querySelectorAll('.vua')) {
    const rong = khoi.clientWidth;
    const dong = [...khoi.querySelectorAll('.dong')];
    for (const d of dong) {
      d.style.display = 'block'; d.style.whiteSpace = 'nowrap';
      const r = document.createRange(); r.selectNodeContents(d);
      let fs = parseFloat(getComputedStyle(d).fontSize);
      for (let i = 0; i < 4; i++) {
        const w = r.getBoundingClientRect().width;
        if (!w) break;
        fs = fs * rong / w; d.style.fontSize = fs + 'px';
      }
    }
    const cao = parseFloat(getComputedStyle(khoi).maxHeight);
    if (cao && khoi.scrollHeight > cao) {
      const k = cao / khoi.scrollHeight;
      for (const d of dong) d.style.fontSize = parseFloat(d.style.fontSize) * k + 'px';
    }
  }
  document.documentElement.dataset.vua = '1';
});

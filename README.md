# SteelStorm Tank Blitz

Game đấu tăng 3D **SteelStorm Tank Blitz** — chạy thẳng trên trình duyệt, tối ưu điện thoại.

## Tính năng

- **90 xe** thuộc 13 quốc gia: tăng nhẹ/trung/nặng, TD, SPG, MLRS, ICBM, xe 2 nòng, băng nạp.
- **TRẬN CHIẾN LỚN 12v12 HIỆN ĐẠI**: T-14 Armata, T-90M, Leopard 2A8, Abrams, Merkava Mk.4, K2, Challenger 3, HIMARS, TOS-1A, Smerch, Iskander-M, Katyusha, RS-28 Sarmat…
- **RS-28 Sarmat (Satan II)**: phóng thẳng lên ngoài khí quyển, camera tự bám theo quỹ đạo, tự động khóa mục tiêu, người chơi lái điểm rơi đầu đạn bằng joystick/WASD, tách 6 đầu đạn MIRV lao xuống.
- **Việt Nam**: T-54B Việt Nam, T-90S Việt Nam + giọng kíp lái tiếng Việt.
- **Đức**: Leopard 2A7/2A8, Maus, E 100, Jagdpanzer E 100.
- Chỉ báo xuyên giáp khi ngắm: xanh = xuyên tốt, vàng = hên xui, đỏ = không xuyên/nảy giáp.
- Chế độ thường 7v7 + chế độ thực tế tái hiện 6 trận thật (Kursk, Stalingrad, Berlin, Ardennes, El Alamein, Normandy), lính bộ binh, kính ngắm mil-dot.
- Địa hình đồi núi, mây 3D, nhà/cây/đá, ẩn giấu trong bụi, trang bị + 3 loại đạn.

## Chạy game

Mở `index.html` qua một static server bất kỳ (GitHub Pages / Vercel / `python3 -m http.server`).

> Repo gồm đầy đủ mã nguồn, model GLB Blender (`assets/*.glb`) và gói giọng kíp lái MP3 (`assets/crew/`).

> Âm thanh pháo/động cơ/nổ là bản ghi thật CC0 từ Freesound (`assets/sfx/`), pháo theo cỡ nòng, mỗi xe một giọng riêng.


## Chơi bản mới nhất

https://nhut0902.github.io/steelstorm-tank-blitz/

Lần đầu mở game: chọn **SERVER EU**, **SERVER CHÂU Á** hoặc **SERVER SPEEDTEST** (mã mở: `STEELSTORM`), xem hiệu ứng Morph rồi nhập tên chỉ huy một lần. Server/tên được lưu trên máy và đổi lại trong **CÀI ĐẶT → SERVER**. Các server là mô phỏng offline trên thiết bị, không phải máy chủ online nhiều người chơi.

Trong **TẠO TANK → TRANG BỊ ĐẠN**, chọn 1–5 loại đạn và số viên từng loại trong giới hạn khoang đạn; số đạn này áp dụng thật trong trận.

- v57: tank tự chế có công tắc VÔ HẠN ĐẠN trong TẠO TANK và tab Đạn ở gara; bật là bỏ giới hạn khoang đạn, bắn không trừ viên, HUD hiện ∞.

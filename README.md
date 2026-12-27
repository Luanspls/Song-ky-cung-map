# Sông Kỳ Cùng 3D, bản cài lên điện thoại

GPS chỉ chạy khi trang được mở bằng **https**. Mở thẳng tệp `index.html` trong điện thoại sẽ không định vị được.

## Cách 1: máy chủ đang chạy Gunicorn

1. Chép cả thư mục này lên máy chủ, ví dụ `/opt/song-ky-cung`.
2. Cài và chạy:

       python3 -m venv .venv && .venv/bin/pip install -r requirements.txt
       .venv/bin/gunicorn wsgi:application --bind 127.0.0.1:8010

3. Trỏ một tên miền phụ có chứng chỉ https về cổng 8010. Ví dụ với Nginx:

       server {
         listen 443 ssl;
         server_name kycung.tenmien.vn;
         ssl_certificate     /duong/dan/fullchain.pem;
         ssl_certificate_key /duong/dan/privkey.pem;
         location / { proxy_pass http://127.0.0.1:8010; }
       }

Nếu đã có Nginx, có thể bỏ Gunicorn và trỏ `root` thẳng vào thư mục `www`, vì đây là trang tĩnh.

## Cách 2: không có máy chủ

Đưa thư mục `www` lên một dịch vụ lưu trang tĩnh có https, như GitHub Pages, Netlify hoặc Cloudflare Pages.

## Cài lên điện thoại

- Android, Chrome: mở địa chỉ, chọn menu, "Thêm vào màn hình chính" hoặc "Cài đặt ứng dụng".
- iPhone, Safari: mở địa chỉ, nút Chia sẻ, "Thêm vào MH chính".
- Mở ứng dụng một lần khi còn mạng. Từ lần sau chạy được khi mất sóng.
- Bấm nút định vị và chọn cho phép dùng Vị trí, loại chính xác.

## Thử trước khi đi

1. Trên bờ, bật GPS, so tọa độ trong mục Dẫn đường với ứng dụng bản đồ khác.
2. Bấm "Chạy thử không cần GPS" để nghe còi và giọng đọc.
3. Tắt mạng rồi mở lại ứng dụng để chắc là đã lưu đủ.

## Giới hạn

- Trình duyệt ngừng định vị khi khóa màn hình hoặc chuyển sang ứng dụng khác. Ứng dụng giữ màn hình sáng, nên cần pin dự phòng.
- iPhone không rung từ trang web, chỉ có còi, giọng đọc và chữ lớn. Gạt nút im lặng về chế độ có chuông.
- Độ sâu, tốc độ nước là ước tính. Vị trí đập Khánh Khê, Bản Nhùng, Tràng Định 2 có thể lệch vài km. Hãy ghim lại vị trí thật khi đi thực địa.
- Vị trí và hành trình chỉ lưu trong điện thoại, không gửi đi đâu.

## Giấy phép dữ liệu

Đường sông: OpenStreetMap contributors, ODbL. Địa hình SRTM15+: chỉ dùng cho mục đích giáo dục, nghiên cứu, phi lợi nhuận, xem ghi chú đầu tệp `www/data.js`. Phông Be Vietnam Pro: OFL. Three.js: MIT.

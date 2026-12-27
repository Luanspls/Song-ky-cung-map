"""Chạy ứng dụng Sông Kỳ Cùng 3D bằng Gunicorn: gunicorn wsgi:application --bind 127.0.0.1:8010"""
from pathlib import Path
from whitenoise import WhiteNoise


def not_found(environ, start_response):
    start_response("404 Not Found", [("Content-Type", "text/plain; charset=utf-8")])
    return ["Không tìm thấy trang".encode()]


def headers(headers, path, url):
    # Trình duyệt phải luôn hỏi lại các tệp này để nhận bản mới
    headers["Cache-Control"] = "no-cache"
    headers["Permissions-Policy"] = "geolocation=(self), screen-wake-lock=(self)"


application = WhiteNoise(
    not_found,
    root=str(Path(__file__).parent / "www"),
    index_file=True,
    add_headers_function=headers,
)

import { Link } from "react-router-dom";

function NotFoundPage() {
  return (
    <section className="page-card">
      <h1>404 - Không tìm thấy trang</h1>

      <p>Đường dẫn bạn truy cập không tồn tại.</p>

      <Link to="/" className="button">
        Về trang chủ
      </Link>
    </section>
  );
}

export default NotFoundPage;
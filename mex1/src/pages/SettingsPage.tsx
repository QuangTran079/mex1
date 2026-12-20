import useAuth from "../hooks/useAuth";

function SettingsPage() {
  const { user } = useAuth();

  return (
    <section className="page-card">
      <h1>Account Information</h1>

      <p>
        <strong>Name:</strong> {user?.name}
      </p>

      <p>
        <strong>Email:</strong> {user?.email}
      </p>

      <p>
        Đây là tài khoản demo. Thông tin được tạo từ email đăng nhập.
      </p>
    </section>
  );
}

export default SettingsPage;
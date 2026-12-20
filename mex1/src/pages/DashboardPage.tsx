import useAuth from "../hooks/useAuth";

function DashboardPage() {
  const { user } = useAuth();

  return (
    <section className="page-card">
      <h1>Welcome back, {user?.name}!</h1>

      <p>Đây là trang tổng quan học tập của bạn.</p>
    </section>
  );
}

export default DashboardPage;
import { useSelector } from "react-redux";
import type { RootState } from "../redux/store";
import {
  Chart as ChartJS,
  ArcElement,
  Tooltip,
  Legend,
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
} from "chart.js";
import { Doughnut, Bar } from "react-chartjs-2";

// ChartJS bileşenlerini kaydet
ChartJS.register(
  ArcElement,
  Tooltip,
  Legend,
  CategoryScale,
  LinearScale,
  BarElement,
  Title
);

function Home() {
  const notes = useSelector((state: RootState) => state.note.notes);
  const tasks = useSelector((state: RootState) => state.task.tasks);
  const tags = useSelector((state: RootState) => state.tag.tags);

  const completedTasks = tasks.filter((t) => t.status === "completed").length;
  const pendingTasks = tasks.filter((t) => t.status === "active").length;

  const activeNotes = notes.filter((n) => n.status === "active").length;
  const archivedNotes = notes.filter((n) => n.status === "completed").length;

  const taskData = {
    labels: ["Tamamlanan", "Bekleyen"],
    datasets: [
      {
        data: [completedTasks, pendingTasks],
        backgroundColor: ["#104bb9ff", "#24d0fbff"],
        borderColor: ["#ffffff", "#ffffff"],
        borderWidth: 4,
        hoverOffset: 4,
      },
    ],
  };

  const statsData = {
    labels: ["Notlar", "Görevler", "Etiketler"],
    datasets: [
      {
        label: "Toplam Sayı",
        data: [notes.length, tasks.length, tags.length],
        backgroundColor: ["#001e57ff", "#1d599cff", "#2875b4ff"],
        borderRadius: 8,
      },
    ],
  };

  const barOptions = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: {
        display: false,
      },
    },
    scales: {
      y: {
        beginAtZero: true,
        grid: {
          display: false,
        },
      },
      x: {
        grid: {
          display: false,
        },
      },
    },
  };

  return (
    <>
      <div className="page-header">
        <h1>Genel Durum</h1>
        <p className="page-description" style={{ marginBottom: "1.5rem" }}>
          İşlerin nasıl gidiyor? İşte bugün için genel özetin.
        </p>
      </div>

      <div className="stats-grid">
        <div className="stat-card">
          <div
            className="stat-icon-wrapper"
            style={{ background: "#eef2ff", color: "#001e57ff" }}
          >
            <svg
              width="24"
              height="24"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" />
            </svg>
          </div>
          <div className="stat-content">
            <h3>Toplam Not</h3>
            <div className="stat-value">{notes.length}</div>
          </div>
        </div>

        <div className="stat-card">
          <div
            className="stat-icon-wrapper"
            style={{ background: "#eef2ff", color: "#1d599cff" }}
          >
            <svg
              width="24"
              height="24"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <polyline points="9 11 12 14 22 4" />
              <path d="M21 12v7a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11" />
            </svg>
          </div>
          <div className="stat-content">
            <h3>Toplam Görev</h3>
            <div className="stat-value">{tasks.length}</div>
          </div>
        </div>

        <div className="stat-card">
          <div
            className="stat-icon-wrapper"
            style={{ background: "#eef2ff", color: "#2875b4ff" }}
          >
            <svg
              width="24"
              height="24"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="M12 2H2v10l9.29 9.29c.94.94 2.48.94 3.42 0l6.58-6.58c.94-.94.94-2.48 0-3.42L12 2Z" />
              <path d="M7 7h.01" />
            </svg>
          </div>
          <div className="stat-content">
            <h3>Etiket Sayısı</h3>
            <div className="stat-value">{tags.length}</div>
          </div>
        </div>
      </div>

      <div className="charts-grid">
        <div className="chart-card">
          <h3>Görev Dağılımı</h3>
          <div className="chart-wrapper">
            <Doughnut
              data={taskData}
              options={{
                maintainAspectRatio: false,
                plugins: { legend: { position: "bottom" } },
              }}
            />
          </div>
        </div>

        <div className="chart-card">
          <h3>Genel Aktivite</h3>
          <div className="chart-wrapper">
            <Bar data={statsData} options={barOptions} />
          </div>
        </div>
      </div>

      <div className="chart-card" style={{ marginTop: "2rem" }}>
        <h3>Hızlı Özet</h3>
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "1fr 1fr",
            gap: "1rem",
            marginTop: "1rem",
          }}
        >
          <div
            style={{
              padding: "1rem",
              background: "#f8fafc",
              borderRadius: "12px",
            }}
          >
            <div
              style={{
                color: "#64748b",
                fontSize: "0.9rem",
                marginBottom: "0.5rem",
              }}
            >
              Arşivlenmiş Notlar
            </div>
            <div style={{ fontSize: "1.25rem", fontWeight: "700" }}>
              {archivedNotes}
            </div>
          </div>
          <div
            style={{
              padding: "1rem",
              background: "#f8fafc",
              borderRadius: "12px",
            }}
          >
            <div
              style={{
                color: "#64748b",
                fontSize: "0.9rem",
                marginBottom: "0.5rem",
              }}
            >
              Aktif Notlar
            </div>
            <div style={{ fontSize: "1.25rem", fontWeight: "700" }}>
              {activeNotes}
            </div>
          </div>
        </div>
      </div>
    </>
  );
}

export default Home;

import { FC } from "react";
import { useNavigate } from "react-router-dom";
import { JSX } from "react";

const ActionCard: FC<{
  title: string;
  icon: JSX.Element;
  onClick?: () => void;
}> = ({ title, icon, onClick }) => (
  <button
    onClick={onClick}
    className="bg-white w-full sm:w-auto shadow-sm rounded-xl p-5 border border-transparent hover:border-gray-200 hover:shadow-md transition flex items-center gap-3 text-left"
  >
    <span className="inline-flex items-center justify-center w-9 h-9 rounded-lg bg-gray-100">
      {icon}
    </span>
    <span className="text-sm font-medium text-gray-700">{title}</span>
  </button>
);

const TopQuickActions: FC = () => {
  const navigate = useNavigate();

  return (
    <div className="flex flex-col sm:flex-row gap-3">
      <ActionCard
        title="Notification"
        icon={
          <svg viewBox="0 0 24 24" className="w-5 h-5">
            <path d="M12 22a2 2 0 0 0 2-2H10a2 2 0 0 0 2 2Zm6-6V11a6 6 0 1 0-12 0v5L4 18v1h16v-1l-2-2Z" />
          </svg>
        }
      />
      <ActionCard
        title="Create Project"
        onClick={() => navigate("/projects/create")} // sesuaikan rute jika berbeda
        icon={
          <svg viewBox="0 0 24 24" className="w-5 h-5">
            <path d="M12 5v14M5 12h14" stroke="currentColor" strokeWidth="2" fill="none" />
          </svg>
        }
      />
    </div>
  );
};

export default TopQuickActions;

import { useState, useEffect } from "react";
import CreateTask from "../components/CreateTask";
import FilterBar from "../components/FilterBar";
import TaskList from "../components/TaskList";
import Pagination from "../components/Pagination";
import LinkingModal from "../components/LinkingModal";
import { useSelector } from "react-redux";
import type { RootState } from "../redux/store";
import { useTasks } from "../hooks/useTasks";
import { usePagination } from "../hooks/usePagination";
import { useFilters } from "../hooks/useFilters";

function Tasks() {
  const [isLoading, setIsLoading] = useState(true);
  const { tasks } = useTasks();
  const { currentPage, setCurrentPage } = useFilters();
  const isOpen = useSelector(
    (state: RootState) => state.linkModal.modal.isOpen
  );
  const itemsPerPage = 8;

  const { totalPages, paginatedItems: paginatedTasks } = usePagination({
    items: tasks,
    itemsPerPage,
    currentPage,
  });

  useEffect(() => {
    const timer = setTimeout(() => setIsLoading(false), 800);
    return () => clearTimeout(timer);
  }, []);

  return (
    <>
      <div className="page-header-actions">
        <h1>Görev Listesi</h1>
        <CreateTask />
      </div>

      <div className="app-main-frame">
        <FilterBar />
        <section className="note-list-section">
          <TaskList tasks={paginatedTasks} isLoading={isLoading} />
        </section>
        <Pagination
          currentPage={currentPage}
          totalPages={totalPages}
          onPageChange={setCurrentPage}
        />
      </div>

      {isOpen && <LinkingModal />}
    </>
  );
}

export default Tasks;

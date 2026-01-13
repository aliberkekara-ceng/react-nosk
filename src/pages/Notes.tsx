import { useState, useEffect } from "react";
import CreateNote from "../components/CreateNote";
import FilterBar from "../components/FilterBar";
import NoteList from "../components/NoteList";
import Pagination from "../components/Pagination";
import LinkingModal from "../components/LinkingModal";
import { useSelector } from "react-redux";
import type { RootState } from "../redux/store";
import { useNotes } from "../hooks/useNotes";
import { usePagination } from "../hooks/usePagination";
import { useFilters } from "../hooks/useFilters";

function Notes() {
  const [isLoading, setIsLoading] = useState(true);
  const { notes } = useNotes();
  const { currentPage, setCurrentPage } = useFilters();
  const linkModal = useSelector((state: RootState) => state.linkModal.modal);
  const itemsPerPage = 8;

  const { totalPages, paginatedItems: paginatedNotes } = usePagination({
    items: notes,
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
        <h1>Tüm Notlarım</h1>
        <CreateNote />
      </div>

      <div className="app-main-frame">
        <FilterBar />
        <section className="note-list-section">
          <NoteList notes={paginatedNotes} isLoading={isLoading} />
        </section>
        <Pagination
          currentPage={currentPage}
          totalPages={totalPages}
          onPageChange={setCurrentPage}
        />
      </div>

      {linkModal.isOpen && <LinkingModal />}
    </>
  );
}

export default Notes;

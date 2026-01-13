import CreateTags from "../components/CreateTags";
import TagList from "../components/TagList";
import FilterBar from "../components/FilterBar";
import Pagination from "../components/Pagination";
import LinkingModal from "../components/LinkingModal";
import { useSelector } from "react-redux";
import { selectFilteredTags } from "../redux/selectors";
import type { RootState } from "../redux/store";

function Tags() {
  const isOpen = useSelector(
    (state: RootState) => state.linkModal.modal.isOpen
  );
  const filteredTags = useSelector(selectFilteredTags);
  const itemsPerPage = 8;

  return (
    <>
      <div className="page-header-actions">
        <h1>Etiket Yönetimi</h1>
        <CreateTags />
      </div>

      <div className="app-main-frame">
        <FilterBar />
        <section className="note-list-section">
          <TagList />
        </section>
        <Pagination
          totalItems={filteredTags.length}
          itemsPerPage={itemsPerPage}
        />
      </div>

      {isOpen && <LinkingModal />}
    </>
  );
}

export default Tags;

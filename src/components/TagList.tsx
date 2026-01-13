import { useSelector } from "react-redux";
import TagItem from "./TagItem";
import { selectFilteredTags } from "../redux/selectors";
import EmptyState from "./EmptyState";
import type { RootState } from "../redux/store";

function TagList() {
  const filteredTags = useSelector(selectFilteredTags);
  const { currentPage } = useSelector((state: RootState) => state.filter);
  const itemsPerPage = 8;

  const startIndex = (currentPage - 1) * itemsPerPage;
  const paginatedTags = filteredTags.slice(
    startIndex,
    startIndex + itemsPerPage
  );

  return (
    <div className="notes-grid">
      {paginatedTags.length > 0 ? (
        paginatedTags.map((tag) => <TagItem key={tag.id} tag={tag} />)
      ) : (
        <EmptyState
          title="Etiket bulunamadı"
          description="Kategorizasyon için henüz bir etiket oluşturulmamış."
          icon={
            <svg
              width="48"
              height="48"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="M12 2H2v10l9.29 9.29c.94.94 2.48.94 3.42 0l6.58-6.58c.94-.94.94-2.48 0-3.42L12 2Z" />
              <path d="M7 7h.01" />
            </svg>
          }
        />
      )}
    </div>
  );
}

export default TagList;

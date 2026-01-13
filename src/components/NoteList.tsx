import type { Note } from "../redux/noteSlice";
import NoteItem from "./NoteItem";
import EmptyState from "./EmptyState";
import Skeleton from "./ui/Skeleton";

interface NoteListProps {
  notes: Note[];
  isLoading?: boolean;
}

function NoteList({ notes, isLoading }: NoteListProps) {
  return (
    <div className="notes-grid">
      {isLoading ? (
        <Skeleton className="skeleton-card" count={4} />
      ) : notes.length > 0 ? (
        notes.map((note) => <NoteItem key={note.id} note={note} />)
      ) : (
        <EmptyState
          title="Not bulunamadı"
          description="Henüz bir not oluşturmadınız veya arama kriterlerinize uygun not bulunamadı."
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
              <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" />
            </svg>
          }
        />
      )}
    </div>
  );
}

export default NoteList;

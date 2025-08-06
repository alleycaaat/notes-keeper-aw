import AddNote from './AddNote';
import Note from './Note';

const NotesList = ({ notes, addNote,deleteNote, editNote, setLoading }) => {

    return (
        <div className='wrapper'>
            <div className='notes-list'>
                {notes.map((note, i) => (
                    <div className='note' key={i}>
                        <Note
                            id={note.$id}
                            notetext={note.note}
                            date={note.createdAt.slice(0, 10)}
                            deleteNote={deleteNote}
                            editNote={editNote}
                        />
                    </div>
                ))}
            </div>
            <AddNote addNote={addNote} setLoading={setLoading} />
        </div>
    );
};

export default NotesList;

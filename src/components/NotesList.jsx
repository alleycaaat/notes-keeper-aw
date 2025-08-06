import AddNote from './AddNote';
import Note from './Note';

const NotesList = ({ notes, addNote }) => {

    return (
        <div className='wrapper'>
            <div className='notes-list'>
                {notes.map((note, i) => (
                    <div className='note' key={i}>
                        <Note
                            id={note.$id}
                            notetext={note.note}
                            date={note.createdAt.slice(0,10)}
                        />
                    </div>
                ))}
            </div>
            <AddNote addNote={addNote} />
        </div>
    );
};

export default NotesList;

/* eslint-disable no-unused-vars */
import { useEffect,useState } from 'react';
import { databases, DATABASE_ID, COLLECTION_ID } from './config/appwrite';
import { ID } from 'appwrite';

import NotesList from './components/NotesList';
import Loading from './components/loading';

import './styles.scss';

const App = () => {
    const [notes, setNotes] = useState([]);
    const [loading, setLoading] = useState(true);


    useEffect(() => {
        getNotes();
    }, [notes]);

    const getNotes = async () => {
        try {
            let res = await databases.listDocuments(
                DATABASE_ID,
                COLLECTION_ID
            );
            setNotes(res.documents);
            return setLoading(false);
        } catch (e) {
            console.log('get notes error:', e);
        }
    };

    const addNote = async (newNote) => {
        //create copy of original
        const original = [notes];

        try {
            databases.createDocument(
                DATABASE_ID,
                COLLECTION_ID,
                ID.unique(),
                newNote,
            );
            return getNotes();
        } catch (e) {
            console.log('API error ', e.message);
            //if error, revert back to original
            setNotes(original);
        }
    };

    const editNote = async (id, edits) => {
        try {
            return databases.updateDocument(
                DATABASE_ID,
                COLLECTION_ID,
                id,
                edits,
            );
        } catch (e) {
            console.error(e.message);
        }
    };

    const deleteNote = async (id) => {
        const original = [...notes];
        setLoading(true);
        try {
            databases.deleteDocument(
                DATABASE_ID,
                COLLECTION_ID,
                id);
            return getNotes();
        }
        catch (e) {
            console.log('delete  error:', e.message);
            setNotes(original);
        }
    };

    return (
        <div id='container'>
            {loading && <Loading />}
            <NotesList
                notes={notes}
                addNote={addNote}
                editNote={editNote}
                deleteNote={deleteNote}
                setLoading={setLoading}
            />
        </div>
    );
};

export default App;
/* eslint-disable no-unused-vars */
import { useEffect, useState } from 'react';
import { databases } from './config/appwrite';

import NotesList from './components/NotesList';
import './styles.scss';
import { ID } from 'appwrite';

const App = () => {
    const [notes, setNotes] = useState([]);

    const DATABASE_ID = '689259080018977bb7bc';
    const COLLECTION_ID = '6892591300058bb83ab1';

    useEffect(() => {
        getNotes();
    }, []);

    const getNotes = async () => {
        let res = await databases.listDocuments(
            DATABASE_ID,
            COLLECTION_ID);
        setNotes(res.documents);
    };

    const addNote =  async (newNote) => {
        //create copy of original
        const original = [notes];

        try {
            databases.createDocument(
                DATABASE_ID,
                COLLECTION_ID,
                ID.unique(),
                newNote,
            );
            return getNotes()
        } catch (e) {
            console.log('API error ', e.message);
            //if error, revert back to original
            setNotes(original);
        }
    }

    return (
        <div id='container'>
            <NotesList
                notes={notes}
                addNote={addNote}
            />
        </div>
    );
};

export default App;
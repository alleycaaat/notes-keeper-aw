/* eslint-disable no-unused-vars */
import React, { useEffect, useState } from 'react';
import { databases } from './config/appwrite';

import NotesList from './components/NotesList';
import './styles.scss'

const App = () => {
    const [notes, setNotes] = useState([]);

    const DATABASE_ID = '689259080018977bb7bc';
    const COLLECTION_ID = '6892591300058bb83ab1';

    useEffect(() => {
        getNotes();
    }, []);

    const getNotes = async () => {
        let res = await databases.listDocuments(DATABASE_ID, COLLECTION_ID);
        setNotes(res.documents);
    };

    return (
        <div id='container'>
            <NotesList
                notes={notes}
            />
        </div>
    );
};

export default App;
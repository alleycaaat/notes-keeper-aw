import React, { useEffect, useState } from 'react'
import { databases } from '../config/appwrite';

const App = () => {
const [notes, setNotes] = useState()

    const DATABASE_ID = '689259080018977bb7bc'
    const COLLECTION_ID = '6892591300058bb83ab1'

    useEffect(() => {
        getNotes();
    }, [])

    const getNotes = async () => {
        const res = await databases.listDocuments('DATABASE_ID', 'COLLECTION_ID');
        setNotes(res.documents)
    };

  return (
    <div>

    </div>
  )
}

export default App
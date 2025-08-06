import { useState } from 'react'

const AddNote = () => {
    const [noteText, setNoteText] = useState('');
    const count = 200;

    const handleChange = (e) => {
        const value = e.target.value;
        //prevent count from going negative
        if (count - value.length >= 0) {
            setNoteText(value);
        }
    };

  return (
      <div className='note new'>
          <textarea
              rows='8'
              columns='10'
              placeholder='Type to add note...'
              value={noteText}
              onChange={handleChange}
          ></textarea>

    </div>
  )
}

export default AddNote

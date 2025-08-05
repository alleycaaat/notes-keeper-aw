const Note = ({ noteText, date }) => {
    return (
        <div className='inner'>
            <span>{noteText}</span>
            <div className='note-footer'>
                <small>{date}</small>
            </div>

        </div>
    );
};

export default Note;

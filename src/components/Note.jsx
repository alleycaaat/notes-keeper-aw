const Note = ({ notetext, date }) => {

    return (
        <div className='inner'>
            <span>{notetext}</span>
            <div className='note-footer'>
                <small>{date}</small>
            </div>
        </div>
    );
};

export default Note;

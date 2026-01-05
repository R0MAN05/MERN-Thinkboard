import {Link} from 'react-router'

import {PenSquareIcon, Trash2Icon} from "lucide-react"
import { formatTime } from '../utils/formatTime'
import toast from "react-hot-toast"
import api from "../utils/axios"

const NoteCard = ({note, setNotes}) => {
    const handleDelete = async (e, id) => {
        e.preventDefault(); // used this cuz the problem was when we click in delete icon or in any part of NoteCard it directs us to the NoteDetailPage. but if we just click in delete icon we dont want to be redirected, we want to delete it in the homepage.
    
        if(!window.confirm("Are you sure you want to delete this note?")) return;
    
        try {
            await api.delete(`/notes/${id}`)
            setNotes( (prev) => prev.filter(note => note._id !== id)) // get rid of the deleted note and call the updater function to immediately update the page.
            // (prev) passes all the previous notes in the db and prev.filter helps to filter out the one we have deleted.
            toast.success("Note deleted successfully!");
        } catch (error) {
            console.log("Error in handleDelete", error)
            toast.error("Failed to delete note");
        }
    };



  return (
    <Link to={`/note/${note._id}`}
        className="card bg-base-100 hover:shadow-lg transition-all duration-200
        border-t-4 border-solid border-[#ff9300]"
    >
        <div className="card-body">
            <h3 className="card-title text-base-content">{note.title}</h3>

            <p className="text-base-content/70 line-clamp-3">{note.content}</p> 
        
            <div className="card-actions justify-between items-center mt-4">
                <span className="text-sm text-base-content/60">
                    {formatTime(new Date (note.createdAt))}
                </span>

                <div className="flex items-center gap-1">
                    <PenSquareIcon className="size-4" />

                    <button className="btn btn-ghost btn-xs text-error"  onClick={ (e) => handleDelete(e,note._id)}>
                        <Trash2Icon className="size-4" />
                    </button>
                </div>
            </div>

        </div>

    </Link>
  )
}

export default NoteCard
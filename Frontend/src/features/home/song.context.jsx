
import {createContext, useState} from "react";

export const SongContext = createContext();

export const SongContextProvider = ({children}) => {
    const [song, setSong] = useState({
    
        "url": "https://ik.imagekit.io/wst3b8afu/moodify/songs/Ishq_Hai_tItq6rewr.mp3",
        "posterUrl": "https://ik.imagekit.io/wst3b8afu/moodify/posters/Ishq_Hai_eSpV3EHbO.jpeg",
        "title": "Ishq Hai",
        "mood": "happy"
    });

    const [loading, setLoading] = useState(false);

    return (
        <SongContext.Provider
         
            value={{song, setSong, loading, setLoading}}>
            {children}  

        </SongContext.Provider>
    )
}
import { getSongByMood } from "../service/song.api";
import { useContext } from "react";
import { SongContext } from "../song.context";

export const useSong = () => {
    const context = useContext(SongContext);
    const { song, setSong, loading, setLoading } = context;

    async function handleGetSong({ mood }) {
        setLoading(true);

        const data = await getSongByMood({ mood });

        console.log("API Response:", data);

        const randomSong =
            data.song[Math.floor(Math.random() * data.song.length)];

        setSong(randomSong);

        setLoading(false);
    }

    return { song, loading, handleGetSong };
};
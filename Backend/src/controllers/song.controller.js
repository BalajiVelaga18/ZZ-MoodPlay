
const songModel = require("../models/song.model");
const storageService = require("../services/storage.service");
const id3 = require("node-id3")

async function uploadSong(req, res) {
    
    const songBuffer = req.file.buffer
    const {mood} = req.body
    const tags = await id3.read(songBuffer)

    // const songFile = await storageService.uploadFile({
    //     buffer: songBuffer,
    //     fileName: tags.title + ".mp3",
    //     folder: "moodify/songs"
    // })

    // const posterFile = await storageService.uploadFile({
    //     buffer: tags.image.imageBuffer,
    //     fileName: tags.title + ".jpeg",
    //     folder: "moodify/posters"
    // })

        const [songFile, posterFile] = await Promise.all([
            storageService.uploadFile({
                buffer: songBuffer,
                fileName: tags.title + ".mp3",
                folder: "moodify/songs"
            }),

            storageService.uploadFile({
                buffer: tags.image.imageBuffer,
                fileName: tags.title + ".jpeg",
                folder: "moodify/posters"
            })
        ]);

    const song = await songModel.create({
        title: tags.title,
        url: songFile.url,
        posterUrl: posterFile.url,
        mood: mood
    }) 
    
    res.status(201).json({
        message: "Song uploaded successfully",
        song
    })

}

async function getSong(req, res) {
    const { mood } = req.query;

    const song = await songModel.find({
        mood
    })


    res.status(200).json({
        message: "Songs retrieved successfully",
        song
    });
}    
module.exports = {
    uploadSong,
    getSong
}

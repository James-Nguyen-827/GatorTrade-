const mediaService = require("../services/mediaService");

const MediaController = {
    async getAllMedia(req, res) {
        const mediaList = await mediaService.getAllMedia();
        res.json(mediaList);
    },
};

module.exports = MediaController;

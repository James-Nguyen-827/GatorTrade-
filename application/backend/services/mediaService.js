const { Media } = require("../models"); // Import models

const MediaService = {
    async getAllMedia() {
        try {
            console.log("Fetching media..."); // Debug log
            const mediaList = await Media.findAll();
            console.log("Media List fetched:", mediaList); // Log fetched data
            return mediaList;
        } catch (error) {
            console.error("Error fetching all Media List:", error);
            throw error; // Rethrow error to be handled by the controller
        }
    },
};

module.exports = MediaService;

const { Media } = require("../models"); // Import models
const logger = require("../config/logger");

/**
 * Retrieves all media entries from the database
 * @async
 * @function getAllMedia
 * @returns {Promise<Array<Media>>} Array of media objects
 * @throws {DatabaseError} If the database query fails
 */

const MediaService = {
    async getAllMedia() {
        try {
            logger.info("Fetching media..."); // Debug log
            const mediaList = await Media.findAll();
            logger.info("Media List fetched:", mediaList); // Log fetched data
            return mediaList;
        } catch (error) {
            logger.error("Error fetching all Media List:", error);
            throw error; // Rethrow error to be handled by the controller
        }
    },
};

module.exports = MediaService;

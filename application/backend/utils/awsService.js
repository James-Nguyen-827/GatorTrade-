const AwsService = require("aws-sdk");
const logger = require("../config/logger"); // Import logger
const { awsConfig } = require("../config/awsConfig");

// AwsService S3 Configuration
const s3 = new AwsService.S3({
    accessKeyId: awsConfig.accessKeyId,
    secretAccessKey: awsConfig.secretAccessKey,
    region: awsConfig.region,
    // bucketName: awsConfig.bucketName,
});

/**
 * Upload a file to S3.
 *
 * @param {Buffer} fileBuffer - The file data (buffer).
 * @param {string} fileName - The name of the file.
 * @param {string} fileType - The MIME type of the file.
 * @param {string} folderPath - The folder path in the S3 bucket where the file should be stored.
 * @returns {Promise<string>} - The URL of the uploaded file.
 */
async function uploadFileToS3({ file, key, contentType }) {
    try {
        logger.info(`📤 Uploading file ${key} to S3...`);

        const params = {
            Bucket: awsConfig.bucketName,
            Key: key, // Directly using the 'key' from the input, which includes the folder path
            Body: file, // The file buffer
            ContentType: contentType, // MIME type (e.g., 'image/png')
            ACL: "public-read", // Make the file publicly accessible
        };

        const uploadResult = await s3.upload(params).promise();
        logger.info(
            `✅ File uploaded successfully to S3: ${uploadResult.Location}`
        );
        return uploadResult.Location; // Return the file URL
    } catch (error) {
        logger.error(`❌ Error uploading file to S3: ${error.message}`);
        throw new Error(`Failed to upload file to S3: ${error.message}`);
    }
}

/**
 * Upload multiple files to S3.
 *
 * @param {Array} files - An array of files to be uploaded.
 * @param {string} folderPath - The folder path in the S3 bucket where files should be stored.
 * @returns {Promise<Array>} - An array of file URLs.
 */
async function uploadMultipleFilesToS3(files, folderPath) {
    try {
        const uploadedFiles = [];

        for (let i = 0; i < files.length; i++) {
            const file = files[i];
            const fileURL = await uploadFileToS3(
                file.buffer,
                file.originalname,
                file.mimetype,
                folderPath
            );
            uploadedFiles.push({
                title: file.originalname,
                resolution: file.size,
                url: fileURL,
                type: file.mimetype.includes("image") ? "Photo" : "Video", // If image or video
            });
        }

        logger.info(`✅ Successfully uploaded ${files.length} files to S3.`);
        return uploadedFiles;
    } catch (error) {
        logger.error(
            `❌ Error uploading multiple files to S3: ${error.message}`
        );
        throw new Error(`Failed to upload files to S3: ${error.message}`);
    }
}

/**
 * Delete a file from S3.
 * @param {string} key - The S3 key (path inside the bucket).
 */
async function deleteFileFromS3(key) {
    try {
        logger.info(`🗑️ Deleting file ${key} from S3...`);

        const params = {
            Bucket: awsConfig.bucketName,
            Key: key,
        };
        await s3.deleteObject(params).promise();

        logger.info(`✅ File deleted from S3: ${key}`);
    } catch (error) {
        logger.error(`❌ Error deleting file from S3: ${error.message}`);
        throw new Error(`Failed to delete file from S3: ${error.message}`);
    }
}

module.exports = {
    uploadFileToS3,
    uploadMultipleFilesToS3,
    deleteFileFromS3,
};

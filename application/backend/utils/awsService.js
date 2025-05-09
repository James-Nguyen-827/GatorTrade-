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
async function uploadFileToS3(fileBuffer, fileName, fileType, folderPath) {
    try {
        logger.info(`📤 Uploading file ${fileName} to S3...`);

        const params = {
            Bucket: awsConfig.bucketName,
            Key: `${folderPath}/${fileName}`, // e.g., 'product-media/filename.jpg'
            Body: fileBuffer,
            ContentType: fileType,
            ACL: "public-read", // Allow public access to the file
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

module.exports = {
    uploadFileToS3,
    uploadMultipleFilesToS3,
};

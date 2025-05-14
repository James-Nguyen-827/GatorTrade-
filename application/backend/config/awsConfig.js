require("dotenv").config(); // Load environment variables from .env file
const logger = require("./logger");

const AWS = require("aws-sdk"); // Import AWS SDK

// Configuration for AWS S3
const awsConfig = {
    bucketName: process.env.AWS_BUCKET_NAME,
    region: process.env.AWS_REGION,
    accessKeyId: process.env.AWS_ACCESS_KEY_ID,
    secretAccessKey: process.env.AWS_SECRET_ACCESS_KEY,
};

// Configure AWS SDK
AWS.config.update({
    accessKeyId: awsConfig.accessKeyId,
    secretAccessKey: awsConfig.secretAccessKey,
    region: awsConfig.region,
});

// Initialize the S3 service object
const s3 = new AWS.S3();

/**
 * Function to test if the connection to S3 is working by listing objects in the bucket.
 * @returns {Promise<string>} Success message or error message.
 */
async function testS3Connection() {
    const params = {
        Bucket: awsConfig.bucketName,
    };

    try {
        // Attempt to list objects in the S3 bucket
        const data = await s3.listObjectsV2(params).promise();
        return `✅ Successfully connected to S3. Found ${data.Contents.length} objects in the bucket.`;
    } catch (err) {
        logger.error("❌ Error connecting to S3:", err);
        throw new Error("❌ Error connecting to S3: " + err.message);
    }
}

// Export the configuration and the test function
module.exports = {
    awsConfig,
    testS3Connection,
};

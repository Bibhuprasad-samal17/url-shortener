const mongoose = require('mongoose');

async function connectTOMongoDB(connectionString) {
    if (!connectionString) {
        throw new Error('MongoDB connection string is required');
    }
    return mongoose.connect(connectionString);
}
module.exports = {
    connectTOMongoDB,
}
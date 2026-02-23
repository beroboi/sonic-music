const mongoose = require('mongoose');

const UserSchema = new mongoose.Schema({
    username: { 
        type: String, 
        required: true, 
        unique: true 
    },
    email: { 
        type: String, 
        required: true, 
        unique: true 
    },
    password: { 
        type: String, 
        required: true 
    },
    plan: { 
        type: String, 
        enum: ['basic', 'premium'], 
        default: 'basic' 
    },
    likedSongs: [{
        videoId: String,
        title: String,
        artist: String,
        cover: String,
        duration: String
    }],
    playlists: [{
        name: String,
        songs: []
    }],
    createdAt: { 
        type: Date, 
        default: Date.now 
    }
});

module.exports = mongoose.model('User', UserSchema);
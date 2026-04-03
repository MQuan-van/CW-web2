const mongoose = require('mongoose');
const Schema = mongoose.Schema;
const VocabSchema = new Schema(
    {
        Id :{
            type: String,
            required: 'Id cannot be blank'
        },
        Description :{
            type: String,
            required: 'Description cannot be blank'
        },
        Solution :{
            type: String,
            required: 'Solution cannot be blank'
        },
        Status :{
            type: String,
            required: 'Status cannot be blank'
        },
        UserId :{
            type: String,
            required: 'UserId cannot be blank' 
        }

    },
        { collection:'vocab' }
);
module.exports = mongoose.model('Vocab', VocabSchema);

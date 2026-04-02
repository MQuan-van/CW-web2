const mongoose = require('mongoose');
const Vocab =  mongoose.model('Vocab');

exports.list_all_words  = (req,res) => {
    Vocab.find({},(err, words) => {
        if (err) return res.send(err);
        res.json(words);
    });
};

exports.create_a_word  = (req,res) => {
    const newWord = new Vocab (req.body);
    newWord.save((err, word)=> {
        if (err) return res.send(err);
        res.json(word);
    });
};

exports.read_a_word = (req, res) => {
    Vocab.findById(req.params.wordId, (err, word)=>{
        if (err) return res.send(err);
        res.json(word);
    });
};

exports.update_a_word = (req, res) => {
    Vocab.findOneAndUpdate(
        {_id: req.params.wordId},
        req.body,
        {new : true},
        (err, word) => {
            if (err) return res.send(err);
            res.json(word);
        }
    );
};

exports.delete_a_word = (req, res) => {
    Vocab.deleteOne({ _id: req.params.wordId }, err=>{
        if (err) return res.send(err);
        res.json({
            message: 'Word sucessfully deleted',
            _id : req.params.wordId
        });
    });
};
exports.submit_problem = function(req, res) {
    console.log('Submit problem called:', req.body);
    res.json({
        message: 'Problem submitted successfully',
        data: req.body
    });
};


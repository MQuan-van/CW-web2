const mongoose = require('mongoose');
const Problem =  mongoose.model('Problem');

exports.list_all_problems  = (req,res) => {
    Problem.find({},(err, words) => {
        if (err) return res.send(err);
        res.json(words);
    });
};

exports.create_a_problem  = (req,res) => {
    const newWord = new Problem (req.body);
    newWord.save((err, word)=> {
        if (err) return res.send(err);
        res.json(word);
    });
};

exports.read_a_problem = (req, res) => {
    Problem.findById(req.params.problemId, (err, problem)=>{
        if (err) return res.send(err);
        res.json(problem);
    });
};

exports.update_a_problem = (req, res) => {
    Problem.findOneAndUpdate(
        {_id: req.params.problemId},
        req.body,
        {new : true},
        (err, problem) => {
            if (err) return res.send(err);
            res.json(problem);
        }
    );
};

exports.delete_a_problem = (req, res) => {
    Problem.deleteOne({ _id: req.params.problemId }, err=>{
        if (err) return res.send(err);
        res.json({
            message: 'Problem sucessfully deleted',
            _id : req.params.problemId  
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

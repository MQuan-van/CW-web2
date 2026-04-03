const vocabBuilder = require('../controllers/problemController.js');
module.exports = app =>{
app 
    .route('/problems')
    .get(vocabBuilder.list_all_problems)
    .post(vocabBuilder.create_a_problem);
    
app
    .route('/problems/:problemId')
    .get(vocabBuilder.read_a_problem)
    .put(vocabBuilder.update_a_problem)
    .delete(vocabBuilder.delete_a_problem);
app
    .route('/submit-problem')
    .post(vocabBuilder.submit_problem);
};
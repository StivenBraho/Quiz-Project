import React, { useState } from 'react';
import Results from './Results';
import originalQuestions from './Questions';


const Quiz = () => {

    const initialAnswers = [null, null, null];


    const [userAnswers, setUserAnswers] = useState(initialAnswers);
    const [currentQuestion, setCurrentQuestion] = useState(0);

    const selectedAnswer = userAnswers[currentQuestion];
    const [questionBank] = useState(() => shuffleArray(originalQuestions));

    const [isQuizFinished, setIsQuisFinished] = useState(false);


  function handleSelectOption(option) {
    const newUserAnswers = [...userAnswers];
    newUserAnswers[currentQuestion] = option;
    
    setUserAnswers(newUserAnswers);
  }

  function handleNextQestion() {
    if ( currentQuestion === questionBank.length - 1) {
        setIsQuisFinished(true)
    } else {
        setCurrentQuestion(currentQuestion + 1)
    }
  }

  function handlePreviousQestion() {
    if(currentQuestion > 0)
        setCurrentQuestion(currentQuestion - 1);
  }

  function restartQuiz () {
        setUserAnswers(initialAnswers);
        setCurrentQuestion(0);
        setIsQuisFinished(false)
    }


  function shuffleArray(array) {
    return [...array].sort(() => Math.random() - 0.5);
}

  
    if (isQuizFinished) {
        return( < Results 
            userAnswers={userAnswers} 
            questionBank={questionBank} 
            restartQuiz={restartQuiz} /> )
    }



  return (
    <div>
      <h2> Question {currentQuestion + 1} </h2>
        <p className='question'> {questionBank[currentQuestion].question} </p>

        {questionBank[currentQuestion].options.map((option) => (

            <button
                className={"option" + (selectedAnswer === option ? " selected " : "")} 
                onClick={() => handleSelectOption(option)} >
                {option}
            </button>
        ))}
        
        
        <div className='nav-buttons'>
            <button onClick={handlePreviousQestion} disabled={currentQuestion === 0} > 
                Previous Question 
            </button>

            <button onClick={handleNextQestion} disabled={!selectedAnswer} > 
                {currentQuestion === questionBank.length - 1 ? "Finish Quiz" : "Next Question"}
            </button>
        </div>


    </div>
  );
};

export default Quiz;

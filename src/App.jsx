import { useState } from 'react'
import Intro from './components/Intro'
import Quiz from './components/Quiz'
import clsx from 'clsx'
import Loader from './components/Loader'
import QuizForm from './components/QuizForm'

export default function App(){

  const [quizData, setQuizData] = useState(null)
  const [quizState, setQuizState] = useState(0)
  const [userAnswers, setUserAnswers] = useState([]);
  const [score, setScore] = useState(NaN);


   function handleSelect(questionIndex, answer){
    const updatedAnswers = [...userAnswers];
    updatedAnswers[questionIndex] = answer;
    setUserAnswers(updatedAnswers);
  }
  
  function onPlayAgain(){
    setQuizState(1)
    setUserAnswers([]);
    setScore(NaN);
  }
  
  function startQuiz(){
    setQuizState(1)
 
  }
  
    function getQuizFormData(formData){

      setQuizState(2)     
      const {amount, category, difficulty, type} = Object.fromEntries(formData)
      
      fetch(`https://opentdb.com/api.php?amount=${amount}&category=${category}&difficulty=${difficulty}&type=${type}`)
      .then(res=> res.json())
      .then(data => {
      const shuffledOptions= data.results.map(item => {
        const allOptions = [...item.incorrect_answers, item.correct_answer];
        return allOptions.sort(() => Math.random() - 0.5);
      });
      
      const dataWithShuffledOptions = data.results.map((item, index) => 
        ({
          question: item.question,
          correct_answer: item.correct_answer,
          shuffledOptions: shuffledOptions[index]
        }));

        setQuizData(dataWithShuffledOptions);
      setUserAnswers(Array(data.results.length).fill(null));
    })
    .catch(error => console.error(error));
  }

  return(
    <main className={clsx(!quizState && 'initial', quizState && 'quiz-started')}>
       

        {!quizState && <Intro click={startQuiz} />}

        {quizData && quizState===2 ? 
        <Quiz 
              onPlayAgain={onPlayAgain} score={score} setScore={setScore} 
              quizData={quizData} setQuizData={setQuizData} 
              handleSelect={handleSelect} userAnswers={userAnswers} /> :
        (quizState === 2 ? 
        <Loader /> : '')}
        
        {quizState===1 && 
        <QuizForm 
            getQuizFormData={getQuizFormData}/>
        }
        
    </main>
  )
}
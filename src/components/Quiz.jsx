import he from 'he';
import clsx from 'clsx';

export default function Quiz(props){
    const userAnswers = props.userAnswers || [];

    
    const quizElements = props.quizData.map((item, index) => {

        return (
            <form className="question-form" key={index}>
            <h4>{he.decode(item.question)}</h4>
            {item.shuffledOptions.map((answer, i) => (
                <label key={i} 
                className={clsx(userAnswers[index]===he.decode(answer) && 'selected',
                props.score>=0 && answer === item.correct_answer ? 'correct' : '',
                props.score>=0 && userAnswers[index]===he.decode(answer) && answer !== item.correct_answer ? 'incorrect' : '',
                props.score>=0 && 'not-allowed'
                )}>

                {he.decode(answer)}
                <input 
                    type="radio" 
                    name={`question-${index}`} 
                    value={he.decode(answer)} 
                    onChange={()=>props.handleSelect(index, he.decode(answer))}
                    />
                </label>
            ))}
            <hr />
            </form>
        );
    });

    function checkAnswers(){

        let quizScore = 0;
        userAnswers.forEach((answer, index) => {
            if (answer === he.decode(props.quizData[index].correct_answer)) {
                quizScore++;
            }
            props.setScore(quizScore)
        });
    }
    const quizResultElement = (
        <div className='quiz-result'>
            <span>Your Score: {props.score} / {props.quizData.length}</span>
            <button className='play-again-btn' onClick={props.onPlayAgain}>Play Again</button>
        </div>
    )

    return (
        <section className='quiz-container'>
            {quizElements}

            {userAnswers.every(answer => answer !== null) && isNaN(props.score) && 
            <button className='check-answers-btn' onClick={checkAnswers}>Check answers</button>}
            
            {props.score>=0 && quizResultElement}

        </section>
    );
}
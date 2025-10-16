export default function Intro(prop){

return(
    <section className="intro">
        <h1>Quizzical</h1>
        <p>Test your knowledge with quizzes!</p>
        <button className="start-quiz-btn" onClick={prop.click}>Start quiz</button>
    </section>
)
}
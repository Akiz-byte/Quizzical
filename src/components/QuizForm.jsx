import category from "../quizCategoryData" 

export default function QuizForm(props){



    const categoryOptions = category.map(c=>
                <option key={c.id} value={c.id}>{c.name}</option>
    )

    return(
        <section className="quiz-form">
            <h2>Select Quiz Options</h2>
            <form action={props.getQuizFormData}>
                <label htmlFor="amount">Number of questions:</label>
                <input type="number" id="amount" name="amount" defaultValue={5}/>
                <br />
                <label htmlFor="category">Select Category:</label>
                <select name="category" id="category" defaultValue=''>
                    <option value="">Any Category</option>
                    {categoryOptions}
                </select>
                <br />
                <label htmlFor="difficulty">Select Difficulty:</label>
                <select name="difficulty" id="difficulty">
                    <option value="">Any Difficulty</option>
                    <option value="easy">Easy</option>
                    <option value="medium">Medium</option>
                    <option value="hard">Hard</option>
                </select>
                <br />
                <label htmlFor="type">Select Type:</label>
                <select name="type" id="type">
                    <option value="">Any Type</option>
                    <option value="multiple">Multiple Choice</option>
                    <option value="boolean">True / False</option>
                </select>
                <br />
                <button type="submit">Start Quiz</button>
            </form>
        </section>
    )
}
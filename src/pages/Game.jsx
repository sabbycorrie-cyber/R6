/* Game page */
import DogGame from "../components/DogGame";

function Game() {

    /* Render game page */
    return (
        <main className="page">
            <h1>Guess the Dog Breed</h1>
            <p className="game-intro">
                Welcome, {localStorage.getItem("username")}! Type the breed to score a point.
            </p>

            <DogGame />
        </main>
    );
}

export default Game;
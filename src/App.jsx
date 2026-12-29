/* Main app component */
import DogGame from "./components/DogGame.jsx";

function App() {

    /* Render page */
    return (
        <main className="page">
            <h1>Guess the Dog Breed</h1>
            <p className="game-intro">
                A random dog from the Dog API appears.
            </p>

            <DogGame />
        </main>
    );
}

export default App;
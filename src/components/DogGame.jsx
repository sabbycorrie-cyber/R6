/* Dog guessing game using the Dog API */
import { useState, useEffect } from "react";
import "./DogGame.css";

function DogGame() {

    /* Game state */
    const [image, setImage] = useState("");
    const [breed, setBreed] = useState("");
    const [guess, setGuess] = useState("");
    const [message, setMessage] = useState("");
    const [score, setScore] = useState(0);

    /* Fetch a random dog from the API */
    const getDog = () => {
        fetch("https://dog.ceo/api/breeds/image/random")
            .then((response) => response.json())
            .then((data) => {
                setImage(data.message);

                // The breed is in the image link: .../breeds/beagle/photo.jpg
                // For "hound-afghan" we only keep "hound"
                setBreed(data.message.split("/")[4].split("-")[0]);

                setGuess("");
                setMessage("");
            });
    };

    /* Get the first dog when the page opens */
    useEffect(() => {
        getDog();
    }, []);

    /* Check the guess */
    const checkGuess = () => {
        if (guess.toLowerCase().trim() === breed) {
            setScore(score + 1);
            setMessage("Correct!");
        } else {
            setMessage(`Wrong! It was a ${breed}.`);
        }
    };

    /* Render game */
    return (
        <div className="dog-game">
            <p className="dog-score">Score: {score}</p>

            <img className="dog-image" src={image} alt="A random dog" />

            <input
                className="dog-input"
                type="text"
                placeholder="Which breed is this?"
                value={guess}
                onChange={(e) => setGuess(e.target.value)}
            />

            <button onClick={checkGuess}>Guess</button>
            <button onClick={getDog}>New dog</button>

            <p className="dog-message">{message}</p>
        </div>
    );
}

export default DogGame;
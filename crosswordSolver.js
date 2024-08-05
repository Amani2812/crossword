function crosswordSolver(puzzle, words) {
    // Split the puzzle into rows
    const rows = puzzle.split('\n');

    // Create a 2D array to represent the puzzle
    const puzzleArray = rows.map(row => row.split(''));

    // Create a set to keep track of used words
    const usedWords = new Set();

    // Function to check if a word can be placed at a given position
    function canPlaceWord(word, row, col, direction) {
        // Check if the word is already used
        if (usedWords.has(word)) return false;

        // Check if the word can be placed horizontally
        if (direction === 'h') {
            for (let i = 0; i < word.length; i++) {
                if (puzzleArray[row][col + i] !== '.' && puzzleArray[row][col + i] !== word[i]) return false;
            }
        }
        // Check if the word can be placed vertically
        else if (direction === 'v') {
            for (let i = 0; i < word.length; i++) {
                if (puzzleArray[row + i][col] !== '.' && puzzleArray[row + i][col] !== word[i]) return false;
            }
        }

        return true;
    }

    // Function to place a word at a given position
    function placeWord(word, row, col, direction) {
        usedWords.add(word);

        // Place the word horizontally
        if (direction === 'h') {
            for (let i = 0; i < word.length; i++) {
                puzzleArray[row][col + i] = word[i];
            }
        }
        // Place the word vertically
        else if (direction === 'v') {
            for (let i = 0; i < word.length; i++) {
                puzzleArray[row + i][col] = word[i];
            }
        }
    }

    // Function to solve the puzzle
    function solve() {
        for (let row = 0; row < puzzleArray.length; row++) {
            for (let col = 0; col < puzzleArray[row].length; col++) {
                // Check if the current position is a number
                if (!isNaN(puzzleArray[row][col])) {
                    const num = parseInt(puzzleArray[row][col]);

                    // Check if the number is valid
                    if (num < 1 || num > words.length) return 'Error';

                    // Get the word to place
                    const word = words[num - 1];

                    // Check if the word can be placed horizontally
                    if (canPlaceWord(word, row, col, 'h')) {
                        placeWord(word, row, col, 'h');
                    }
                    // Check if the word can be placed vertically
                    else if (canPlaceWord(word, row, col, 'v')) {
                        placeWord(word, row, col, 'v');
                    }
                    // If the word cannot be placed, return 'Error'
                    else {
                        return 'Error';
                    }
                }
            }
        }

        // Convert the puzzle array back to a string
        const solvedPuzzle = puzzleArray.map(row => row.join('')).join('\n');

        return solvedPuzzle;
    }

    // Call the solve function and print the result
    const result = solve();
    console.log(result);
}
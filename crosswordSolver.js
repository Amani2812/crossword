function crosswordSolver(puzzleStr, wordList) {
    // Parse the input puzzle string into a 2D array
    const puzzleData = parsePuzzle(puzzleStr);
    // Convert the word list into a set for easier manipulation
    const wordsSet = new Set(wordList);
    // Find all positions in the puzzle where words can be placed
    const positions = findPositions(puzzleData);

    // Attempt to solve the puzzle, starting from the first position
    if (!solve(puzzleData, positions, wordsSet, 0)) {
        console.log("Error"); // Print error message if puzzle can't be solved
    } else {
        console.log(formatPuzzle(puzzleData)); // Print the solved puzzle
    }
}

function parsePuzzle(puzzleStr) {
    // Convert the puzzle string into a 2D array of characters
    return puzzleStr.split('\n').map(row => row.split(''));
}

function findPositions(puzzleData) {
    const positions = [];
    // Loop through each cell in the puzzle
    for (let r = 0; r < puzzleData.length; r++) {
        for (let c = 0; c < puzzleData[r].length; c++) {
            if (puzzleData[r][c] === '.') { // If the cell is empty
                // Horizontal check: If at the start of a row or previous cell is not empty
                if (c === 0 || puzzleData[r][c - 1] !== '.') {
                    let length = 0;
                    // Calculate the length of the horizontal empty space
                    while (c + length < puzzleData[r].length && puzzleData[r][c + length] === '.') {
                        length++;
                    }
                    // Add to positions if the length is greater than 1
                    if (length > 1) {
                        positions.push({ row: r, col: c, direction: 'H', length });
                    }
                }
                // Vertical check: If at the start of a column or previous cell is not empty
                if (r === 0 || puzzleData[r - 1][c] !== '.') {
                    let length = 0;
                    // Calculate the length of the vertical empty space
                    while (r + length < puzzleData.length && puzzleData[r + length][c] === '.') {
                        length++;
                    }
                    // Add to positions if the length is greater than 1
                    if (length > 1) {
                        positions.push({ row: r, col: c, direction: 'V', length });
                    }
                }
            }
        }
    }
    return positions;
}

function canPlaceWord(puzzleData, word, row, col, direction) {
    const len = word.length;
    if (direction === 'H') { // Horizontal placement check
        if (col + len > puzzleData[row].length) return false; // Word exceeds row length
        for (let i = 0; i < len; i++) {
            // Check if the word can be placed at the current position
            if (puzzleData[row][col + i] !== '.' && puzzleData[row][col + i] !== word[i]) return false;
        }
    } else { // Vertical placement check
        if (row + len > puzzleData.length) return false; // Word exceeds column length
        for (let i = 0; i < len; i++) {
            // Check if the word can be placed at the current position
            if (puzzleData[row + i][col] !== '.' && puzzleData[row + i][col] !== word[i]) return false;
        }
    }
    return true; // Word can be placed
}

function placeWord(puzzleData, word, row, col, direction) {
    if (direction === 'H') { // Place word horizontally
        for (let i = 0; i < word.length; i++) {
            puzzleData[row][col + i] = word[i];
        }
    } else { // Place word vertically
        for (let i = 0; i < word.length; i++) {
            puzzleData[row + i][col] = word[i];
        }
    }
}

function solve(puzzleData, positions, wordsSet, puzzleIndex) {
    if (puzzleIndex === positions.length) return true; // Puzzle solved if all positions are filled

    const { row, col, direction, length } = positions[puzzleIndex];
    for (const word of wordsSet) {
        // Check if the word can be placed in the current position
        if (word.length === length && canPlaceWord(puzzleData, word, row, col, direction)) {
            placeWord(puzzleData, word, row, col, direction); // Place the word
            wordsSet.delete(word); // Remove the word from the set

            // Recursively try to solve the rest of the puzzle
            if (solve(puzzleData, positions, wordsSet, puzzleIndex + 1)) return true;

            // If solving fails, backtrack by removing the word and adding it back to the set
            wordsSet.add(word);
            placeWord(puzzleData, '.'.repeat(length), row, col, direction); // Reset the position
        }
    }
    return false; // Return false if the puzzle cannot be solved
}

function formatPuzzle(puzzleData) {
    // Convert the 2D array back into a formatted string
    return puzzleData.map(row => row.join('')).join('\n');
}

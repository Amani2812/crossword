function crosswordSolver(puzzleStr, wordList) {
    const puzzleData = parsePuzzle(puzzleStr);
    const wordsSet = new Set(wordList);
    const positions = findPositions(puzzleData);

    if (!solve(puzzleData, positions, wordsSet, 0)) {
        console.log("Error");
    } else {
        console.log(formatPuzzle(puzzleData));
    }
}

function parsePuzzle(puzzleStr) {
    return puzzleStr.split('\n').map(row => row.split(''));
}

function findPositions(puzzleData) {
    const positions = [];
    for (let r = 0; r < puzzleData.length; r++) {
        for (let c = 0; c < puzzleData[r].length; c++) {
            if (puzzleData[r][c] === '.') {
                // Horizontal check
                if (c === 0 || puzzleData[r][c - 1] !== '.') {
                    let length = 0;
                    while (c + length < puzzleData[r].length && puzzleData[r][c + length] === '.') {
                        length++;
                    }
                    if (length > 1) {
                        positions.push({ row: r, col: c, direction: 'H', length });
                    }
                }
                // Vertical check
                if (r === 0 || puzzleData[r - 1][c] !== '.') {
                    let length = 0;
                    while (r + length < puzzleData.length && puzzleData[r + length][c] === '.') {
                        length++;
                    }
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
    if (direction === 'H') {
        if (col + len > puzzleData[row].length) return false;
        for (let i = 0; i < len; i++) {
            if (puzzleData[row][col + i] !== '.' && puzzleData[row][col + i] !== word[i]) return false;
        }
    } else {
        if (row + len > puzzleData.length) return false;
        for (let i = 0; i < len; i++) {
            if (puzzleData[row + i][col] !== '.' && puzzleData[row + i][col] !== word[i]) return false;
        }
    }
    return true;
}

function placeWord(puzzleData, word, row, col, direction) {
    if (direction === 'H') {
        for (let i = 0; i < word.length; i++) {
            puzzleData[row][col + i] = word[i];
        }
    } else {
        for (let i = 0; i < word.length; i++) {
            puzzleData[row + i][col] = word[i];
        }
    }
}

function solve(puzzleData, positions, wordsSet, puzzleIndex) {
    if (puzzleIndex === positions.length) return true;

    const { row, col, direction, length } = positions[puzzleIndex];
    for (const word of wordsSet) {
        if (word.length === length && canPlaceWord(puzzleData, word, row, col, direction)) {
            placeWord(puzzleData, word, row, col, direction);
            wordsSet.delete(word);

            if (solve(puzzleData, positions, wordsSet, puzzleIndex + 1)) return true;

            wordsSet.add(word);
            placeWord(puzzleData, '.'.repeat(length), row, col, direction);
        }
    }
    return false;
}

function formatPuzzle(puzzleData) {
    return puzzleData.map(row => row.join('')).join('\n');
}
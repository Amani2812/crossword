function crosswordSolver(emptyPuzzle, words) {
    // Split the puzzle string into rows, each row is a line in the puzzle
    let puzzle = emptyPuzzle.split('\n');
    for (let i = 0; i < puzzle.length; i++) {
        puzzle[i] = puzzle[i].split('');
    }

    // Find spots where words can go
    let wordPositions = [];
    findWordPositions(puzzle, wordPositions);

    // Sort words by length, biggest ones first (because they're harder to fit)
    words.sort(function(a, b) {
        return b.length - a.length;
    });

    // Try to fit words into the spots
    if (fillWords(puzzle, wordPositions, words)) {
        for (let i = 0; i < puzzle.length; i++) {
            console.log(puzzle[i].join(''));
        }
    } else {
        console.log('Error');
    }
}

function findWordPositions(puzzle, wordPositions) {
    let rows = puzzle.length;
    let cols = puzzle[0].length;

    // Find horizontal word spots
    for (let i = 0; i < rows; i++) {
        for (let j = 0; j < cols; j++) {
            if (puzzle[i][j] > '0' && puzzle[i][j] <= '9') {
                let len = 0;
                for (let k = j; k < cols && puzzle[i][k] === '.'; k++) {
                    len++;
                }
                if (len > 0) {
                    wordPositions.push({row: i, col: j, len: len, dir: 'H'});
                }
            }
        }
    }

    // Find vertical word spots
    for (let j = 0; j < cols; j++) {
        for (let i = 0; i < rows; i++) {
            if (puzzle[i][j] > '0' && puzzle[i][j] <= '9') {
                let len = 0;
                for (let k = i; k < rows && puzzle[k][j] === '.'; k++) {
                    len++;
                }
                if (len > 0) {
                    wordPositions.push({row: i, col: j, len: len, dir: 'V'});
                }
            }
        }
    }
}

function fillWords(puzzle, wordPositions, words) {
    if (words.length === 0) {
        return true; // Nice, all words placed!
    }

    let word = words.pop();

    for (let i = 0; i < wordPositions.length; i++) {
        let pos = wordPositions[i];
        if (pos.len === word.length) {
            if (canPlaceWord(puzzle, word, pos)) {
                let backup = placeWord(puzzle, word, pos);
                if (fillWords(puzzle, wordPositions.slice(0, i).concat(wordPositions.slice(i + 1)), words)) {
                    return true;
                }
                restoreWord(puzzle, backup);
            }
        }
    }

    words.push(word);
    return false; // No luck, can't fit this word
}

function canPlaceWord(puzzle, word, pos) {
    let row = pos.row; // Starting row
    let col = pos.col; // Starting column
    let len = pos.len; // Length of the word
    let dir = pos.dir; // Direction: 'H' for horizontal, 'V' for vertical

    for (let i = 0; i < len; i++) {
        let r = row + (dir === 'V' ? i : 0); // Move down if vertical
        let c = col + (dir === 'H' ? i : 0); // Move right if horizontal

        if (puzzle[r][c] !== '.' && puzzle[r][c] !== word[i]) {
            return false; // Clash, can't place here
        }
    }

    return true; // Good to go!
}

function placeWord(puzzle, word, pos) {
    let row = pos.row; // Starting row
    let col = pos.col; // Starting column
    let len = pos.len; // Length of the word
    let dir = pos.dir; // Direction: 'H' for horizontal, 'V' for vertical
    let backup = []; // Keep track of original characters

    for (let i = 0; i < len; i++) {
        let r = row + (dir === 'V' ? i : 0); // Move down if vertical
        let c = col + (dir === 'H' ? i : 0); // Move right if horizontal
        backup.push({r: r, c: c, char: puzzle[r][c]}); // Save original character
        puzzle[r][c] = word[i]; // Place the word character
    }

    return backup; // Return backup to restore if needed
}

function restoreWord(puzzle, backup) {
    for (let i = 0; i < backup.length; i++) {
        let r = backup[i].r; // Row index from backup
        let c = backup[i].c; // Column index from backup
        let char = backup[i].char; // Original character
        puzzle[r][c] = char; // Put the original character back
    }
}
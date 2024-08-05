function crosswordSolver(emptyPuzzle, words) {
    // Split the puzzle string into rows
    let puzzle = emptyPuzzle.split('\n');
    for (let i = 0; i < puzzle.length; i++) {
        puzzle[i] = puzzle[i].split('');
    }

    // Find word spots
    let wordPositions = [];
    findWordPositions(puzzle, wordPositions);

    // Sort words by length, longest first (biggest words are the hardest)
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

    // Horizontal words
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

    // Vertical words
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
        return true; // All words are placed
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
    return false; //This word can't fit here
}

function canPlaceWord(puzzle, word, pos) {
    let row = pos.row;
    let col = pos.col;
    let len = pos.len;
    let dir = pos.dir;

    for (let i = 0; i < len; i++) {
        let r = row + (dir === 'V' ? i : 0);
        let c = col + (dir === 'H' ? i : 0);

        if (puzzle[r][c] !== '.' && puzzle[r][c] !== word[i]) {
            return false;
        }
    }

    return true;
}

function placeWord(puzzle, word, pos) {
    let row = pos.row;
    let col = pos.col;
    let len = pos.len;
    let dir = pos.dir;
    let backup = [];

    for (let i = 0; i < len; i++) {
        let r = row + (dir === 'V' ? i : 0);
        let c = col + (dir === 'H' ? i : 0);
        backup.push({r: r, c: c, char: puzzle[r][c]});
        puzzle[r][c] = word[i];
    }

    return backup;
}

function restoreWord(puzzle, backup) {
    for (let i = 0; i < backup.length; i++) {
        let r = backup[i].r;
        let c = backup[i].c;
        let char = backup[i].char;
        puzzle[r][c] = char;
    }
}
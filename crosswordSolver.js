function crosswordSolver(emptyPuzzle, words) {
    //split the puzzle string into rows
    var puzzleArray = emptyPuzzle.split('\n');
    for (var i = 0; i < puzzleArray.length; i++) {
      puzzleArray[i] = puzzleArray[i].split('');
    }
    //find spots where words can go
    var wordPositions = [];
    findWordPositionsFunction(puzzleArray, wordPositions);
    words.sort(function(a, b) {
      return b.length - a.length;
    });
  
    //try to fit words into the spots
    if (fillWordsFunction(puzzleArray, wordPositions, words)) {
      for (var i = 0; i < puzzleArray.length; i++) {
        console.log(puzzleArray[i].join(''));
      }
    } else {
      console.log('Error');
    }
  }
  
  function findWordPositionsFunction(puzzle, wordPositions) {
    var rows = puzzle.length;
    var cols = puzzle[0].length;
  
    //find horizontal word spots
    for (var i = 0; i < rows; i++) {
      for (var j = 0; j < cols; j++) {
        if (puzzle[i][j] > '0' && puzzle[i][j] <= '9') {
          var len = 0;
          for (var k = j; k < cols && puzzle[i][k] === '.'; k++) {
            len++;
          }
          if (len > 0) {
            wordPositions.push({row: i, col: j, len: len, dir: 'H'});
          }
        }
      }
    }
  
    //find vertical word spots
    for (var j = 0; j < cols; j++) {
      for (var i = 0; i < rows; i++) {
        if (puzzle[i][j] > '0' && puzzle[i][j] <= '9') {
          var len = 0;
          for (var k = i; k < rows && puzzle[k][j] === '.'; k++) {
            len++;
          }
          if (len > 0) {
            wordPositions.push({row: i, col: j, len: len, dir: 'V'});
          }
        }
      }
    }
  }
  
  function fillWordsFunction(puzzle, wordPositions, words) {
    if (words.length === 0) {
      return true; 
    }
  
    var word = words.pop();
  
    for (var i = 0; i < wordPositions.length; i++) {
      var pos = wordPositions[i];
      if (pos.len === word.length) {
        if (canPlaceWordFunction(puzzle, word, pos)) {
          var backup = placeWordFunction(puzzle, word, pos);
          if (fillWordsFunction(puzzle, wordPositions.slice(0, i).concat(wordPositions.slice(i + 1)), words)) {
            return true;
          }
          restoreWordFunction(puzzle, backup);
        }
      }
    }
    words.push(word);
    return false; 
  }
  
  function canPlaceWordFunction(puzzle, word, pos) {
    var row = pos.row; 
    var col = pos.col; 
    var len = pos.len;
    var dir = pos.dir;
  
    for (var i = 0; i < len; i++) {
      var r = row + (dir === 'V' ? i : 0); //move down if vertical
      var c = col + (dir === 'H' ? i : 0); //move right if horizontal
  
      if (puzzle[r][c] !== '.' && puzzle[r][c] !== word[i]) {
        return false; 
      }
    }
    return true;
  }
  
  function placeWordFunction(puzzle, word, pos) {
    var row = pos.row; //row
    var col = pos.col; //column
    var len = pos.len; //length of the word
    var dir = pos.dir; //direction: 'H' for horizontal, 'V' for vertical
    var backup = []; 
  
    for (var i = 0; i < len; i++) {
      var r = row + (dir === 'V' ? i : 0); 
      var c = col + (dir === 'H ' ? i : 0); 
      backup.push(puzzle[r][c]);
      puzzle[r][c] = word[i];
    }
    return backup; 
  }
  
  function restoreWordFunction(puzzle, backup) {
    for (var i = 0; i < backup.length; i++) {
      puzzle[Math.floor(i / puzzle[0].length)][i % puzzle[0].length] = backup[i];
    }
  }
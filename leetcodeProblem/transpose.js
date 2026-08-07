function transposeMatrix(matrix) {
  if (matrix.length === 0) return [];

  const rows = matrix.length;
  const cols = matrix[0].length;

  const transpose = [];

  for (let i = 0; i < cols; i++) {
    transpose[i] = [];

    for (let j = 0; j < rows; j++) {
      transpose[i][j] = matrix[j][i];
    }
  }

  return transpose;
}

const matrix = [
  [],
  [],
  []
];

const result = transposeMatrix(matrix);

console.log(result);
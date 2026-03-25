const rawData = [100, 500, "error", null, Infinity, 25.5, -Infinity, NaN, 0, 300];

function analyzeTransactions(data) {
  const report = {
    sum: 0,
    validCount: 0,
    min: 0,
    max: 0,
    errors: []
  }
  const min = Infinity
  const max = -Infinity
  for(element of data) {
    if(typeof element === 'number' && !isNaN(element) && isFinite(element)) {
      report.sum += element
      report.validCount += 1
      if(element < min) {
        report.min = element
      }
      if(element > max) {
        report.max = element
      }
    } else {
      report.errors.push(element)
    }
  }

  return report
}

console.log(analyzeTransactions(rawData));

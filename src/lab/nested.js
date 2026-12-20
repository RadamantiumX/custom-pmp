function nestedGroupBy(items, keys) {
  if (!keys.length) return items;

  const [firstKey, ...restKeys] = keys;
  const grouped = Object.groupBy(items, (item) => item[firstKey]);

  if (!restKeys.length) return grouped;

  const result = {};
  for (const [groupName, groupItems] of Object.entries(grouped)) {
    result[groupName] = nestedGroupBy(groupItems, restKeys);
  }
  return result;
}

const answers = [
  [ '--save-dev', 'api', 'nodemon' ],
  [ '--save-peer', 'api', 'nodemon' ],
  [ '--save-dev', 'client', 'nodemon' ],
  [ '--save-prod', 'client', 'react' ],
  [ '--save-dev', 'root', 'react' ],
  [ '--save-prod', 'root', 'react' ],
  [ '--save-dev', 'api', 'cors' ]
]

// console.log(nestedGroupBy(answers, [0,2])['--save-dev'])
// console.log(nestedGroupBy(answers, [1,0])["api"])

// console.log(nestedGroupBy(answers, [1,0]))

// This works very good and runs fine --> FINAL DECISION
console.log(nestedGroupBy(answers, [1,2])['api'])
console.log(nestedGroupBy(answers, [1,2])['client'])
console.log(nestedGroupBy(answers, [1,2])['root'])


// Compare two arrays
const areArraysEqual = (a, b) => 
  a.length === b.length && a.every((val, index) => val === b[index]);

areArraysEqual([1, 2, 3], [1, 2, 3]); // true
areArraysEqual([1, 2, 3], [1, '2', 3]); // false
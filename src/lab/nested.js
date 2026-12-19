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
// Todo: this group works fine 
console.log(nestedGroupBy(answers, [0,2])['--save-dev'])
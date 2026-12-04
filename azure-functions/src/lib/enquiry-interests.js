// Upgrade the original training choice without replacing editor customisations.
function upgradeInterests(items) {
  const legacy = items?.find(item => item.id === 'training' && item.label.trim().toLowerCase() === 'training and new skills');
  if (!legacy) return items;
  const result = items.map(item => item === legacy ? {...item, label:'Gain new training and skills'} : item);
  if (!result.some(item => item.id === 'trainer-assessor' || item.label.trim().toLowerCase() === 'become a trainer and/or assessor')) {
    result.splice(result.findIndex(item => item.id === 'training') + 1, 0, {id:'trainer-assessor', label:'Become a trainer and/or assessor'});
  }
  return result;
}
module.exports = {upgradeInterests};

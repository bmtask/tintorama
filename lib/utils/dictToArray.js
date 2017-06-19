export function dictToArray(dictionary) {
  var arrayAnswer = [];
  var mainKeys = Object.keys(dictionary);
  var innerKeys;
  var tempObject={};
  for(var i in mainKeys){
    tempObject._id = mainKeys[i];
    innerKeys = Object.keys(dictionary[mainKeys[i]]);
    for(var j in innerKeys){
      tempObject[innerKeys[j]]=dictionary[mainKeys[i]][innerKeys[j]];
    }
    arrayAnswer.push(tempObject);
    tempObject={};
  }
  return arrayAnswer;
}

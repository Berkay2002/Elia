// Every Phosphor icon is shipped in six weights. Leave out those that no page uses.
module.exports = (source) => source.replace(/ {2}\[\n {4}"(?:duotone|light|thin)",[\s\S]*?\n {2}\],?\n/g, "");

const fs = require('node:fs');
const path = require('node:path');

const sourcePath = path.join(__dirname, '..', 'data', 'menu.yaml');
const outputPath = path.join(__dirname, '..', 'site', 'assets', 'menu.json');

function valueOf(raw) {
  const value = raw.trim();
  if (/^(true|false)$/.test(value)) return value === 'true';
  if (/^\d+(\.\d+)?$/.test(value)) return Number(value);
  return value.replace(/^['"]|['"]$/g, '');
}

function parseMenuYaml(source) {
  const categories = [];
  let category;
  let item;

  for (const [index, rawLine] of source.split(/\r?\n/).entries()) {
    const lineNumber = index + 1;
    if (!rawLine.trim() || rawLine.trimStart().startsWith('#') || rawLine.trim() === 'categories:') continue;
    const match = rawLine.match(/^(\s*)-?\s*([\w-]+):\s*(.*)$/);
    if (!match) throw new Error(`Unsupported YAML syntax on line ${lineNumber}.`);
    const [, indentation, key, rawValue] = match;
    const level = indentation.length;
    const value = valueOf(rawValue);

    if (level === 2 && key === 'name') {
      category = { name: value, icon: 'menu', items: [] };
      categories.push(category);
      item = undefined;
    } else if (level === 4 && key === 'items') {
      if (!category) throw new Error(`Items found before a category on line ${lineNumber}.`);
      item = undefined;
    } else if (level === 6 && key === 'name') {
      if (!category) throw new Error(`Item found before a category on line ${lineNumber}.`);
      item = { name: value };
      category.items.push(item);
    } else if (level === 4 && key === 'icon') {
      if (!category) throw new Error(`Category icon is misplaced on line ${lineNumber}.`);
      category.icon = value;
    } else if (level === 8 && (key === 'price' || key === 'featured')) {
      if (!item) throw new Error(`Item field found before an item on line ${lineNumber}.`);
      item[key] = value;
    } else {
      throw new Error(`Unsupported field "${key}" on line ${lineNumber}.`);
    }
  }
  return { categories };
}

function validateMenu(menu) {
  if (!menu.categories.length) throw new Error('The menu needs at least one category.');
  for (const category of menu.categories) {
    if (typeof category.name !== 'string' || !category.name.trim()) throw new Error('Each category needs a name.');
    if (!Array.isArray(category.items) || !category.items.length) throw new Error(`${category.name} needs at least one item.`);
    for (const item of category.items) {
      if (typeof item.name !== 'string' || !item.name.trim()) throw new Error(`An item in ${category.name} needs a name.`);
      if (!Number.isFinite(item.price) || item.price <= 0) throw new Error(`${item.name} must have a positive numeric price.`);
      if (item.featured !== undefined && typeof item.featured !== 'boolean') throw new Error(`${item.name} has an invalid featured value.`);
    }
  }
  return menu;
}

function build() {
  const menu = validateMenu(parseMenuYaml(fs.readFileSync(sourcePath, 'utf8')));
  fs.mkdirSync(path.dirname(outputPath), { recursive: true });
  fs.writeFileSync(outputPath, `${JSON.stringify(menu, null, 2)}\n`);
  console.log(`Built ${outputPath}`);
}

if (require.main === module) build();

module.exports = { parseMenuYaml, validateMenu };

# is-it-friday

Simple NPM package that checks if today is Friday – or any other day of the week.

## 📦 Installation

```bash
npm install is-it-friday
```

## Usage

```javascript
const { isItFriday, isIt } = require("is-it-friday");

console.log(isItFriday()); // true or false
console.log(isIt("Wednesday")); // true or false
console.log(isIt("Friday", new Date())); // true or false
```

## 💡 Use Cases

🔒 Prevent pushing code on Fridays
Fridays are infamous for last-minute production pushes that break everything and ruin weekends. Avoid that:

```javascript
const { isItFriday } = require("is-it-friday");

if (isItFriday()) {
  throw new Error("🚫 Don't push to production on Friday!");
}
```

- 🧪 Write weekday-based logic in cronjobs or automation scripts
- 📅 Run special logic on specific days (e.g., memes every Wednesday)

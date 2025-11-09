//chapter 5

let name = 'strings'
let don = 'seenu'

// string interpolation ``
console.log(`my name is ${name}, mumbai's new don is ${don}`)

//advantages 
console.log(`my name in uppercase is ${name.toUpperCase()}`);

// all the string methods 
// Define a sample string for demonstration
let str = "Hello, JavaScript World!";
let str2 = "  Leading and trailing spaces  ";
let str3 = "Welcome to JavaScript";

// Demonstrating string methods

// String modification methods
console.log(str.small()); // <small> tag
console.log(str.big()); // <big> tag
console.log(str.blink()); // Blink (deprecated in most browsers)
console.log(str.bold()); // <b> tag
console.log(str.italics()); // <i> tag
console.log(str.fixed()); // <tt> tag
console.log(str.strike()); // <strike> tag
console.log(str.sub()); // Subscript
console.log(str.sup()); // Superscript
console.log(str.anchor("anchorName")); // Anchor with name

// Substring extraction
console.log(str.charAt(7)); // Character at index 7
console.log(str.charCodeAt(7)); // Unicode of character at index 7
console.log(str.codePointAt(7)); // Code point at index 7
console.log(str.slice(7, 10)); // Extract a part of string (NEG ARE ALLOWED)
console.log(str.substring(7, 17)); // Similar to slice (CANT ALLOW NEG)
console.log(str.substr(7, 17)); // Deprecated

// String searching
console.log(str.indexOf("JavaScript")); // First occurrence index
console.log(str.lastIndexOf("o")); // Last occurrence index
console.log(str.includes("JavaScript")); // Check if substring exists
console.log(str.startsWith("Hello")); // Check prefix
console.log(str.endsWith("World!")); // Check suffix
console.log(str.match(/JavaScript/)); // Match reg ex
console.log(str.search("World")); // Search regex

// String comparison
console.log(str.localeCompare("Hello")); // Locale-based comparison

// String manipulation
console.log(str.concat(" ", str3)); // Concatenate strings
console.log(str.repeat(2)); // Repeat string
console.log(str.replace("World", "Universe")); // Replace substring
console.log(str.replaceAll("l", "L")); // Replace all occurrences
console.log(str.split(" ")); // Split string into array

// String normalization
console.log(str.normalize()); // Unicode normalization

// String padding
console.log(str.padStart(30, "-")); // Pad at start
console.log(str.padEnd(30, "-")); // Pad at end

// Case transformation
console.log(str.toLowerCase()); // Convert to lowercase
console.log(str.toUpperCase()); // Convert to uppercase
console.log(str.toLocaleLowerCase()); // Locale-specific lowercase
console.log(str.toLocaleUpperCase()); // Locale-specific uppercase

// Trimming
console.log(str2.trim()); // Removes wide spaces
console.log(str2.trimStart()); // Trim start
console.log(str2.trimEnd()); // Trim end

// Length
console.log(str.length); // Length of string

// Conversion
console.log(str.valueOf()); // Primitive value
console.log(str.toString()); // String representation

// Symbol.iterator
for (const char of str) {
  console.log(char); // Iterates over each character
}

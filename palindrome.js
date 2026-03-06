function isPalindrome(str) {
    const cleanStr = str.replace(/\s+/g, '').toLowerCase();
    return cleanStr === cleanStr.split('').reverse().join('');
}

console.log(isPalindrome("madam"));
console.log(isPalindrome("Coding Krishna"));
console.log(isPalindrome("hello"));
console.log(isPalindrome("121"));
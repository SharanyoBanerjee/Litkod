let t = [
    "Two Sum (Of your brain cells)", "Longest Unemployed Streak", "Median of Two Rejected Resumes",
    "Reverse Your Career", "Palindrome Ego", "Container With Most Tears", "3Sum (You, Pizza, and Depression)",
    "Remove Nth Node from Life", "Valid Parentheses (Your parents are disappointed)", "Merge Two Failed Startups",
    "Generate Waste of Time", "Search in Rotated Garbage", "First Missing Motivation", "Trapping Rain Water (In your eyes)",
    "Multiply String (Your salary by 0)", "Jump Game (Off a cliff)", "Permutations of Failure", "Group Anagrams of Losers",
    "Maximum Subarray of Sadness", "Spiral Matrix of Debt", "Can Jump? (No)", "Rotate Image (Of your failure)",
    "N-Queens (No Bitches?)", "Merge Intervals of Crying", "Insert Deep Regret", "Length of Last Hope",
    "Unique Paths to Poverty", "Minimum Path to Burnout", "Edit Distance from Success", "Simplify Path to Unemployment",
    "Set Matrix Zeroes (Your Bank Account)", "Sort Colors (All Red Flags)", "Subsets of Misery", "Word Search for Meaning",
    "Largest Rectangle in your Ego", "Scramble Career", "Gray Code (Your skin tone from no sun)", "Minimum Window of Joy",
    "Binary Tree Harder than your Life", "Recover Binary Search Ability"
];

let r = [
    "I've seen 'Hello World' programs with more depth than your resume.",
    "Your code is like a horror movie—everyone dies at the end.",
    "The only thing you're scaling is the 'Disappointing Child' leaderboard.",
    "Your O(n) looks like O(no hope).",
    "You spend more time picking a VS Code theme than actually coding.",
    "I ran your code and my computer filed for divorce.",
    "Your logic is so circular it's practically a donut.",
    "If 'Stack Overflow' didn't exist, you'd be a poet.",
    "You're the reason 'Senior' developers have grey hair.",
    "A brick has a higher chance of passing a Google interview than you.",
    "Is this code or did a cat walk across your keyboard?",
    "Your variable names are 'a', 'b', and 'c'. Your brain is also empty.",
    "You call it 'Clean Code,' I call it 'Total Garbage.'",
    "Don't worry, the local fast-food joint is always hiring.",
    "Your commit history is just 'fixed bug' followed by 'really fixed it this time.'",
    "I've seen smarter logic in a toaster.",
    "Your code is proof that natural selection isn't working fast enough.",
    "You code like you're trying to set the CPU on fire."
];

let l = document.getElementById('plist');
for (let i = 0; i < t.length; i++) {
    let d = document.createElement('div');
    d.className = 'pr';
    let diff = i % 3 === 0 ? '<span style="color:#00af9b">Easy</span>' : 
               i % 3 === 1 ? '<span style="color:#ffb800">Med</span>' : 
               '<span style="color:#ff2d55">Hard</span>';
    d.innerHTML = `<span>${i + 1}. ${t[i]}</span><span>${(Math.random() * 20).toFixed(1)}%</span><span>${diff}</span>`;
    d.onclick = () => showM();
    l.appendChild(d);
}

function showM() {
    let i = Math.floor(Math.random() * r.length);
    document.getElementById('rt').innerText = r[i];
    document.getElementById('m').classList.remove('h');
}

function closeM() {
    document.getElementById('m').classList.add('h');
}

document.querySelector('.prm').onclick = () => {
    alert("You can't afford this. Go back to your free tier life.");
};
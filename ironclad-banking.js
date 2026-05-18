// ============================================================
// IronClad Banking System
// ============================================================


// ============================================================
// Question 1: The Smart ATM & Transaction History
// ============================================================

let balance = 1000;
let transactionHistory = [];

function atmTransaction(transactionType, amount) {
  if (transactionType === "Withdrawal") {
    if (amount > 0 && amount <= balance) {
      balance -= amount;
      transactionHistory.push(`Withdrawal: $${amount}`);
      console.log(`Withdrawal of $${amount} successful. New balance: $${balance}`);
    } else {
      console.log("Invalid withdrawal: insufficient funds or invalid amount.");
    }

  } else if (transactionType === "Deposit") {
    if (amount > 0) {
      balance += amount;
      transactionHistory.push(`Deposit: $${amount}`);
      console.log(`Deposit of $${amount} successful. New balance: $${balance}`);
    } else {
      console.log("Invalid deposit: amount must be positive.");
    }

  } else if (transactionType === "Undo") {
    if (transactionHistory.length === 0) {
      console.log("Nothing to undo.");
      return;
    }
    const lastTransaction = transactionHistory.pop();
    // Parse the last transaction to revert the balance
    if (lastTransaction.startsWith("Withdrawal")) {
      const undoAmount = parseFloat(lastTransaction.replace("Withdrawal: $", ""));
      balance += undoAmount;
    } else if (lastTransaction.startsWith("Deposit")) {
      const undoAmount = parseFloat(lastTransaction.replace("Deposit: $", ""));
      balance -= undoAmount;
    }
    console.log(`Undid: "${lastTransaction}". Balance reverted to: $${balance}`);

  } else if (transactionType === "Fee") {
    balance -= 10;
    transactionHistory.unshift("Maintenance Fee: $10");
    console.log(`Maintenance fee applied. New balance: $${balance}`);

    // Clear the oldest record if history gets too long (limit: 10 entries)
    if (transactionHistory.length > 10) {
      const removed = transactionHistory.shift();
      console.log(`History limit reached. Removed oldest record: "${removed}"`);
    }

  } else {
    console.log("Unknown transaction type.");
  }

  console.log("Transaction History:", transactionHistory);
}

console.log("=== Question 1: ATM Transactions ===");
atmTransaction("Deposit", 500);
atmTransaction("Withdrawal", 200);
atmTransaction("Fee", null);
atmTransaction("Undo", null);
atmTransaction("Withdrawal", 5000); // invalid
console.log("Final Balance:", balance);
console.log();


// ============================================================
// Question 2: Processing Loan Applications
// ============================================================

function processLoans(scores) {
  // filter: scores strictly greater than 700
  const eligible = scores.filter(score => score > 700);

  // map: add 20 points to every score
  const adjustedScores = scores.map(score => score + 20);

  // reduce: sum of all original scores
  const totalRiskMetric = scores.reduce((sum, score) => sum + score, 0);

  // some: at least one score is exactly 900
  const hasPerfectScore = scores.some(score => score === 900);

  // every: all scores meet the minimum of 400
  const allMeetMinimum = scores.every(score => score >= 400);

  // find: first score below 500
  const severeRisk = scores.find(score => score < 500);

  // findIndex: index of that score
  const severeRiskIndex = scores.findIndex(score => score < 500);

  console.log("Original Scores:    ", scores);
  console.log("Eligible (>700):    ", eligible);
  console.log("Adjusted (+20):     ", adjustedScores);
  console.log("Total Risk Metric:  ", totalRiskMetric);
  console.log("Has Perfect Score:  ", hasPerfectScore);
  console.log("All Meet Minimum:   ", allMeetMinimum);
  console.log("First Severe Risk:  ", severeRisk);
  console.log("Severe Risk Index:  ", severeRiskIndex);

  return {
    eligible,
    adjustedScores,
    totalRiskMetric,
    hasPerfectScore,
    allMeetMinimum,
    severeRisk,
    severeRiskIndex,
  };
}

console.log("=== Question 2: Loan Applications ===");
processLoans([650, 800, 500, 720, 410, 900]);
console.log();


// ============================================================
// Question 3: Fraud Detection & Ledger Auditing
// ============================================================

console.log("=== Question 3: Fraud Detection ===");

let dailyTransactions = [1042, 8922, 3301, 5510, 7719, 9920];
const fraudID = 5510;

// includes: check if fraudID is in the array
const isFraudPresent = dailyTransactions.includes(fraudID);
console.log(`Fraud ID ${fraudID} present:`, isFraudPresent);

// indexOf: find the exact index
const fraudIndex = dailyTransactions.indexOf(fraudID);
if (isFraudPresent) {
  console.log(`Fraud ID found at index: ${fraudIndex}`);
}

// slice: last 3 transactions (non-mutating)
const lastThree = dailyTransactions.slice(-3);
console.log("Last 3 transactions:", lastThree);
console.log("Original array unchanged:", dailyTransactions);

// splice: remove the fraudID from the array (mutating)
if (fraudIndex !== -1) {
  dailyTransactions.splice(fraudIndex, 1);
  console.log(`Fraud ID ${fraudID} removed. Updated transactions:`, dailyTransactions);
}

// forEach: log each remaining safe transaction
dailyTransactions.forEach(id => {
  console.log(`Transaction ${id} cleared.`);
});
console.log();


// ============================================================
// Question 4: Bank Mergers & Data Cleanup
// ============================================================

console.log("=== Question 4: Bank Mergers & Data Cleanup ===");

// concat: merge two branch customer lists
const branchA = ["Alice", "Bob"];
const branchB = ["Charlie", "Diana"];
const allCustomers = branchA.concat(branchB);
console.log("All Customers:", allCustomers);

// flat: flatten nested customer data
const messyData = [["Eve", "Frank"], ["Grace"], ["Hank", "Ivy"]];
const flatCustomers = messyData.flat();
console.log("Flattened Data:", flatCustomers);

// sort + reverse: alphabetical Z-to-A
const sortedReversed = flatCustomers.slice().sort().reverse();
console.log("Sorted Z-to-A:", sortedReversed);

// join: welcome banner string
const welcomeBanner = allCustomers.join(" - ");
console.log("Welcome Banner:", welcomeBanner);

// fill: initialize 5 teller windows as "Closed"
const tellerWindows = new Array(5).fill("Closed");
console.log("Teller Windows:", tellerWindows);
console.log();


// ============================================================
// Question 5: Security & Reporting System
// ============================================================

console.log("=== Question 5: Security & Reporting System ===");

// Part A: Password Validation
function validateBankPassword(password) {
  // Must be at least 8 characters
  if (password.length < 8) {
    return "Access Denied";
  }

  // Must not contain the word "password" (case insensitive)
  if (password.toLowerCase().includes("password")) {
    return "Access Denied";
  }

  // Must contain at least one vowel
  if (!/[aeiou]/i.test(password)) {
    return "Access Denied";
  }

  return "Access Granted";
}

console.log("--- Password Validation ---");
console.log(validateBankPassword("short"));           // Denied: too short
console.log(validateBankPassword("password123"));     // Denied: contains "password"
console.log(validateBankPassword("BCDFGHJKLM"));      // Denied: no vowels
console.log(validateBankPassword("Secure#99"));       // Granted

// Part B: Yearly Report with Leap Year + FizzBuzz
function generateYearlyReport(startYear, endYear) {
  console.log(`\n--- Yearly Report: ${startYear} to ${endYear} ---`);

  for (let year = startYear; year <= endYear; year++) {
    // Leap year check: divisible by 4, except centuries unless divisible by 400
    const isLeapYear =
      (year % 4 === 0 && year % 100 !== 0) || year % 400 === 0;

    if (isLeapYear) {
      console.log(`Year ${year} is a special audit year.`);
    }

    // FizzBuzz: check divisible by 10 first (more specific), then by 5
    if (year % 10 === 0) {
      console.log(`${year} - Decade Anniversary`);
    } else if (year % 5 === 0) {
      console.log(`${year} - 5 Year Anniversary`);
    }
  }
}

generateYearlyReport(2000, 2030);

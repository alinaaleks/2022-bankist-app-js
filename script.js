'use strict';

//////////////////////////
// ---- ACCOUNTS DATA ----
/////////////////////////
// const account1 = {
//   owner: 'Jonas Schmedtmann',
//   movements: [200, 450, -400, 3000, -650, -130, 70, 1300],
//   interestRate: 1.2, // %
//   pin: 1111,
// };

// const account2 = {
//   owner: 'Jessica Davis',
//   movements: [5000, 3400, -150, -790, -3210, -1000, 8500, -30],
//   interestRate: 1.5,
//   pin: 2222,
// };

// const account3 = {
//   owner: 'Steven Thomas Williams',
//   movements: [200, -200, 340, -300, -20, 50, 400, -460],
//   interestRate: 0.7,
//   pin: 3333,
// };

// const account4 = {
//   owner: 'Sarah Smith',
//   movements: [430, 1000, 700, 50, 90],
//   interestRate: 1,
//   pin: 4444,
// };

// const accounts = [account1, account2, account3, account4];

const account1 = {
  owner: 'Jonas Schmedtmann',
  movements: [200, 455.23, -306.5, 25000, -642.21, -133.9, 79.97, 1300],
  interestRate: 1.2, // %
  pin: 1111,

  movementsDates: [
    '2020-11-18T21:31:17.178Z',
    '2020-12-23T07:42:02.383Z',
    '2021-01-28T09:15:04.904Z',
    '2022-04-01T10:17:24.185Z',
    '2022-05-08T14:11:59.604Z',
    '2022-06-04T17:01:17.194Z',
    '2022-06-05T23:36:17.929Z',
    '2022-06-06T10:51:36.790Z',
  ],
  currency: 'EUR',
  locale: 'pt-PT', // de-DE
};

const account2 = {
  owner: 'Jessica Davis',
  movements: [5000, 3400, -150, -790, -3210, -1000, 8500, -30],
  interestRate: 1.5,
  pin: 2222,

  movementsDates: [
    '2019-11-01T13:15:33.035Z',
    '2019-11-30T09:48:16.867Z',
    '2019-12-25T06:04:23.907Z',
    '2020-01-25T14:18:46.235Z',
    '2020-02-05T16:33:06.386Z',
    '2020-04-10T14:43:26.374Z',
    '2020-06-25T18:49:59.371Z',
    '2020-07-26T12:01:20.894Z',
  ],
  currency: 'USD',
  locale: 'en-US',
};

const accounts = [account1, account2];

///////////////////////////
// ---- HTML ELEMENTS ----
//////////////////////////
// ======>> Containers
const containerApp = document.querySelector('.app');
const containerMovements = document.querySelector('.movements');

// ======>> Labels
const labelWelcome = document.querySelector('.welcome');
const labelDate = document.querySelector('.date');
const labelBalance = document.querySelector('.balance__value');
const labelSumIn = document.querySelector('.summary__value--in');
const labelSumOut = document.querySelector('.summary__value--out');
const labelSumInterest = document.querySelector('.summary__value--interest');
const labelTimer = document.querySelector('.timer');

// ======>> Buttons
const btnLogin = document.querySelector('.login__btn');
const btnTransfer = document.querySelector('.form__btn--transfer');
const btnLoan = document.querySelector('.form__btn--loan');
const btnClose = document.querySelector('.form__btn--close');
const btnSort = document.querySelector('.btn--sort');

// ======>> Input fields
const inputLoginUsername = document.querySelector('.login__input--user');
const inputLoginPin = document.querySelector('.login__input--pin');
const inputTransferTo = document.querySelector('.form__input--to');
const inputTransferAmount = document.querySelector('.form__input--amount');
const inputLoanAmount = document.querySelector('.form__input--loan-amount');
const inputCloseUsername = document.querySelector('.form__input--user');
const inputClosePin = document.querySelector('.form__input--pin');

// ========================= BUILDING APP =========================
// ========================= FUNCTIONS =========================
/////////////////////////////
// ---- CREATE USERNAMES ----
/////////////////////////////
const createUsernames = function(accs) { // recieve array of accounts (objects)
  // ==> Create usernames and create new property in accounts
  accs.forEach(function(acc) { // take each account
    acc.username = acc.owner // and add new username property
    .toLowerCase()
    .split(' ') // get array with words from a string
    .map(word => word[0]) // take only first letter to new array
    .join(''); // make string of an array
  });
};
createUsernames(accounts);
console.log(accounts);

///////////////////////////////////
// ---- FORMAT MOVEMENTS' DATE ----
///////////////////////////////////
const formatMovementDate = function(date, locale) {
  // ==> Calculate number of days passed between days
  const calcDaysPassed = (date1, date2) => 
    Math.round(Math.abs(date2 - date1) / (1000 * 60 * 60 * 24));
    
  // ==> Calculate number of dates between NOW and operation
  const daysPassed = calcDaysPassed(new Date(), date);
  console.log(daysPassed);

  // ==> Print days passed (<= a week) or date of operation (localized)
  if(daysPassed === 0) return 'today';
  if(daysPassed === 1) return 'yesterday';
  if(daysPassed <= 7) return `${daysPassed} days ago`;
  
  // if nothing from the above is executed:
  // const day = `${date.getDate()}`.padStart(2, 0);
  // const month = `${date.getMonth() + 1}`.padStart(2, 0);
  // const year = date.getFullYear();
  // return `${day}/${month}/${year}`;
  return new Intl.DateTimeFormat(locale).format(date); // no options because no need of hours and minutes, just the date
};

///////////////////////////////////
// ---- FORMAT MOVEMENTS' NUMBER AND CURRENCY ----
///////////////////////////////////
const formatCur = function(value, locale, currency) {
  return new Intl.NumberFormat(locale, {
    style: 'currency',
    currency: currency,
  }).format(value);
};

//////////////////////////////
// ---- DISPLAY MOVEMENTS ----
//////////////////////////////
// INSTEAD OF WORKING WITH GLOBAL VARIABLES BETTER PRACTICE IS TO PASS VARIABLES THROUGH FUNCTION PARAMETERS
const displayMovements = function(acc, sort = false) {
  // ==> Empty container (of existing prewritten operations)
  // inner HTML similar to textContent, but textContent returns text itself while html returns everything, including html
  containerMovements.innerHTML = '';
  
  // Sort operations
  // it looks like ascending order here, but operations go from bottom to top, so we use ascending to display as descending
  const movs = sort ? acc.movements.slice().sort((a, b) => a - b) : acc.movements;

  movs.forEach(function(mov, i) {
    // ==> Define type of operation
    const type = mov > 0 ? 'deposit' : 'withdrawal';

    // ==> Display the date of operation
    // looping over 2 arrays at the same time
    const date = new Date(acc.movementsDates[i]);
    const displayDate = formatMovementDate(date, acc.locale);

    // ==> Display movements in user's currency and locale
    const formattedMov = formatCur(mov, acc.locale, acc.currency);
    
    // ==> Insert new html line with ccurrent operation
    const html = `
      <div class="movements__row">
      <div class="movements__type movements__type--${type}">${i + 1} ${type}</div>
      <div class="movements__date">${displayDate}</div>
      <div class="movements__value">${formattedMov}</div>
      </div>`;
    
    // 1st - visualization
    // afterbegin - new child el is added on top of previous one, right after the begining of parent el
    // beforeend adds new element after the previous one, at the end of contained
    // 2nd - string we want to insert
    containerMovements.insertAdjacentHTML('afterbegin', html);

  })
};

////////////////////////////////////////////////
// ---- CALCULATE AND DISPLAY TOTAL BALANCE ----
////////////////////////////////////////////////
const calcDisplayBalance = function(acc) {
  // ==> Calculate balance & Create property in the account with balance
  acc.balance = acc.movements.reduce((acc, mov) => acc + mov, 0);

  // ==> Display total balance in user's currency
  labelBalance.textContent = formatCur(acc.balance, acc.locale, acc.currency);
};

////////////////////////////////////////////
// ---- CALCULATE AND DISPLAY SUMMARIES ----
////////////////////////////////////////////
const calcDisplaySummary = function(acc) {
  // ==> Calculate Income summary
  const incomes = acc.movements
    .filter(mov => mov > 0)
    .reduce((acc, deposit) => acc + deposit, 0);

  // ==> Display Income summary in user's currency
  labelSumIn.textContent = formatCur(incomes, acc.locale, acc.currency);

  // ==> Calculate Outcome summary
  const out = acc.movements
    .filter(mov => mov < 0)
    .reduce((acc, withdrawal) => acc + withdrawal, 0);

  // ==> Display Outcome summary in user's currency
  labelSumOut.textContent = formatCur(Math.abs(out), acc.locale, acc.currency);

  // ==> Calculate Interests summary
  // interest goes each time when account deposits and if interest at leat 1 euro
  const interest = acc.movements
    .filter(mov => mov > 0) // filter deposits
    .map(deposit => deposit * acc.interestRate / 100) // calculate interests from them
    .filter(int => int >= 1) // exclude interest < 1
    .reduce((acc, int) => acc + int, 0); // sum it up

  // ==> Display Imterests summary in user's currency
  labelSumInterest.textContent = formatCur(interest, acc.locale, acc.currency);
};

////////////////////////////////////////////////////////////
// ---- UPDATE UI (MOVEMENTS, SUMMARIES, TOTAL BALANCE) ----
////////////////////////////////////////////////////////////
const updateUI = function(acc) {
  // ==> Display movements
  displayMovements(acc);
  
  // ==> Display balance
  calcDisplayBalance(acc);
  
  // ==> Display summary
  calcDisplaySummary(acc);
};

let timer;
//////////////////////////
// ---- LOGOUT TIMER ----
//////////////////////////
const startLogoutTimer = function() {
  // ==> Set the time to 10 minutes
  let time = 600;

  // ==> Timer functionality
  // fn is stored here, so then it could be called immediately, not after 1s
  const tick = function() {
    const min = String(Math.trunc(time / 60)).padStart(2, 0);
    const sec = String(time % 60).padStart(2, 0);
    // In each call, print remaining time to UI
    labelTimer.textContent = `${min}:${sec}`;
    
    // ==> When timer expires (time = 0) stop timer and log out user
    if(time === 0) {
      // ==> Stop timer
      clearInterval(timer);
      
      // ==> Logout user (change welcome message & hide UI)
      labelWelcome.textContent = `Log in to get started`;
      containerApp.style.opacity = 0;
    };

    // Decrease 1s
    time--; // (should be after if statement so it would reach 0)
  };

  // ==> Call the timer every second
  tick(); // called for the 1st time
  timer = setInterval(tick, 1000); // and then after 1s and so on
  
  // IMPortant: to clear the timer (use clearinterval fn) we need timer variable
  return timer;
};







// ========================= EVENT HANDLERS =========================
////////////////////////////////
// ---- LOGIN FUNCTIONALITY ----
////////////////////////////////
// this current account points exaclty on one of the objects (accounts) declared at data
// because we will need info about the user later using other functions - we declare variable in global scope
let currentAccount;

// by default btn in form when is clicked - page reloads
// in forms automatically if inpul field is active and press ENTER - it behaves as if btn has been clicked
// SO BOTH OF THESE THINGS WILL TRIGGER CLICK EVENT
btnLogin.addEventListener('click', function(e) {
  e.preventDefault(); // prevent form from submitting
  
  // ==> Find account which is logged in (by username)
  currentAccount = accounts.find(acc => acc.username === inputLoginUsername.value);
  console.log(currentAccount);

  // ==> Check PIN
  // if current account exists - then property pin will be read and checked if its correct
  // input value is always a string
  if(currentAccount?.pin === +inputLoginPin.value) {
    // if PIN is correct (==> LOG IN):

    // ==> Clear input fields
    // assignment operator works from right to left, so both fields will be assigned to empty string
    inputLoginUsername.value = inputLoginPin.value = '';
    // field loses its focus (no cursor blinking)
    inputLoginPin.blur();

    // ==> Display UI
    containerApp.style.opacity = 1;

    // ==> Display welcome message
    labelWelcome.textContent = `Welcome back, ${currentAccount.owner.split(' ')[0]}`;

    // ==> Set current date and time (localized)
    const now = new Date();
    const options = {
      hour: 'numeric',
      minute: 'numeric',
      day: 'numeric',
      month: 'numeric', // long = month as a word // 2-digit - with 0
      year: 'numeric', // or 2-digit
      // weekday: 'long', // also short, narrow
    };
    // const locale = navigator.language; // get language from user's browser
    // console.log(locale);

    labelDate.textContent = new Intl.DateTimeFormat(currentAccount.locale, options).format(now);

    // ==> Set logout timer
    if(timer) clearInterval(timer); // clear if it's already running
    timer = startLogoutTimer();

    // ==> Update UI (movements, summaries, total balance)
    updateUI(currentAccount);
  };
});

////////////////////////////
// ---- TRANSFER MONEY ----
///////////////////////////
btnTransfer.addEventListener('click', function(e) {
  e.preventDefault();

  const amount = +inputTransferAmount.value;

  // ==> Find account to receive
  const receiverAcc = accounts.find(acc => acc.username === inputTransferTo.value);

  // ==> Clear input fields
  inputTransferTo.value = inputTransferAmount.value = '';
  inputTransferAmount.blur();

  // ==> Check conditions for transfer:
  if(
    amount > 0 && // is positive
    receiverAcc && // account exists
    currentAccount.balance >= amount && // user has enough money
    receiverAcc?.username !== currentAccount.username
    ) { // cannot transfer to self

      // ==> Add (-) operation to current account WITH CURRENT DATE
      currentAccount.movements.push(-amount);
      currentAccount.movementsDates.push(new Date().toISOString());

      // ==> Add (=) operation to receiver account WITH CURRENT DATE
      receiverAcc.movements.push(amount);
      receiverAcc.movementsDates.push(new Date().toISOString());

      // ==> Update UI
      updateUI(currentAccount);

      // Reset timer
      clearInterval(timer);
      timer = startLogoutTimer();
    };
});

///////////////////////////
// ---- REQUEST LOAN ----
//////////////////////////
// only grants a loan if at least 1 deposit with at least 10% of requested loan ammount
btnLoan.addEventListener('click', function(e) {
  e.preventDefault();

  const amount = Math.floor(inputLoanAmount.value);

  // ==> Check conditions for getting loan:
  if(amount > 0 && // positive value
    currentAccount.movements.some(mov => mov >= amount * 0.1) // any deposit >= 10% of loan
    ) {
      // ==> Set timer to simulate time making 'decision'
      setTimeout(function() {

        // ==> Add (+) operation to current account WITH CURRENT DATE
        currentAccount.movements.push(amount);
        currentAccount.movementsDates.push(new Date().toISOString());

        // ==> Update UI
        updateUI(currentAccount);

      }, 2500);
    };
    
  // Reset timer
  clearInterval(timer);
  timer = startLogoutTimer();

    // ==> Clear input fields
  inputLoanAmount.value = '';
  inputLoanAmount.blur();
});

///////////////////////////
// ---- CLOSE ACCOUNT ----
//////////////////////////
btnClose.addEventListener('click', function(e) {
  e.preventDefault();

  // ==> Check conditions for deleting:
  if(
    inputCloseUsername.value === currentAccount.username && // the same username as current user
    +inputClosePin.value === currentAccount.pin // the same pin
    ) {
      // ==> Find index user in array of accounts
      const index = accounts.findIndex(acc => acc.username === currentAccount.username);
      console.log(index);
      
      // ==> Delete current account
      accounts.splice(index, 1); // splice changes initial array
      
      // ==> Hide UI
      containerApp.style.opacity = 0;
    };

  // ==> Clear input fields
  inputCloseUsername.value = inputClosePin.value = '';
  inputClosePin.blur();
});

///////////////////////////
// ---- SORT MOVEMENTS ----
///////////////////////////
// ==> Monitor state of sorting. At the beginning is not sorted
let sortedState = false;

btnSort.addEventListener('click', function(e) {
  e.preventDefault();

  // ==> Sort (if is not sorted (sortedState = false))
  displayMovements(currentAccount, !sortedState);

  // ==> Change sorting state
  sortedState = !sortedState;
});


///////////////////////////////////
// ---- FAKE ALWAYS LOGGED IN ----
///////////////////////////////////
/*
currentAccount = account1;
updateUI(currentAccount);
containerApp.style.opacity = 1;
*/
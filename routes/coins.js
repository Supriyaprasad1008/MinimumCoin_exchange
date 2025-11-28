const express = require('express');
const router = express.Router();
const auth = require('../middleware/auth');


// Helper: greedy
function greedyChange(amount, coins){
coins = coins.slice().sort((a,b)=>b-a);
const result = [];
for(const c of coins){
while(amount >= c){
amount -= c; result.push(c);
}
}
return { coins: result, count: result.length, remainder: amount };
}


// Helper: DP (minimum coins)
function dpChange(amount, coins){
const max = amount + 1;
const dp = new Array(amount+1).fill(max);
const choice = new Array(amount+1).fill(-1);
dp[0] = 0;
for(let i=1;i<=amount;i++){
for(const c of coins){
if(c <= i && dp[i-c] + 1 < dp[i]){
dp[i] = dp[i-c] + 1;
choice[i] = c;
}
}
}
if(dp[amount] === max) return { coins: [], count: 0, possible: false };
const res = [];
let cur = amount;
while(cur > 0){ res.push(choice[cur]); cur -= choice[cur]; }
return { coins: res, count: res.length, possible: true };
}


// POST /api/compute
router.post('/', auth, (req, res) =>{
const { amount, coins, algorithm } = req.body;
const parsedCoins = Array.isArray(coins) ? coins.map(Number).filter(c=>c>0) : [50,20,10,5,2,1];
const amt = parseInt(amount, 10);
if(isNaN(amt) || amt < 0) return res.status(400).json({ message: 'invalid amount' });


if(algorithm === 'dp'){
const t0 = Date.now();
const out = dpChange(amt, parsedCoins);
const t1 = Date.now();
return res.json({ algorithm: 'dp', timeMs: t1-t0, ...out });
} else {
const t0 = Date.now();
const out = greedyChange(amt, parsedCoins);
const t1 = Date.now();
return res.json({ algorithm: 'greedy', timeMs: t1-t0, ...out });
}
});


module.exports = router;
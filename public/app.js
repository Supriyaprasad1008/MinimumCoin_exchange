const api = (path, method='POST', body) => fetch('/api/'+path, {
method, headers: { 'Content-Type': 'application/json', Authorization: localStorage.getItem('token') ? 'Bearer ' + localStorage.getItem('token') : '' },
body: JSON.stringify(body)
}).then(r => r.json());


// auth handlers
document.getElementById('register').onclick = async ()=>{
const name = document.getElementById('name').value;
const email = document.getElementById('email').value;
const password = document.getElementById('password').value;
const res = await api('auth/register', 'POST', { name, email, password });
alert(res.message || res.error || JSON.stringify(res));
};


document.getElementById('login').onclick = async ()=>{
const email = document.getElementById('email').value;
const password = document.getElementById('password').value;
const res = await api('auth/login', 'POST', { email, password });
if(res.token){ localStorage.setItem('token', res.token); document.getElementById('welcome').innerText = 'Hi ' + res.name; document.getElementById('auth').style.display='none'; document.getElementById('app').style.display='block'; }
else alert(res.message || JSON.stringify(res));
};


// compute
document.getElementById('compute').onclick = async ()=>{
const amount = document.getElementById('amount').value;
const denoms = document.getElementById('denoms').value.split(',').map(s=>parseInt(s.trim())).filter(Boolean);
const alg = document.querySelector('input[name="alg"]:checked').value;
const res = await api('compute', 'POST', { amount, coins: denoms.length? denoms : undefined, algorithm: alg });
document.getElementById('out').innerText = JSON.stringify(res, null, 2);
};


document.getElementById('logout').onclick = ()=>{ localStorage.removeItem('token'); location.reload(); };
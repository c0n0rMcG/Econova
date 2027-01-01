// Accounts (Firebase Auth) and syncing (Firestore, one document per user), plus the sign-up dialog.
(function(){
const CFG=window.ECON_FIREBASE,ST=ECON_STORE,V='13.5.1',$=s=>document.querySelector(s);
let auth,db,A,F,unsub,pending={},timer,joining=false;
const changed=()=>document.dispatchEvent(new CustomEvent('econ:data'));
const acct=window.ECON_ACCOUNT={enabled:!!CFG,ready:!CFG,failed:false,user:null,status:'',open,rename,signOut};

async function start(){
 const base=`https://www.gstatic.com/firebasejs/${V}/firebase-`;
 const [app,a,f]=await Promise.all(['app','auth','firestore'].map(n=>import(base+n+'.js')));A=a;F=f;
 const ap=app.initializeApp(CFG);auth=A.getAuth(ap);db=F.getFirestore(ap);
 if(CFG.emulator){A.connectAuthEmulator(auth,'http://127.0.0.1:9099',{disableWarnings:true});F.connectFirestoreEmulator(db,'127.0.0.1',8080)}
 A.onAuthStateChanged(auth,u=>{
  acct.ready=true;acct.user=u;if(unsub){unsub();unsub=null}
  if(u){
   ST.claim(u.uid);if(!joining&&$('#auth').open)$('#auth').close();
   unsub=F.onSnapshot(F.doc(db,'users',u.uid),snap=>{
    if(snap.metadata.fromCache&&!snap.exists())return;
    const ahead=ST.merge((snap.data()||{}).data||{});// only a server snapshot can show what the account is really missing
    if(!snap.metadata.fromCache&&Object.keys(ahead).length)queue(ahead);
    acct.status='';changed()},()=>{acct.status='Syncing is not working. Your changes are saved on this device.';changed()});
  }else if(ST.owner())ST.clear(); // signed out elsewhere: do not leave one person's data for the next
  changed();
  if(!u&&!dismissed())open('signup');
 });
}
function queue(ch){Object.assign(pending,ch);clearTimeout(timer);timer=setTimeout(flush,400)}
function flush(){clearTimeout(timer);const u=acct.user,data=pending;if(!u||!Object.keys(data).length)return Promise.resolve();pending={};
 return F.setDoc(F.doc(db,'users',u.uid),{data},{merge:true}).catch(e=>{pending=Object.assign(data,pending);throw e})}
ST.onChange(ch=>{if(acct.user)queue(ch);changed()});
addEventListener('pagehide',()=>{flush().catch(()=>{})});

async function rename(name){name=name.trim().slice(0,40);if(!name)throw Error('empty');await A.updateProfile(auth.currentUser,{displayName:name});return name}

async function signOut(){
 // wait until the account has the latest changes before clearing this device
 const saved=await Promise.race([flush().then(()=>F.waitForPendingWrites(db)).then(()=>true,()=>false),new Promise(r=>setTimeout(r,5000,false))]);
 if(!saved){acct.status='Could not save your latest changes, so you are still signed in. Check your connection and try again.';changed();return}
 await A.signOut(auth);ST.clear();try{localStorage.setItem('econA.guest','1')}catch(e){}changed()
}

const dismissed=()=>{try{return localStorage.getItem('econA.guest')=='1'}catch(e){return false}};
const dismiss=()=>{try{localStorage.setItem('econA.guest','1')}catch(e){}};
const ERR={'auth/email-already-in-use':'That email already has an account. Sign in instead.','auth/invalid-email':'That email address does not look right.',
 'auth/weak-password':'Use a password of at least 6 characters.','auth/invalid-credential':'That email and password do not match.','auth/user-not-found':'That email and password do not match.','auth/wrong-password':'That email and password do not match.',
 'auth/too-many-requests':'Too many attempts. Wait a few minutes and try again.','auth/network-request-failed':'No connection. Check your internet and try again.'};
const say=(t,ok)=>{const m=$('#authmsg');m.textContent=t;m.className=ok?'ok':'bad'};
let draft={};
function show(view){
 const f=$('#authform'),step2=view=='name',inn=view=='signin';f.dataset.view=view;say('');
 $('#authtitle').textContent=step2?'What should we call you?':inn?'Welcome back':'Create your Econova account';
 $('#authstep').textContent=step2?'Step 2 of 2':inn?'Sign in to pick up where you left off':'Step 1 of 2: your revision follows you to any device';
 $('#fcred').hidden=step2;$('#fname').hidden=!step2;
 f.email.required=f.password.required=!step2;f.first.required=step2;
 f.password.autocomplete=inn?'current-password':'new-password';
 $('#authgo').textContent=step2?'Create account':inn?'Sign in':'Continue';
 $('#authswap').textContent=inn?'New here? Create an account':step2?'Back':'Already have an account? Sign in';
 $('#authforgot').hidden=!inn;
 (step2?f.first:f.email).focus();
}
function open(view){const d=$('#auth');if(!acct.enabled||!auth)return;if(!d.open)d.showModal();show(view)}
document.addEventListener('DOMContentLoaded',()=>{
 const d=$('#auth'),f=$('#authform');
 d.addEventListener('close',()=>{if(!acct.user)dismiss();f.reset()});
 $('#authguest').onclick=()=>d.close();
 $('#authswap').onclick=()=>show(f.dataset.view=='signup'?'signin':'signup');
 $('#authforgot').onclick=async()=>{const email=f.email.value.trim();if(!email)return say('Type your email above first.');
  try{await A.sendPasswordResetEmail(auth,email);say('If that email has an account, a reset link is on its way.',true)}catch(e){say(ERR[e.code]||'That did not work. Try again.')}};
 f.onsubmit=async e=>{e.preventDefault();const view=f.dataset.view,go=$('#authgo');
  if(view=='signup'){draft={email:f.email.value.trim(),password:f.password.value};return show('name')}
  if(view=='name'&&!f.first.value.trim())return say('Type a name.');
  go.disabled=true;
  try{
   if(view=='signin')await A.signInWithEmailAndPassword(auth,f.email.value.trim(),f.password.value);
   else{joining=true;const c=await A.createUserWithEmailAndPassword(auth,draft.email,draft.password);await A.updateProfile(c.user,{displayName:f.first.value.trim().slice(0,40)});draft={}}
   d.close();changed();
  }catch(err){if(view=='name')show('signup'),f.email.value=draft.email||'';say(ERR[err.code]||'Something went wrong. Try again.')}
  finally{go.disabled=false;joining=false}
 };
 if(CFG)start().catch(()=>{acct.ready=true;acct.failed=true;changed()});
});
})();

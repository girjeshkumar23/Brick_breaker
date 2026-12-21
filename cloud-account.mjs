
const SDK = "https://www.gstatic.com/firebasejs/13.5.1/";
export async function connectGoogle(config) {
  for (const key of ["apiKey","authDomain","projectId","appId"]) {
    if (typeof config?.[key] !== "string" || !config[key].trim()) throw Error("Firebase Web App config is incomplete.");
  }
  const [appSdk, a, f] = await Promise.all([
    import(SDK+"firebase-app.js"), import(SDK+"firebase-auth.js"), import(SDK+"firebase-firestore.js")
  ]);
  const app = appSdk.getApps().find(item => item.name === "brick-breaker") || appSdk.initializeApp(config,"brick-breaker");
  const auth = a.getAuth(app);
  await a.setPersistence(auth,a.browserSessionPersistence);
  await auth.authStateReady();
  const db=f.getFirestore(app);
  const userRef=uid=>f.doc(db,"brickPlayers",uid);
  const scoreRef=uid=>f.doc(db,"brickLeaderboard",uid);
  const view=(doc,uid)=>doc.exists()?{uid,name:doc.data().name,progress:doc.data().progress,rev:doc.data().rev,renameCards:doc.data().renameCards ?? 0}:null;
  const requireUser=(uid)=>{
    if (auth.currentUser?.uid!==uid) throw Error("Sign in again before syncing this profile.");
  };
  return {
    current:()=>auth.currentUser,
    async signIn(){
      const provider=new a.GoogleAuthProvider();
      provider.setCustomParameters({prompt:"select_account"});
      return (await a.signInWithPopup(auth,provider)).user;
    },
    signOut:()=>a.signOut(auth),
    async read(uid){ requireUser(uid); return view(await f.getDocFromServer(userRef(uid)),uid); },
    async create(uid,name){
      requireUser(uid);
      const ref=userRef(uid);
      return f.runTransaction(db,async tx=>{
        const existing=view(await tx.get(ref),uid);
        if(existing) return existing;
        const data={name,progress:"{}",rev:0};
        tx.set(ref,data); return {uid,...data};
      });
    },
    watchLeaderboard(onRows,onError){
      if (!auth.currentUser) throw Error("Sign in to view the online leaderboard.");
      const top=f.query(f.collection(db,"brickLeaderboard"),f.orderBy("rankValue","desc"),f.limit(20));
      return f.onSnapshot(top,{includeMetadataChanges:true},snap=>{
        onRows(snap.docs.map(doc=>({uid:doc.id,name:doc.data().name,score:doc.data().score,
          level:doc.data().level})),snap.metadata.fromCache);
      },onError);
    },
    async publishBest(uid,name,score,level) {
      requireUser(uid);
      if(!Number.isSafeInteger(score) || score<1 || score>999999999 ||
         !Number.isSafeInteger(level) || level<1 || level>999999) return null;
      const ref=scoreRef(uid);
      return f.runTransaction(db,async tx=>{
        const old=await tx.get(ref);
        const rankValue=score*1000000+level;
        if(old.exists()&&old.data().rankValue>=rankValue) {
          const {name,score,level}=old.data();
          return {uid,name,score,level};
        }
        tx.set(ref,{name,score,level,rankValue});
        return {uid,name,score,level};
      });
    },
    async exchangeNameCard(uid,rev,progress,newName,change) {
      requireUser(uid);
      if (progress.length>100000 || (change!==1&&change!==-1)) throw Error("Invalid card update.");
      const ref=userRef(uid), rankRef=scoreRef(uid);
      return f.runTransaction(db,async tx=>{
        const existing=view(await tx.get(ref),uid);
        if(!existing||existing.rev!==rev) throw Error("A newer cloud save exists.");
        const renameCards=existing.renameCards+change;
        const name=newName ?? existing.name;
        if (renameCards<0 || renameCards>1 || (change===-1 && name===existing.name)) throw Error("Card unavailable.");
        const old=change===-1 ? await tx.get(rankRef) : null;
        let row=null;
        tx.update(ref,{name,progress,rev:rev+1,renameCards});
        if (old?.exists()) {
          tx.update(rankRef,{name});
          const {score,level}=old.data();
          row={uid,name,score,level};
        }
        return {name,rev:rev+1,renameCards,row};
      });
    },
    async save(uid,rev,progress){
      requireUser(uid);
      if (progress.length>100000) throw Error("This save is too large to sync.");
      const ref=userRef(uid);
      return f.runTransaction(db,async tx=>{
        const existing=view(await tx.get(ref),uid);
        if(!existing||existing.rev!==rev){
          const error=Error("A newer cloud save exists.");
          error.code="brick/conflict";
          throw error;
        }
        tx.update(ref,{progress,rev:rev+1});
        return rev+1;
      });
    }
  };
}

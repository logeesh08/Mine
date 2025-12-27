self.addEventListener('install',()=>self.skipWaiting());
self.addEventListener('activate',()=>self.clients.claim());

setInterval(()=>{
  const now=new Date();
  if(now.getHours()===9 && now.getMinutes()===0){
    self.registration.showNotification("Good Morning Apshara 🌅",{
      body:"Open the app to read today’s love message 💖",
      icon:"background.jpg"
    });
  }
},60000);
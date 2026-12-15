// CUSTOMISE THIS FILE: change wedding date and WhatsApp number before publishing.
const weddingDate = new Date("2027-02-14T18:00:00");
const whatsappNumber = "919876543210"; // Replace with the couple's WhatsApp number, country code first.
function updateCountdown(){
 const now=new Date(); let diff=Math.max(0,weddingDate-now);
 const units={days:86400000,hours:3600000,minutes:60000,seconds:1000};
 for(const [id,unit] of Object.entries(units)){document.getElementById(id).textContent=Math.floor(diff/unit);diff%=unit;}
}
updateCountdown();setInterval(updateCountdown,1000);
document.getElementById("rsvpForm").addEventListener("submit",function(e){
 e.preventDefault();
 const name=document.getElementById("guestName").value.trim();
 const guests=document.getElementById("guestCount").value;
 const attendance=document.getElementById("attendance").value;
 const message=document.getElementById("message").value.trim();
 const text=`Wedding RSVP%0AName: ${encodeURIComponent(name)}%0AGuests: ${encodeURIComponent(guests)}%0AResponse: ${encodeURIComponent(attendance)}%0AMessage: ${encodeURIComponent(message)}`;
 window.open(`https://wa.me/${whatsappNumber}?text=${text}`,"_blank","noopener");
});

document.querySelectorAll('.tile').forEach(button=>{
  button.addEventListener('click',()=>{
    document.querySelectorAll('.panel').forEach(panel=>panel.classList.add('hidden'));
    const target=document.getElementById(button.dataset.target);
    if(target){target.classList.remove('hidden');target.scrollIntoView({behavior:'smooth',block:'start'});}
  });
});
document.getElementById('donateInfo').addEventListener('click',()=>{
  alert('কমিটির অনুমোদিত যোগাযোগ নম্বর ও অনুদানের পদ্ধতি যুক্ত হলে এখানে দেখানো হবে।');
});
if ('serviceWorker' in navigator) {
  window.addEventListener('load',()=>navigator.serviceWorker.register('./sw.js').catch(()=>{}));
}

let talking = document.querySelector('.talking-ai');
let next = document.querySelector('.next'); 
let text = ["Hello, I am MiOr, your personal AI assistant, how can i assist you?.  for  motivation click next button"];

// talking.addEventListener('click', () => {
text.forEach((s,i)=> {
    setTimeout(() => {
      const speech = new SpeechSynthesisUtterance(s);
speech.lang = 'en-US';
speech.rate = 0.9;
speech.pitch = 1.1;

speech.onstart = () => {
    function animate() {
        if(!speechSynthesis.speaking) {
            talking.style.transform = 'scale(1)';
            return;
        }

        const scale =  1 + Math.random() * 0.3;
        talking.style.transform = `scale(${scale})`;

        requestAnimationFrame(animate);
           

    }
    animate()

}
speech.onend = () => {
     next.style.opacity = '1';
}
    speechSynthesis.speak(speech);
    
   
})
 

})

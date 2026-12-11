const LETTER=`Shivi,

Okay, so I’m not great at this part. You know I’d usually make a joke and move on, but you deserve the real version, so bear with me. And also don't mind the excessive use of english cs tht's the only language i can express myself in. Also it's a bit too long i would love if you read the whole part but if not it's fine ik u got other stuff to do too.

I still remember the day we met for the first time, thanks to Richa Narway. I know ki ab vo vaala bond vo baat nhi rhi but I still care for you the same and I hope you too. WE WILL SORT THINGS OUT ONE DAY.

Anyways, it's not the time for this. 

You're still and always will be the most chaotic, annoying, caring sister EVERRRR.. Just so you know I would always care for you and I'll do anything and I mean ANYTHING to protect you and our bond. 

You've taught me so much and I am always grateful for it. All those things you did for me, the things you taught me, the things you said to me, the things you made me realize, the things you made me feel, the things you made me understand, the things you made me think about, the things you made me do, the things you made me see, the things you made me hear. I am grateful for all of it.

I don't have much to say but i would say this that i will always give you the love, the care, you always deserved you ungrateful potato. 

I bet he couldn't have done anything like this :). But don't worry, if he won't, I will.

Stay the same, we'll eventually fix things one day i promise. Enjoy your day, focus on the things which actually matter. This is an imporatant year, I understand. Focus on your studies and get Good Marks.

And before ending this i want to say something, hope you don't mind me saying this,

I was about to block you and disappear from your life,
Not because I hate you, but because caring for you, thinking about you hurts now.
Remembered the day I promised you, i'll always be one text away if you ever need me.
So, instead of cutting you off, I just took a deep breath and broke my own heart a little more, because no matter how much you hurt me, I still can't be the one to turn my back on you. I still care for you and I always will.
I know i haven't been the same person you knew since the day I expressed what I was thinking to you, but I hope you can understand that I was trying to protect myself from the pain of losing you. Because even though I know that our bond has changed, I still tell everyone that you are my "hg", "twin", "sister" and "best friend". You mattered the most to me, always will, and that will never change. I know that you have your own life to live, you have your own priorities, your own people who matter to you, who are important to you. But I also know that I can't keep holding on to something that is no longer "mine".
So, with a heavy heart, I'll let you go, not because I want to, but because I know I can no longer ask you to stay.
This doesn't mean that i don't care for you, or that I don't love you, or that we will never talk. It just means that we or "I" personally will never be the same again. Atleast, till you approach me and we talk about it. I know you will, but I just want to say this, I will always be there for you, no matter what. I will always care for you, no matter what. I will always love you, no matter what. And I will always be your annoying brother, no matter what.
And now when I am at the end of this, I want to say this, I am sorry if I ever said anything wrong or did anything wrong to you. I never wanted to and I never will. I don't know if we'll be in touch from next year but either way i want a promise from you, you will always chase your dreams which you used to tell me about, you will always be happy and you will always be the same chaotic, annoying, caring girl I once knew. And please whatever happened between us, I don't want you to do the same with anyone else, I don't want you to hurt anyone else the way you hurt me. And you exactly know who I mean by anyone else. Because I know that no one can suffer the way I did, and I don't want anyone else to go through that. I know you will never do that, but I just wanted to say this. 

Promise me if I don't win my mental battle, you'll remember me for who I was, and not for what I became. 

btw I noticed when you were having good time with your friends but looked tired and bored with me :)

12/12 was a good day for the world, whether it noticed or not. 

Once again,

Happy birthday you ungrateful potato <3. 
For the best sister by her annoying brother,
Enjoy your day.
Om.
`;
document.addEventListener('DOMContentLoaded',()=>{
    const t=document.getElementById('intro-text'),b=document.getElementById('open-btn');
setTimeout(()=>t.classList.add('show'),600);setTimeout(()=>b.hidden=false,4200);
b.onclick=()=>{startMusic();go(1)}; // music begins on the birthday screen
});
window.onScreen=id=>{
if(id==='birthday'){document.querySelector('.hbd').classList.add('go');setTimeout(()=>document.querySelector('#birthday .next').hidden=false,5200)}
if(id==='letter'){const n=document.querySelector('#letter .next');typewriter(document.getElementById('letter-text'),LETTER,45,()=>n.hidden=false)}};
export function showResults(collectedEggs) {
    const analyzingState = document.getElementById('analyzing-state');
    const finalResults = document.getElementById('final-results');
    const specialMessage = document.getElementById('special-message');
    const typeEl = document.getElementById('personality-type');
    const predEl = document.getElementById('prediction-text');
    const msgEl = document.getElementById('easter-message');
    const crackingEgg = document.getElementById('cracking-egg');

    // Determine dominant egg type
    const types = ['pink', 'red', 'green', 'rainbow'];
    let dominant = 'pink';
    let max = -1;
    
    types.forEach(type => {
        if (collectedEggs[type] > max) {
            max = collectedEggs[type];
            dominant = type;
        }
    });
    
    if (max === 0) dominant = 'none';

    const fates = {
        pink: {
            title: "You are the 🌸 Soft Soul",
            prediction: "A moment of deep peace and warmth is coming your way.",
            message: "Keep spreading kindness; it's your superpower! ✨"
        },
        red: {
            title: "You are the 🔥 Bold Explorer",
            prediction: "You are about to stumble into an exciting new adventure.",
            message: "Take the risk. You are ready for what's next! 🚀"
        },
        green: {
            title: "You are the 🌿 Calm Spirit",
            prediction: "A period of growth and harmony is approaching.",
            message: "Stay rooted. Good things take time to bloom. 🌼"
        },
        rainbow: {
            title: "You are the 🌈 Wild Card",
            prediction: "Something wildly unexpected will change your routine in a good way.",
            message: "Trust the chaos. It's leading you somewhere beautiful ✨"
        },
        none: {
            title: "You are the 👻 Ghost Hopper",
            prediction: "You gracefully avoided all responsibilities.",
            message: "Try catching some eggs next time! 👀"
        }
    };

    const result = fates[dominant];
    
    // Simulate analyzing timer & crack animation
    setTimeout(() => {
        crackingEgg.classList.add('cracked');
        crackingEgg.textContent = '🐣';
    }, 1500);

    setTimeout(() => {
        analyzingState.className = 'state-hidden';
        finalResults.className = 'state-active';
        
        if (collectedEggs.golden > 0) {
            specialMessage.classList.remove('hidden');
        }
        
        typeEl.textContent = result.title;
        predEl.textContent = result.prediction;
        msgEl.textContent = `"${result.message}"`;
        
    }, 3000);
}

(function() {
    'use strict';
    
    function isMobile() {
        return /Android|webOS|iPhone|iPad|iPod|BlackBerry|IEMobile|Opera Mini/i.test(navigator.userAgent);
    }
    
    if (!isMobile()) return;
    
    var button = document.createElement('button');
    button.id = 'fullscreen-btn';
    button.innerHTML = '⛶';
    button.style.cssText = `
        position: fixed;
        bottom: 20px;
        left: 20px;
        z-index: 10000;
        background: rgba(0, 0, 0, 0.7);
        backdrop-filter: blur(10px);
        border: 1px solid rgba(255, 255, 255, 0.3);
        color: white;
        font-size: 24px;
        width: 55px;
        height: 55px;
        border-radius: 50%;
        cursor: pointer;
        display: none;
        touch-action: manipulation;
    `;
    document.body.appendChild(button);
    
    function showButton() {
        button.style.display = 'block';
    }
    
    function activateFullscreen() {
        var canvas = document.querySelector('#game canvas') || document.querySelector('canvas');
        if (!canvas) {
            setTimeout(activateFullscreen, 500);
            return;
        }
        showButton();
        
        button.onclick = function(e) {
            e.preventDefault();
            if (canvas.requestFullscreen) canvas.requestFullscreen();
            else if (canvas.webkitRequestFullscreen) canvas.webkitRequestFullscreen();
        };
    }
    
    setTimeout(activateFullscreen, 1500);
    
    var interval = setInterval(function() {
        if (document.querySelector('canvas')) {
            clearInterval(interval);
            activateFullscreen();
        }
    }, 1000);
})();

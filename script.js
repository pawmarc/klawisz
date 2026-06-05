const img = document.querySelector('img');
const itemInput = document.getElementById('item-input');

const key = document.querySelector('.key');
const keyCode = document.querySelector('.keyCode');
const code = document.querySelector('.code');


function onKeyPress(e) { //! with object
    const pees = document.querySelectorAll('.keyBox > p');

    const keyCodes = {
        'key': e.key === ' ' ? "Space" : e.key,
        'keyCode': e.keyCode,
        'code': e.code,
    }
    for (let key in keyCodes) {
        pees.forEach(p => {
            if(p.className === key){
                while(p.firstChild) p.removeChild(p.firstChild);
                const textNode = document.createTextNode(keyCodes[key]);
                p.appendChild(textNode);
            }
        } );
    }

}

window.addEventListener('keypress', onKeyPress);
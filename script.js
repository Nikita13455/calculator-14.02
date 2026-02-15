let text = [];
let before_item = null;
let point = null;
let after_item = null;
let score = 0;

buttonEl1 = document.querySelector('.buttons-item--first')
buttonEl2 = document.querySelector('.buttons-item--second')
buttonEl3 = document.querySelector('.buttons-item--third')
buttonEl4 = document.querySelector('.buttons-item--fourth')
buttonEl5 = document.querySelector('.buttons-item--fifth')
buttonEl6 = document.querySelector('.buttons-item--sixth')
buttonEl7 = document.querySelector('.buttons-item--seventh')
buttonEl8 = document.querySelector('.buttons-item--eighth')
buttonEl9 = document.querySelector('.buttons-item--ninth')
buttonEl0 = document.querySelector('.buttons-item--null')
spanEl = document.querySelector('.text-butt')
clearEl = document.querySelector('.operators-item--clear')
plusEl = document.querySelector('.operators-item--plus')
minusEl = document.querySelector('.operators-item--minus')
equalEl = document.querySelector('.operators-item--equal')
multiplyEl = document.querySelector('.operators-item--multiply')
divideEl = document.querySelector('.operators-item--divide')

let add = function() {
    let second_text = text.join("")
    spanEl.textContent = second_text
}

minusEl.addEventListener('click', function() {
    before_item = Number(text.join(""))
    text = []
    point = 0
    add()
})

plusEl.addEventListener('click', function() {
    before_item = Number(text.join(""))
    text = []
    
    point = 1
    
    add()
})

multiplyEl.addEventListener("click", function() {
    before_item = Number(text.join(""))
    point = 2
    text = []
    add()
})

divideEl.addEventListener("click", function() {
    before_item = Number(text.join(""))
    point = 3
    text = []
    add()
})

equalEl.addEventListener('click', function() {
    let after_item = Number(text.join(""))
    text = []
    if (point === 1) {
        score = before_item + after_item
        
    }
    if (point === 0) {
        score = before_item - after_item
    }

    if (point === 2) {
        score = before_item * after_item
    }

    if (point === 3) {
        score = before_item / after_item
    }
    text.push(score)
    add()
})



clearEl.addEventListener('click', function() {
    text = []
    spanEl.textContent = text
})

buttonEl1.addEventListener('click', function() {
    text.push('1')
    add()
})

buttonEl2.addEventListener('click', function() {
    text.push('2')
    add()
})
buttonEl3.addEventListener('click', function() {
    text.push('3')
    add()
})
buttonEl4.addEventListener('click', function() {
    text.push('4')
    add()
})
buttonEl5.addEventListener('click', function() {
    text.push('5')
    add()
})

buttonEl6.addEventListener('click', function() {
    text.push('6')
    add()
})

buttonEl7.addEventListener('click', function() {
    text.push('7')
    add()
})
buttonEl8.addEventListener('click', function() {
    text.push('8')
    add()
})
buttonEl9.addEventListener('click', function() {
    text.push('9')
    add()
})

buttonEl0.addEventListener('click', function() {
    text.push('0')
    add()
} )


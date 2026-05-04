input.onButtonPressed(Button.A, function () {
    for (let index = 0; index < 3; index++) {
        basic.showNumber(start_timer)
        start_timer += -1
    }
    basic.clearScreen()
    for (let index = 0; index < 100; index++) {
        basic.pause(100)
        _67_timer += 1
    }
})
input.onButtonPressed(Button.B, function () {
    basic.showNumber(_67_timer)
    basic.pause(500)
    basic.clearScreen()
})
let _67_timer = 0
let start_timer = 0
start_timer = 3
let end = 3
_67_timer = 0
let _67 = 67
basic.forever(function () {
	
})

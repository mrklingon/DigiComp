input.buttonA.onEvent(ButtonEvent.Click, function () {
    Reg += -1
    if (Reg < 0) {
        Reg = 7
    }
    shoBin(Reg, 0, 9, 8)
})
input.buttonB.onEvent(ButtonEvent.Click, function () {
    Reg += 1
    if (Reg > 7) {
        Reg = 0
    }
    shoBin(Reg, 0, 9, 8)
})
input.touchA1.onEvent(ButtonEvent.Click, function () {
    Prog = count
    light.showAnimation(light.rainbowAnimation, 500)
    light.setAll(0x000000)
    shoBin(Reg, 0, 9, 8)
})
input.buttonsAB.onEvent(ButtonEvent.Click, function () {
    Out = Prog[Reg]
    shoBin(Out, 4, 5, 6)
    Reg = Out
    pause(1000)
    light.setAll(0x000000)
    shoBin(Out, 0, 9, 8)
})
function shoBin (Val: number, P1: number, P2: number, P3: number) {
    Dots = [P3, P2, P1]
    V = Val
    for (let value of Dots) {
        if (1 == V % 2) {
            light.setPixelColor(value, 0x0000ff)
        } else {
            light.setPixelColor(value, 0x999999)
        }
        V = Math.trunc(V / 2)
    }
}
input.touchA2.onEvent(ButtonEvent.Click, function () {
    Prog = nim
    light.showAnimation(light.rainbowAnimation, 500)
    light.setAll(0x000000)
    shoBin(Reg, 0, 9, 8)
})
let V = 0
let Dots: number[] = []
let Out = 0
let Prog: number[] = []
let nim: number[] = []
let count: number[] = []
let index = 0
let Reg = 0
for (let index = 0; index <= 7; index++) {
    shoBin(index, 0, 9, 8)
    pause(500)
}
pause(100)
light.setAll(0x000000)
for (let index = 0; index <= 7; index++) {
    shoBin(index, 4, 5, 6)
    pause(500)
}
light.setAll(0x000000)
pause(100)
Reg = 0
shoBin(index, 0, 9, 8)
pause(500)
count = [1, 2, 3, 4, 5, 6, 7, 0]
nim = [1, 2, 4, 4, 5, 7, 7, 7]
Prog = count

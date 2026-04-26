input.onButtonPressed(Button.A, function () {
    servos.P0.setAngle(180)
    basic.pause(200)
    servos.P0.setAngle(180)
})

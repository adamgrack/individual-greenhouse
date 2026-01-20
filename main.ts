let RH = 0
let temp = 0
let water_level = 0
let soil_moisture = 0
OLED.init(128, 64)
basic.forever(function () {
    soil_moisture = Environment.ReadSoilHumidity(AnalogPin.P1)
    water_level = Environment.ReadWaterLevel(AnalogPin.P2)
    led.plotBarGraph(
    water_level,
    100
    )
    led.plotBarGraph(
    soil_moisture,
    100
    )
    if (soil_moisture < 30) {
        pins.servoWritePin(AnalogPin.P9, 180)
        basic.pause(5000)
    } else {
        pins.servoWritePin(AnalogPin.P9, 0)
        basic.pause(5000)
    }
})
basic.forever(function () {
    OLED.writeStringNewLine("Soil Moisture: " + soil_moisture)
    OLED.writeStringNewLine("Water Level: " + water_level)
    OLED.writeStringNewLine("Temp: " + temp)
    OLED.writeStringNewLine("RH: " + RH)
})
basic.forever(function () {
    temp = Environment.dht11value(Environment.DHT11Type.DHT11_temperature_F, DigitalPin.P3)
    basic.pause(5000)
    RH = Environment.dht11value(Environment.DHT11Type.DHT11_humidity, DigitalPin.P3)
    basic.pause(5000)
})

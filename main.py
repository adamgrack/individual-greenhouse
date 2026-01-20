RH = 0
temp = 0
water_level = 0
soil_moisture = 0
OLED.init(128, 64)

def on_forever():
    global soil_moisture, water_level
    soil_moisture = Environment.read_soil_humidity(AnalogPin.P1)
    water_level = Environment.read_water_level(AnalogPin.P2)
    led.plot_bar_graph(water_level, 100)
    led.plot_bar_graph(soil_moisture, 100)
    if soil_moisture < 30:
        pins.servo_write_pin(AnalogPin.P9, 180)
        basic.pause(5000)
    else:
        pins.servo_write_pin(AnalogPin.P9, 0)
        basic.pause(5000)
basic.forever(on_forever)

def on_forever2():
    global temp, RH
    temp = Environment.dht11value(Environment.DHT11Type.DHT11_TEMPERATURE_C, DigitalPin.P3)
    OLED.write_string_new_line("Temp: " + str(temp))
    basic.pause(5000)
    RH = Environment.dht11value(Environment.DHT11Type.DHT11_HUMIDITY, DigitalPin.P3)
    OLED.write_string_new_line("RH: " + str(RH))
    basic.pause(5000)
basic.forever(on_forever2)

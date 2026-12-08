import urllib.request
import urllib.parse
import random
import time
import getpass

URL = "http://localhost:8086"
ORG = "smartcoffee"
BUCKET = "coffee_data"

TOKEN = getpass.getpass("API Token: ")

params = urllib.parse.urlencode({
    "org": ORG,
    "bucket": BUCKET,
    "precision": "ns"
})

while True:
    cup_present = random.choice(["true", "false"])
    bean_weight_g = random.randint(200, 1250)
    status = random.choice(["idle", "dispensing", "error"])

    data = (
        f"sensors,device_id=coffee-station-01 "
        f"cup_present={cup_present},bean_weight_g={float(bean_weight_g)}\n"
        f'station_status,device_id=coffee-station-01 '
        f'status="{status}",wifi_connected=true,mqtt_connected=true'
    )

    request = urllib.request.Request(
        URL + "/api/v2/write?" + params,
        data=data.encode("utf-8"),
        headers={
            "Authorization": "Token " + TOKEN,
            "Content-Type": "text/plain"
        },
        method="POST"
    )

    with urllib.request.urlopen(request) as response:
        print("Daten erfolgreich gespeichert!")
        print(data)

    time.sleep(5)
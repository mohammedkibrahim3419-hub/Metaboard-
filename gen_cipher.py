import base64
from cryptography.hazmat.primitives.asymmetric import padding
from cryptography.hazmat.primitives import hashes, serialization

ENTITY_SECRET = "0b30abb9522d2c0324c6e73a4084e2e92ba7830ce09669e1886639d498914331"

PUBLIC_KEY_PEM = """-----BEGIN PUBLIC KEY-----
MIICIjANBgkqhkiG9w0BAQEFAAOCAg8AMIICCgKCAgEAyrpj/lVd5A17nbx+gy4Y
dIRMjcJo0rnhja50gZ11Bb/HOwrTzH3zfC+PLFUghf7u1OSjQcoeZsI3Sqoq7AWT
8c1fzyY66GjheTeEPD+M1pT1Dv+77cLjTbti0tYKbIo4xXUozjESsYwxnjj+sEHD
cvR7MP1B4mprOeCQM07MS/lUOGDV15euE2M5E+TtSwH7V0aPhk30EzJLMLx4KqUR
ay8AynqGN1HPCN1qruVZwh/YnEgN8JuLGekjOg2JHmo5gRzke7tosXmCYg+c52zO
wcieD10H+l7qPYKXySNt7WQRgNCtLXhuO0kaz4QFErfPFntr/XyCFy2JNEK29Utf
qH0n9En5qEKJy7x6ZAMYQ3toMYcFBk2rTR9Ic4egDTT6+wAozeUV45/oHVL5mkfJ
39RZXAjeV1oPb/5xWBwSZ01Vc2NmCBSVyzQU7oiyAqPFjLb9/+6pHphSlhbmY89f
deiLYGOP7XHrylGz65XL6yBVpfhdZtNKhBoPlDo6/GTHaZTHIfIqxKktPmqOQJpJ
LE7etSwUnvjZbrCuBv69U4SaRdfaXRWVKpoXsDsBpVQZWPXkq0S2BGOC6IWv4LNp
li1PXVz+SqXOyI1yDJX6AxyR7JCwtgI0arw/6hVPvJ+a+1VwbEb7FmKsl5A8WgvR
XG9h63POnYPJntoWMwR+pe8CAwEAAQ==
-----END PUBLIC KEY-----"""

entity_secret_bytes = bytes.fromhex(ENTITY_SECRET)
public_key = serialization.load_pem_public_key(PUBLIC_KEY_PEM.encode())
ciphertext = public_key.encrypt(entity_secret_bytes, padding.OAEP(mgf=padding.MGF1(algorithm=hashes.SHA256()), algorithm=hashes.SHA256(), label=None))
print(base64.b64encode(ciphertext).decode())

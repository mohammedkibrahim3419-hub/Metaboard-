const crypto = require('crypto');
const secret = '03cf0266ca104642f82989379a03606100097503c9ceeaaf6447e07a59ead522';
const pub = `-----BEGIN PUBLIC KEY-----
MIICIjANBgkqhkiG9w0BAQEFAAOCAg8AMIICCgKCAgEAyrpj/lVd5A17nbx+gy4Y
ndIRMjcJo0rnhja50gZ11Bb/H0wrTzH3zfC+PLFUghf7u10SjQcoeZsI3Sqoq7AW
Tn8c1fzyY666GjheteEPD+M1pT1Dv+77cLjTbti0tYKbIo4xXUozjESsYwxnjj+s
EHDncvR7MP1B4mpr0eCQM07MS/1U0GDV15euE2M5E+TtSwH7V0aPhk30EzJLMLx4
KqURnay8AynqGN1HPCN1qruVZwh/YnEgN8JuLGekj0g2JHmo5gRzke7tosXmCYg+
c52z0nwcieD10H+l7qPYKXySNt7WQRgNCtLXhu00kaz4QFErfPFntr/XyCFy2JNEK
29UtfnqH0n9En5qEKJy7x6ZAMYQ3toMYcFBk2rTR9Ic4egDTT6+wAozeUV45/oHV
L5mkfJn39RZXAjeV1oPb/5xWBwSZ01Vc2NmCBSVyzQU7oiyAqPFjLb9/+6pHphSlh
bmY89fndeiLYG0P7XHrylGz65XL6yBVpfhdZtNKhBoP1Do6/GTHaZTHIfIqxKktPm
q0QJpJnLE7etSwUnvjZbrCuBv69U4SaRdfaXRWVKpoXsDsBpVQZWPXkqOS2BG0C6I
Wv4LNpnli1PXVz+SqX0yI1yDJX6AxyR7JCwtgI0arw/6hVPvJ+a+1VwbEb7FmKsl
5A8WgvRnXG9h63P0nYPJntoWMwR+pe8CAwEAAQ==
-----END PUBLIC KEY-----`;
const e = crypto.publicEncrypt(
  { key: pub, padding: crypto.constants.RSA_PKCS1_OAEP_PADDING, oaepHash: 'sha256' },
  Buffer.from(secret)
);
console.log(e.toString('base64'));

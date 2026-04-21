import os, base64
from cryptography.hazmat.primitives import hashes, serialization
from cryptography.hazmat.primitives.asymmetric import padding

entity_secret = bytes.fromhex(os.environ['ENTITY_SECRET'])
public_key_pem = os.environ['PUBLIC_KEY'].encode()

public_key = serialization.load_pem_public_key(public_key_pem)
encrypted = public_key.encrypt(
    entity_secret,
    padding.OAEP(
        mgf=padding.MGF1(algorithm=hashes.SHA256()),
        algorithm=hashes.SHA256(),
        label=None
    )
)
print(base64.b64encode(encrypted).decode())

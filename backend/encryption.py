def encrypt_text(key: str, plaintext: str) -> str:
    encrypted_chars = []
    for i in range(len(plaintext)):
        key_c = key[i % len(key)]
        encrypted_c = chr(ord(plaintext[i]) ^ ord(key_c))
        encrypted_chars.append(encrypted_c)
    encrypted_str = ''.join(encrypted_chars)
    return encrypted_str.encode('utf-8').hex()

def decrypt_text(key: str, encrypted_hex: str) -> str:
    encrypted_bytes = bytes.fromhex(encrypted_hex)
    encrypted_str = encrypted_bytes.decode('utf-8')
    decrypted_chars = []
    for i in range(len(encrypted_str)):
        key_c = key[i % len(key)]
        decrypted_c = chr(ord(encrypted_str[i]) ^ ord(key_c))
        decrypted_chars.append(decrypted_c)
    return ''.join(decrypted_chars)

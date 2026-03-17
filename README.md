# Password Strength Checker API

Check the strength of a password.

## Endpoint

### GET `/check`

**Parameters:**
- `password` (required): Password to check

**Example Request:**
```
http://localhost:3028/check?password=MyPass123!
```

**Example Response:**
```json
{
  "strength": 5,
  "level": "Strong",
  "feedback": []
}
```

# Summarizer Backend API

## Endpoint: Summarize Content

**POST** `/api/summarize`

### Request Body
```
{
  "content": "<your text to summarize>"
}
```
- `content`: The text you want to summarize (minimum 10 characters).

### Response
```
{
  "success": true,
  "data": {
    "summary": "..."
  }
}
```

### Example
```
curl -X POST http://localhost:PORT/api/summarize \
  -H "Content-Type: application/json" \
  -d '{ "content": "Paste your article or text here." }'
```

---

- The API no longer accepts URLs. Paste the content you want summarized in the `content` field.

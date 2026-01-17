Quick open in Safari

1. Make the helper script executable (one-time):

```bash
chmod +x "open_in_safari.sh"
```

2. Run the script from the project folder to start a local server and open Safari:

```bash
./open_in_safari.sh
```

Or manually open the site in Safari by running the server and visiting http://localhost:8000

```bash
python3 -m http.server 8000
# then open Safari and go to http://localhost:8000
```

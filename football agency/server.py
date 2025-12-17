#!/usr/bin/env python3
import http.server
import socketserver
import os
import webbrowser
from pathlib import Path

# Get the directory where this script is located
BASE_DIR = Path(__file__).parent

# Change to the base directory
os.chdir(BASE_DIR)

PORT = 8000
HANDLER = http.server.SimpleHTTPRequestHandler

# Create a simple custom handler that serves the html folder as default
class CustomHandler(http.server.SimpleHTTPRequestHandler):
    def do_GET(self):
        # If requesting root, serve home.html
        if self.path == '/':
            self.path = '/html/home.html'
        return super().do_GET()

try:
    with socketserver.TCPServer(("", PORT), CustomHandler) as httpd:
        print(f"Server running at http://localhost:{PORT}")
        print(f"Press Ctrl+C to stop the server")
        print(f"Opening browser...")
        webbrowser.open(f"http://localhost:{PORT}")
        httpd.serve_forever()
except KeyboardInterrupt:
    print("\nServer stopped.")
except OSError as e:
    print(f"Error: {e}")
    print(f"Port {PORT} might be in use. Try closing other applications or use a different port.")

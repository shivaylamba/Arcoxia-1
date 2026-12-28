#!/usr/bin/env python3
"""
Simple HTTP Server for Pokemon Battle Game
"""

import http.server
import socketserver
import os

PORT = 8000
DIRECTORY = "/work"

class MyHttpRequestHandler(http.server.SimpleHTTPRequestHandler):
    def __init__(self, *args, **kwargs):
        super().__init__(*args, directory=DIRECTORY, **kwargs)

def main():
    handler = MyHttpRequestHandler
    with socketserver.TCPServer(("", PORT), handler) as httpd:
        print(f"Serving at port {PORT}")
        print(f"Files in {DIRECTORY}:")
        for file in os.listdir(DIRECTORY):
            print(f"  {file}")
        print("\nAccess the game at: http://localhost:8000")
        httpd.serve_forever()

if __name__ == "__main__":
    main()
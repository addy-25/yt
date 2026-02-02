from flask import Flask, request, send_file
from flask_cors import CORS
import subprocess
import os

app = Flask(__name__)
CORS(app)

@app.route('/download', methods=['POST'])
def download_video():
    url = request.json.get('url')
    output_file = 'video.mp4'

    # 1. Remove previous file if it exists to avoid conflicts
    if os.path.exists(output_file):
        os.remove(output_file)

    # 2. Run the simplest yt-dlp command
    # -o forces the filename; --ext mp4 ensures compatibility
    subprocess.run(['yt-dlp', '-o', output_file, '--merge-output-format', 'mp4', url])

    # 3. Send the file to the frontend
    return send_file(output_file, as_attachment=True)

if __name__ == '__main__':
    app.run(port=5000)
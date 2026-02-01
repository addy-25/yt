from flask import Flask, jsonify, request
import subprocess

app=Flask(__name__)

@app.route('/api',methods=['GET'])
def get_link():
    url = request.args.get('url')
    if not url:
        return jsonify({'error': 'No URL provided'}), 400
    result = download(url)
    return jsonify(result)

def download(url):
    """
    Downloads a video using yt-dlp and returns the output.
    """
    try:
        # Example: download best quality video to current directory
        cmd = [
            'yt-dlp',
            url
        ]
        process = subprocess.run(cmd, capture_output=True, text=True)
        if process.returncode == 0:
            return {'status': 'success', 'output': process.stdout}
        else:
            return {'status': 'error', 'output': process.stderr}
    except Exception as e:
        return {'status': 'error', 'output': str(e)}



from flask import Flask, request, send_from_directory, jsonify
import os

app = Flask(__name__, static_folder="public")

@app.route('/')
def serve_index():
    return send_from_directory(app.static_folder, 'index.html')

@app.route('/<path:filename>')
def serve_static(filename):
    return send_from_directory(app.static_folder, filename)

@app.route('/contact', methods=['POST'])
def contact():
    name = request.form.get('name')
    email = request.form.get('email')
    message = request.form.get('message')
    # Here you can handle the form data (e.g., save to DB, send email)
    return f"Thank you for contacting me, {name}!"

if __name__ == '__main__':
    app.run(debug=True, port=5000)

from flask import Flask, request, jsonify
app = Flask(__name__)

@app.route('/process', methods=['POST'])
def process():
    data = request.get_json()
    name = data.get('name', 'Guest')
    return jsonify({'message': f'Hello, {name}! Flask backend received your data.'})

if __name__ == '__main__':
    app.run(host='0.0.0.0', port=5000)

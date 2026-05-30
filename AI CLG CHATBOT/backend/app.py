from flask import Flask, request, jsonify
from flask_cors import CORS
from chatbot import get_response

app = Flask(__name__)
CORS(app)

@app.route('/chat', methods=['POST'])
def chat():

    user_message = request.json['message']

    reply = get_response(user_message)

    return jsonify({
        "reply": reply
    })

if __name__ == '__main__':
    app.run(debug=True, port=5001, use_reloader=False)
from flask import Flask, jsonify
from flask_cors import CORS

app = Flask(__name__)
CORS(app)

concerts = {
    1: {
        "id": 1,
        "title": "언플러그드 홍대",
        "date": "2025-08-10",
        "price": 25000,
        "seats": [["O"] * 8 for _ in range(4)]
    },
    2: {
        "id": 2,
        "title": "라이브클럽 빵",
        "date": "2025-09-05",
        "price": 25000,
        "seats": [["O"] * 8 for _ in range(3)]
    },
    3: {
        "id": 3,
        "title": "수원 도트",
        "date": "2025-09-07",
        "price": 15000,
        "seats": [["O"] * 4 for _ in range(2)]
    }
}

@app.route('/api/concerts')
def get_concerts():
    return jsonify(list(concerts.values()))

if __name__ == '__main__':
    app.run(debug=True)
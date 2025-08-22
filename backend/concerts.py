# 공연 data 관리 코드입니다. (공연목록, 좌석 등)

concerts={
    1:{
        "id":1,
        "title": "언플러그드 홍대",
        "date": "2025-08-10",
        "price": 25000,
        "seats": [["O"] * 8 for _ in range(4)]  # 4열 8좌석
    },
     2: {
        "id": 2,
        "title": "라이브클럽 빵",
        "date": "2025-09-05",
        "price": 25000,
        "seats": [["O"] * 8 for _ in range(3)]  # 3열 8좌석
    },
         3: {
        "id": 3,
        "title": "수원 도트",
        "date": "2025-09-07",
        "price": 15000,
        "seats": [["O"] * 4 for _ in range(2)]  # 2열 4좌석
    }
}
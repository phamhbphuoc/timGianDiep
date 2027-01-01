# Tìm gián điệp 🕵️

[Tiếng Việt](#tiếng-việt) · [English](#english)

## Tiếng Việt

**▶ Chơi ngay: <https://phamhbphuoc.github.io/timGianDiep/>**

Trò chơi nhóm cho 3 đến 15 người, cả nhóm dùng chung **một điện thoại**. Mọi người nhận cùng một từ và hình, riêng gián điệp
nhận một từ gần giống. Nghe gợi ý của nhau rồi tìm xem ai đang giữ từ khác.

- 168 cặp từ, 4 mức độ: 🧸 Bé chưa biết chữ, 🙂 Dễ, 🤔 Vừa, 😈 Khó
- Mức 🧸 chỉ cần nhìn hình, bé chưa biết đọc vẫn chơi được
- Không cần cài đặt, không tài khoản, không quảng cáo, không theo dõi. Tên người chơi chỉ lưu trên máy của bạn

### Cách chơi

1. Nhập số người và tên, chọn độ khó, số gián điệp và thời gian. Bấm **Chia thẻ**.
2. Lần lượt chuyền máy. Mỗi người xem thẻ của mình, nhớ rồi giấu đi.
3. Gián điệp không biết mình là gián điệp, trừ khi bạn bật tùy chọn báo cho gián điệp.
4. Theo thứ tự, mỗi người nói một câu gợi ý về từ của mình. Đừng nói thẳng từ đó.
5. Cả nhóm bỏ phiếu loại một người và lật thẻ.
6. Loại hết gián điệp thì dân thường thắng. Số gián điệp còn lại bằng số dân thì gián điệp thắng.

### Chạy trên máy

Tải file [`index.html`](index.html) rồi mở bằng trình duyệt. Cả trò chơi nằm trong file này và chạy được khi không có mạng; chỉ
phông chữ được tải từ Google Fonts, không có mạng thì dùng phông của máy.

### Thêm cặp từ

Mở `index.html`, tìm `LEVELS`. Mỗi cặp là một dòng có 4 phần, cách nhau bằng dấu `|`:

```
con chó|🐶|con mèo|🐱
```

- Hai từ phải cùng nhóm: đủ giống để khó đoán, đủ khác để tìm ra
- Mỗi từ chỉ xuất hiện một lần trong một mức; hai hình phải khác nhau
- Một hình là đẹp nhất, tối đa hai. Nên chọn emoji mà điện thoại cũ cũng có; máy không vẽ được hình nào thì trò chơi bỏ qua
  cặp đó

Kiểm tra (cần [Node.js](https://nodejs.org) 22.13 trở lên):

```sh
npm ci
npm test
```

Bạn có cặp từ hay? Mở issue hoặc gửi pull request nhé.

## English

**▶ Play now: <https://phamhbphuoc.github.io/timGianDiep/>**

A Vietnamese party game for 3 to 15 people sharing **one phone**, in the style of Undercover. Everyone gets the same word and
picture, except the spy, who gets a similar one. Listen to each other's clues and find who holds the different word.

- 168 word pairs in 4 levels: 🧸 can't read yet, 🙂 easy, 🤔 medium, 😈 hard
- The 🧸 level works from pictures alone, so small children can play
- Nothing to install, no account, no ads, no tracking. Player names stay on your device
- The game itself is in Vietnamese

### How to play

1. Enter the number of players and their names, pick a level, the number of spies and the time. Tap **Chia thẻ** (deal).
2. Pass the phone around. Each player looks at their card, remembers it and hides it.
3. Spies don't know they are spies, unless you turn on the option that tells them.
4. In order, everyone gives one clue about their word, without saying the word.
5. The group votes one player out and turns over their card.
6. The civilians win when every spy is out. The spies win when as many spies as civilians are left.

### Run it locally

Download [`index.html`](index.html) and open it in a browser. The whole game is in that file and works offline; only the fonts come
from Google Fonts, and without a connection your device's own font is used.

### Add word pairs

Open `index.html` and find `LEVELS`. Each pair is one line with 4 fields, separated by `|`:

```
con chó|🐶|con mèo|🐱
```

- The two words belong together: close enough to confuse, different enough to find out
- A word appears only once in a level, and the two pictures must differ
- One emoji is best, two at most. Prefer emoji that older phones have; the game skips a pair the phone cannot draw

Check your change (needs [Node.js](https://nodejs.org) 22.13 or newer):

```sh
npm ci
npm test
```

Have a good pair? Open an issue or send a pull request.

## Giấy phép / License

[MIT](LICENSE)

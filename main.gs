const CHANNEL_ACCESS_TOKEN = 'Y7abcde....'; //アクセストークン（長期）
const USER_ID = 'U1234....';  // 通知宛てのユーザーID

// チェックしたいラベル
const TARGET_LABELS = ['教務課','期末など'];

function notifyLabelledMail() {
  TARGET_LABELS.forEach(labelName => {
    const threads = GmailApp.search(`label:${labelName} is:unread`);
    threads.forEach(thread => {
      const messages = thread.getMessages();
      messages.forEach(msg => {
        const subject = msg.getSubject();
        const from = msg.getFrom();

        const bodyRaw = msg.getPlainBody();
        const keyword = "内容：";
        const idx = bodyRaw.indexOf(keyword);

        const body =
          idx !== -1
            ? bodyRaw.substring(idx, idx + 500)
            : bodyRaw.substring(0, 500);

        const text =
          `ラベル: ${labelName}\n` +
          `件名: ${subject}\n\n` +
          `${body}`;

        sendLineMessage(text);

        msg.markRead();
      });
    });
  });
}

function sendLineMessage(message) {
  const url = 'https://api.line.me/v2/bot/message/push';
  const headers = {
    'Content-Type': 'application/json',
    'Authorization': 'Bearer ' + CHANNEL_ACCESS_TOKEN
  };
  const payload = JSON.stringify({
    to: USER_ID,
    messages: [{ type: 'text', text: message }]
  });

  UrlFetchApp.fetch(url, {
    method: 'post',
    headers: headers,
    payload: payload
  });
}
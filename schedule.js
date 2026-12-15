/* ==================================================
   配信スケジュール専用ファイル

   items の中に追加します。
   開始日時の早い順に表示されます。

   start：配信開始
   end：配信終了予定（省略可能）
   +09:00 は日本時間です。

   終了時刻を過ぎた予定は自動で非表示になります。
   end を省略した場合は開始から6時間後に非表示になります。
   予定がない場合は準備中の表示になります。
   ================================================== */

window.MOKA_SCHEDULE = {
  "items": [
    {
      "platform": "YouTube",
      "title": "#白銀の城 #PR 🏰 今日はメイン/サブ/探索を進める！ #V名探偵決定戦 だ～！【＃甘犬LIVE 】",
      "start": "2026-12-15T13:00:00+09:00",
      "end": "",
      "url": "https://youtube.com/live/AXxbfo5VRkk?feature=share"
    },
    {
      "platform": "YouTube",
      "title": "#白銀の城 #PR ついにリリース！待ってた！！ #V名探偵決定戦 だ～！【＃甘犬LIVE 】",
      "start": "2026-12-14T12:00:00+09:00",
      "end": "",
      "url": "https://youtube.com/live/MedqQx1a3Cg?feature=share"
    },
    {
      "start": "2026-11-21T18:00:00+09:00",
      "title": "#TJA4RUST LAST DAY  世界の終幕はどうなる…？",
      "platform": "YouTube",
      "url": "https://youtube.com/live/_iTsCdqgIG0?feature=share"
    }
  ]
};

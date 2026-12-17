// 生字守衛戰 設定檔
//
// firebase：留 null = 單機模式（可以玩，但沒有排行榜）。
//   設定方式見 README.md 第 7 步：把 Firebase 給你的 firebaseConfig 整段貼進來，例如
//   firebase: {
//     apiKey: "AIza...",
//     authDomain: "你的專案.firebaseapp.com",
//     projectId: "你的專案",
//     storageBucket: "你的專案.appspot.com",
//     messagingSenderId: "1234567890",
//     appId: "1:1234567890:web:abcdef"
//   },
//
// contact：家長要求刪除帳號或分數時的聯絡方式，會顯示在登入說明裡。
//   例如 "Wayne（LINE 群組私訊）"。留空則顯示「請聯絡提供這個遊戲網址的家長」。
window.GAME_CONFIG = {
  firebase:{
  apiKey: "AIzaSyBPr1hvTXHNMVJqYBBfX4uK-YCYJPOLjmY",
  authDomain: "shengzi-game.firebaseapp.com",
  projectId: "shengzi-game",
  storageBucket: "shengzi-game.firebasestorage.app",
  messagingSenderId: "388570407380",
  appId: "1:388570407380:web:34c141819b9296fedf7641"
},
  contact: "kuo.wayne107@gmail.com"
};

// 상상ON 연결 주소 한 곳 관리: 런칭 페이지, /open/, /account/ 세 페이지에 모두 적용됩니다.
const LINK = {
  android: "https://play.google.com/store/apps/details?id=com.sangsangin.ssiapp",
  web: "https://on.sangsanginworld.co.kr/",   // 앱과 동기화된 웹페이지 주소 (아이폰용)
  ios: ""    // 앱스토어 주소. 넣으면 사과 문구가 사라지고 아이폰 버튼이 앱스토어 설치로 바뀝니다.
};
// 이 시각 전에는 모든 버튼이 '1월 4일 오픈 예정'으로 보입니다.
const OPEN_AT = new Date("2027-01-04T08:00:00+09:00");
// 아이폰 앱이 승인됐는지 (ios 주소를 넣으면 자동으로 켜집니다). #preview-app 은 승인 후 화면 미리 보기입니다.
if (location.hash === "#preview-app" && !LINK.ios) LINK.ios = "https://www.apple.com/kr/app-store/";
const IOS_APP = !!LINK.ios;
// 주소 끝에 #preview 를 붙이면 오픈 후 화면을 미리 볼 수 있습니다.
const OPENED = new Date() >= OPEN_AT || location.hash.startsWith("#preview");
if (!OPENED) LINK.android = LINK.web = LINK.ios = "";

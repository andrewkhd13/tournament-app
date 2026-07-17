// Все данные из SQLite базы, адаптированные для фронтенда

export const PLAYERS = [
  { id: 1,  name: 'Степан Золотухин' },
  { id: 2,  name: 'Настя Кабилова' },
  { id: 3,  name: 'Андрей Холод' },
  { id: 4,  name: 'Ксюша Смолярчук' },
  { id: 5,  name: 'Юрий Дмитриев' },
  { id: 6,  name: 'Арина Зарубина' },
  { id: 7,  name: 'Аня Хламенок' },
  { id: 8,  name: 'Рамина Тарабрина' },
  { id: 9,  name: 'Настя Пятилетова' },
  { id: 10, name: 'Даша Шуваева' },
  { id: 11, name: 'Егор Малахов' },
  { id: 12, name: 'Даша Бобренок' },
  { id: 13, name: 'Рома Анохин' },
  { id: 14, name: 'Артем Гавришкив' },
  { id: 15, name: 'Вика' },
  { id: 16, name: 'Наташа Баранова' },
  { id: 17, name: 'Аня Бобровникова' },
]

export const SEASONS = [
  {
    id: 1, name: 'Сезон 1', format: 'Два круга, без плей-офф',
    gold: 1, silver: 2, bronze: 3,
    participants: [1,2,3,4,5,6,7,8,9,10],
  },
  {
    id: 2, name: 'Сезон 2', format: 'Два круга + плей-офф',
    gold: 3, silver: 2, bronze: 8,
    participants: [1,2,3,4,5,6,7,8,11,12],
  },
  {
    id: 3, name: 'Сезон 3', format: 'Один круг + плей-офф (1/4, 1/2, финал)',
    gold: 6, silver: 7, bronze: 12,
    participants: [6,13,12,5,1,8,7,2,4,11],
  },
  {
    id: 4, name: 'Сезон 4', format: 'Один круг + плей-офф (1/4 для 3–6, 1/2, финал)',
    gold: 15, silver: 8, bronze: 12,
    participants: [14,13,2,3,12,4,15,11,5,8],
  },
  {
    id: 5, name: 'Сезон 5', format: 'Один круг (11 туров) + плей-офф (1/4, 1/2, финал)',
    gold: 4, silver: 14, bronze: 12,
    participants: [3,14,2,16,4,12,13,15,5,11,17,8],
  },
]

export const OVERALL_RATING = [
  { playerId: 2,  gold: 0, silver: 2, bronze: 0, points: 4 },
  { playerId: 3,  gold: 1, silver: 0, bronze: 1, points: 4 },
  { playerId: 1,  gold: 1, silver: 0, bronze: 0, points: 3 },
  { playerId: 6,  gold: 1, silver: 0, bronze: 0, points: 3 },
  { playerId: 15, gold: 1, silver: 0, bronze: 0, points: 3 },
  { playerId: 8,  gold: 0, silver: 1, bronze: 1, points: 3 },
  { playerId: 7,  gold: 0, silver: 1, bronze: 0, points: 2 },
  { playerId: 12, gold: 0, silver: 0, bronze: 2, points: 2 },
]

// Матчи Сезона 1 (групповой этап)
export const SEASON1_MATCHES = [
  // Тур 1
  { id:1, season:1, stage:'group', round:1, home:6, away:2, hg:1, ag:1 },
  { id:2, season:1, stage:'group', round:1, home:10, away:1, hg:1, ag:2 },
  { id:3, season:1, stage:'group', round:1, home:7, away:8, hg:3, ag:0 },
  { id:4, season:1, stage:'group', round:1, home:3, away:4, hg:1, ag:1 },
  { id:5, season:1, stage:'group', round:1, home:5, away:9, hg:0, ag:0 },
  // Тур 2
  { id:6, season:1, stage:'group', round:2, home:1, away:6, hg:1, ag:1 },
  { id:7, season:1, stage:'group', round:2, home:8, away:2, hg:0, ag:1 },
  { id:8, season:1, stage:'group', round:2, home:4, away:10, hg:0, ag:2 },
  { id:9, season:1, stage:'group', round:2, home:9, away:7, hg:3, ag:2 },
  { id:10, season:1, stage:'group', round:2, home:5, away:3, hg:4, ag:2 },
  // Тур 3
  { id:11, season:1, stage:'group', round:3, home:6, away:8, hg:2, ag:0 },
  { id:12, season:1, stage:'group', round:3, home:1, away:4, hg:1, ag:3 },
  { id:13, season:1, stage:'group', round:3, home:2, away:9, hg:2, ag:1 },
  { id:14, season:1, stage:'group', round:3, home:10, away:5, hg:1, ag:1 },
  { id:15, season:1, stage:'group', round:3, home:7, away:3, hg:2, ag:3 },
  // Тур 4
  { id:16, season:1, stage:'group', round:4, home:4, away:6, hg:1, ag:1 },
  { id:17, season:1, stage:'group', round:4, home:9, away:8, hg:2, ag:2 },
  { id:18, season:1, stage:'group', round:4, home:5, away:1, hg:2, ag:3 },
  { id:19, season:1, stage:'group', round:4, home:3, away:2, hg:0, ag:2 },
  { id:20, season:1, stage:'group', round:4, home:7, away:10, hg:1, ag:1 },
  // Тур 5
  { id:21, season:1, stage:'group', round:5, home:6, away:9, hg:1, ag:2 },
  { id:22, season:1, stage:'group', round:5, home:4, away:5, hg:2, ag:0 },
  { id:23, season:1, stage:'group', round:5, home:8, away:3, hg:0, ag:3 },
  { id:24, season:1, stage:'group', round:5, home:1, away:7, hg:2, ag:1 },
  { id:25, season:1, stage:'group', round:5, home:2, away:10, hg:1, ag:3 },
  // Тур 6
  { id:26, season:1, stage:'group', round:6, home:5, away:6, hg:4, ag:2 },
  { id:27, season:1, stage:'group', round:6, home:3, away:9, hg:3, ag:1 },
  { id:28, season:1, stage:'group', round:6, home:7, away:4, hg:1, ag:1 },
  { id:29, season:1, stage:'group', round:6, home:10, away:8, hg:2, ag:1 },
  { id:30, season:1, stage:'group', round:6, home:2, away:1, hg:1, ag:3 },
  // Тур 7
  { id:31, season:1, stage:'group', round:7, home:6, away:3, hg:1, ag:2 },
  { id:32, season:1, stage:'group', round:7, home:5, away:7, hg:1, ag:4 },
  { id:33, season:1, stage:'group', round:7, home:9, away:10, hg:2, ag:0 },
  { id:34, season:1, stage:'group', round:7, home:4, away:2, hg:2, ag:0 },
  { id:35, season:1, stage:'group', round:7, home:8, away:1, hg:0, ag:0 },
  // Тур 8
  { id:36, season:1, stage:'group', round:8, home:7, away:6, hg:1, ag:5 },
  { id:37, season:1, stage:'group', round:8, home:10, away:3, hg:2, ag:3 },
  { id:38, season:1, stage:'group', round:8, home:2, away:5, hg:1, ag:1 },
  { id:39, season:1, stage:'group', round:8, home:1, away:9, hg:2, ag:0 },
  { id:40, season:1, stage:'group', round:8, home:8, away:4, hg:1, ag:0 },
  // Тур 9
  { id:41, season:1, stage:'group', round:9, home:6, away:10, hg:3, ag:1 },
  { id:42, season:1, stage:'group', round:9, home:7, away:2, hg:0, ag:0 },
  { id:43, season:1, stage:'group', round:9, home:3, away:1, hg:7, ag:0 },
  { id:44, season:1, stage:'group', round:9, home:5, away:8, hg:0, ag:1 },
  { id:45, season:1, stage:'group', round:9, home:9, away:4, hg:5, ag:2 },
  // Тур 10
  { id:46, season:1, stage:'group', round:10, home:2, away:6, hg:2, ag:1 },
  { id:47, season:1, stage:'group', round:10, home:1, away:10, hg:2, ag:1 },
  { id:48, season:1, stage:'group', round:10, home:8, away:7, hg:0, ag:1 },
  { id:49, season:1, stage:'group', round:10, home:4, away:3, hg:3, ag:2 },
  { id:50, season:1, stage:'group', round:10, home:9, away:5, hg:1, ag:1 },
  // Тур 11
  { id:51, season:1, stage:'group', round:11, home:6, away:1, hg:2, ag:1 },
  { id:52, season:1, stage:'group', round:11, home:2, away:8, hg:2, ag:1 },
  { id:53, season:1, stage:'group', round:11, home:10, away:4, hg:0, ag:2 },
  { id:54, season:1, stage:'group', round:11, home:7, away:9, hg:2, ag:1 },
  { id:55, season:1, stage:'group', round:11, home:3, away:5, hg:1, ag:1 },
  // Тур 12
  { id:56, season:1, stage:'group', round:12, home:8, away:6, hg:2, ag:1 },
  { id:57, season:1, stage:'group', round:12, home:4, away:1, hg:1, ag:2 },
  { id:58, season:1, stage:'group', round:12, home:9, away:2, hg:1, ag:0 },
  { id:59, season:1, stage:'group', round:12, home:5, away:10, hg:2, ag:0 },
  { id:60, season:1, stage:'group', round:12, home:3, away:7, hg:4, ag:0 },
  // Тур 13
  { id:61, season:1, stage:'group', round:13, home:6, away:4, hg:0, ag:1 },
  { id:62, season:1, stage:'group', round:13, home:8, away:9, hg:2, ag:1 },
  { id:63, season:1, stage:'group', round:13, home:1, away:5, hg:2, ag:2 },
  { id:64, season:1, stage:'group', round:13, home:2, away:3, hg:2, ag:2 },
  { id:65, season:1, stage:'group', round:13, home:10, away:7, hg:1, ag:0 },
  // Тур 14
  { id:66, season:1, stage:'group', round:14, home:9, away:6, hg:1, ag:1 },
  { id:67, season:1, stage:'group', round:14, home:5, away:4, hg:1, ag:0 },
  { id:68, season:1, stage:'group', round:14, home:3, away:8, hg:1, ag:1 },
  { id:69, season:1, stage:'group', round:14, home:7, away:1, hg:3, ag:2 },
  { id:70, season:1, stage:'group', round:14, home:10, away:2, hg:1, ag:2 },
  // Тур 15
  { id:71, season:1, stage:'group', round:15, home:6, away:5, hg:2, ag:0 },
  { id:72, season:1, stage:'group', round:15, home:9, away:3, hg:2, ag:0 },
  { id:73, season:1, stage:'group', round:15, home:4, away:7, hg:0, ag:0 },
  { id:74, season:1, stage:'group', round:15, home:8, away:10, hg:0, ag:2 },
  { id:75, season:1, stage:'group', round:15, home:1, away:2, hg:1, ag:3 },
  // Тур 16
  { id:76, season:1, stage:'group', round:16, home:3, away:6, hg:2, ag:0 },
  { id:77, season:1, stage:'group', round:16, home:7, away:5, hg:0, ag:2 },
  { id:78, season:1, stage:'group', round:16, home:10, away:9, hg:2, ag:1 },
  { id:79, season:1, stage:'group', round:16, home:2, away:4, hg:0, ag:0 },
  { id:80, season:1, stage:'group', round:16, home:1, away:8, hg:7, ag:1 },
  // Тур 17
  { id:81, season:1, stage:'group', round:17, home:6, away:7, hg:3, ag:0 },
  { id:82, season:1, stage:'group', round:17, home:3, away:10, hg:1, ag:1 },
  { id:83, season:1, stage:'group', round:17, home:5, away:2, hg:0, ag:1 },
  { id:84, season:1, stage:'group', round:17, home:9, away:1, hg:1, ag:0 },
  { id:85, season:1, stage:'group', round:17, home:4, away:8, hg:1, ag:0 },
  // Тур 18
  { id:86, season:1, stage:'group', round:18, home:10, away:6, hg:2, ag:1 },
  { id:87, season:1, stage:'group', round:18, home:2, away:7, hg:1, ag:2 },
  { id:88, season:1, stage:'group', round:18, home:1, away:3, hg:4, ag:2 },
  { id:89, season:1, stage:'group', round:18, home:8, away:5, hg:0, ag:2 },
  { id:90, season:1, stage:'group', round:18, home:4, away:9, hg:1, ag:2 },
]

export const SEASON2_MATCHES = [
  // Тур 1
  { id:101, season:2, stage:'group', round:1, home:3, away:1, hg:1, ag:2 },
  { id:102, season:2, stage:'group', round:1, home:4, away:2, hg:2, ag:0 },
  { id:103, season:2, stage:'group', round:1, home:7, away:11, hg:1, ag:2 },
  { id:104, season:2, stage:'group', round:1, home:5, away:6, hg:1, ag:2 },
  { id:105, season:2, stage:'group', round:1, home:12, away:8, hg:2, ag:3 },
  // Тур 2
  { id:106, season:2, stage:'group', round:2, home:1, away:4, hg:1, ag:1 },
  { id:107, season:2, stage:'group', round:2, home:3, away:7, hg:4, ag:1 },
  { id:108, season:2, stage:'group', round:2, home:2, away:5, hg:2, ag:0 },
  { id:109, season:2, stage:'group', round:2, home:11, away:12, hg:5, ag:2 },
  { id:110, season:2, stage:'group', round:2, home:6, away:8, hg:1, ag:1 },
  // Тур 3
  { id:111, season:2, stage:'group', round:3, home:7, away:1, hg:2, ag:3 },
  { id:112, season:2, stage:'group', round:3, home:5, away:4, hg:0, ag:1 },
  { id:113, season:2, stage:'group', round:3, home:12, away:3, hg:1, ag:2 },
  { id:114, season:2, stage:'group', round:3, home:8, away:2, hg:0, ag:0 },
  { id:115, season:2, stage:'group', round:3, home:6, away:11, hg:2, ag:0 },
  // Тур 4
  { id:116, season:2, stage:'group', round:4, home:3, away:1, hg:1, ag:2 },
  { id:117, season:2, stage:'group', round:4, home:7, away:12, hg:3, ag:1 },
  { id:118, season:2, stage:'group', round:4, home:4, away:8, hg:2, ag:0 },
  { id:119, season:2, stage:'group', round:4, home:3, away:2, hg:3, ag:2 },
  { id:120, season:2, stage:'group', round:4, home:6, away:5, hg:2, ag:0 },
  // Тур 5
  { id:121, season:2, stage:'group', round:5, home:12, away:1, hg:1, ag:0 },
  { id:122, season:2, stage:'group', round:5, home:8, away:5, hg:2, ag:2 },
  { id:123, season:2, stage:'group', round:5, home:6, away:7, hg:2, ag:2 },
  { id:124, season:2, stage:'group', round:5, home:11, away:4, hg:2, ag:2 },
  { id:125, season:2, stage:'group', round:5, home:2, away:3, hg:1, ag:1 },
  // Тур 6
  { id:126, season:2, stage:'group', round:6, home:1, away:8, hg:2, ag:2 },
  { id:127, season:2, stage:'group', round:6, home:12, away:6, hg:4, ag:3 },
  { id:128, season:2, stage:'group', round:6, home:5, away:11, hg:2, ag:2 },
  { id:129, season:2, stage:'group', round:6, home:7, away:2, hg:0, ag:1 },
  { id:130, season:2, stage:'group', round:6, home:4, away:3, hg:1, ag:2 },
  // Тур 7
  { id:131, season:2, stage:'group', round:7, home:6, away:4, hg:1, ag:2 },
  { id:132, season:2, stage:'group', round:7, home:11, away:12, hg:0, ag:1 },
  { id:133, season:2, stage:'group', round:7, home:5, away:7, hg:2, ag:3 },
  { id:134, season:2, stage:'group', round:7, home:2, away:3, hg:4, ag:1 },
  { id:135, season:2, stage:'group', round:7, home:1, away:8, hg:1, ag:0 },
  // Тур 8
  { id:136, season:2, stage:'group', round:8, home:4, away:7, hg:2, ag:1 },
  { id:137, season:2, stage:'group', round:8, home:3, away:11, hg:0, ag:1 },
  { id:138, season:2, stage:'group', round:8, home:6, away:2, hg:0, ag:2 },
  { id:139, season:2, stage:'group', round:8, home:8, away:1, hg:2, ag:0 },
  { id:140, season:2, stage:'group', round:8, home:12, away:5, hg:2, ag:2 },
  // Тур 9
  { id:141, season:2, stage:'group', round:9, home:7, away:4, hg:3, ag:0 },
  { id:142, season:2, stage:'group', round:9, home:1, away:11, hg:2, ag:2 },
  { id:143, season:2, stage:'group', round:9, home:8, away:6, hg:2, ag:0 },
  { id:144, season:2, stage:'group', round:9, home:2, away:12, hg:2, ag:0 },
  { id:145, season:2, stage:'group', round:9, home:3, away:5, hg:3, ag:1 },
  // Тур 10
  { id:146, season:2, stage:'group', round:10, home:6, away:1, hg:1, ag:2 },
  { id:147, season:2, stage:'group', round:10, home:11, away:8, hg:0, ag:2 },
  { id:148, season:2, stage:'group', round:10, home:2, away:12, hg:1, ag:1 },
  { id:149, season:2, stage:'group', round:10, home:3, away:5, hg:3, ag:0 },
  { id:150, season:2, stage:'group', round:10, home:4, away:7, hg:2, ag:1 },
  // Тур 11
  { id:151, season:2, stage:'group', round:11, home:1, away:11, hg:0, ag:0 },
  { id:152, season:2, stage:'group', round:11, home:6, away:2, hg:0, ag:2 },
  { id:153, season:2, stage:'group', round:11, home:8, away:3, hg:2, ag:0 },
  { id:154, season:2, stage:'group', round:11, home:12, away:4, hg:2, ag:2 },
  { id:155, season:2, stage:'group', round:11, home:5, away:7, hg:2, ag:3 },
  // Тур 12
  { id:156, season:2, stage:'group', round:12, home:1, away:7, hg:1, ag:1 },
  { id:157, season:2, stage:'group', round:12, home:4, away:5, hg:2, ag:4 },
  { id:158, season:2, stage:'group', round:12, home:3, away:12, hg:2, ag:1 },
  { id:159, season:2, stage:'group', round:12, home:2, away:8, hg:0, ag:1 },
  { id:160, season:2, stage:'group', round:12, home:11, away:6, hg:2, ag:0 },
  // Тур 13
  { id:161, season:2, stage:'group', round:13, home:2, away:1, hg:4, ag:1 },
  { id:162, season:2, stage:'group', round:13, home:3, away:11, hg:0, ag:1 },
  { id:163, season:2, stage:'group', round:13, home:4, away:6, hg:1, ag:1 },
  { id:164, season:2, stage:'group', round:13, home:7, away:8, hg:1, ag:4 },
  { id:165, season:2, stage:'group', round:13, home:5, away:12, hg:2, ag:1 },
  // Тур 14
  { id:166, season:2, stage:'group', round:14, home:1, away:12, hg:0, ag:3 },
  { id:167, season:2, stage:'group', round:14, home:5, away:8, hg:1, ag:0 },
  { id:168, season:2, stage:'group', round:14, home:7, away:6, hg:2, ag:4 },
  { id:169, season:2, stage:'group', round:14, home:4, away:11, hg:1, ag:0 },
  { id:170, season:2, stage:'group', round:14, home:3, away:2, hg:1, ag:0 },
  // Тур 15
  { id:171, season:2, stage:'group', round:15, home:6, away:3, hg:3, ag:0 },
  { id:172, season:2, stage:'group', round:15, home:8, away:12, hg:1, ag:2 },
  { id:173, season:2, stage:'group', round:15, home:2, away:4, hg:3, ag:0 },
  { id:174, season:2, stage:'group', round:15, home:11, away:1, hg:2, ag:0 },
  { id:175, season:2, stage:'group', round:15, home:7, away:5, hg:3, ag:1 },
  // Тур 16
  { id:176, season:2, stage:'group', round:16, home:3, away:6, hg:2, ag:0 },
  { id:177, season:2, stage:'group', round:16, home:7, away:5, hg:0, ag:2 },
  { id:178, season:2, stage:'group', round:16, home:4, away:12, hg:2, ag:0 },
  { id:179, season:2, stage:'group', round:16, home:2, away:11, hg:2, ag:2 },
  { id:180, season:2, stage:'group', round:16, home:8, away:1, hg:0, ag:2 },
  // Тур 17
  { id:181, season:2, stage:'group', round:17, home:1, away:5, hg:3, ag:1 },
  { id:182, season:2, stage:'group', round:17, home:12, away:7, hg:0, ag:0 },
  { id:183, season:2, stage:'group', round:17, home:8, away:4, hg:3, ag:3 },
  { id:184, season:2, stage:'group', round:17, home:6, away:3, hg:3, ag:0 },
  { id:185, season:2, stage:'group', round:17, home:11, away:2, hg:1, ag:3 },
  // Тур 18
  { id:186, season:2, stage:'group', round:18, home:8, away:1, hg:1, ag:2 },
  { id:187, season:2, stage:'group', round:18, home:6, away:12, hg:1, ag:1 },
  { id:188, season:2, stage:'group', round:18, home:11, away:5, hg:2, ag:0 },
  { id:189, season:2, stage:'group', round:18, home:2, away:7, hg:2, ag:2 },
  { id:190, season:2, stage:'group', round:18, home:3, away:4, hg:1, ag:1 },
  // Плей-офф
  { id:191, season:2, stage:'semifinal', round:1, home:3, away:8, hg:2, ag:0 },
  { id:192, season:2, stage:'semifinal', round:1, home:8, away:3, hg:0, ag:5 },
  { id:193, season:2, stage:'semifinal', round:2, home:4, away:2, hg:0, ag:1 },
  { id:194, season:2, stage:'semifinal', round:2, home:2, away:4, hg:3, ag:1 },
  { id:195, season:2, stage:'final', round:1, home:3, away:2, hg:2, ag:1 },
]

export const SEASON3_MATCHES = [
  { id:201, season:3, stage:'group', round:1, home:6, away:13, hg:2, ag:0 },
  { id:202, season:3, stage:'group', round:1, home:8, away:1, hg:0, ag:1 },
  { id:203, season:3, stage:'group', round:1, home:12, away:2, hg:2, ag:2 },
  { id:204, season:3, stage:'group', round:1, home:4, away:7, hg:1, ag:2 },
  { id:205, season:3, stage:'group', round:1, home:11, away:5, hg:0, ag:1 },
  { id:206, season:3, stage:'group', round:2, home:1, away:6, hg:0, ag:3 },
  { id:207, season:3, stage:'group', round:2, home:2, away:13, hg:2, ag:2 },
  { id:208, season:3, stage:'group', round:2, home:7, away:8, hg:2, ag:1 },
  { id:209, season:3, stage:'group', round:2, home:5, away:12, hg:1, ag:0 },
  { id:210, season:3, stage:'group', round:2, home:11, away:4, hg:0, ag:1 },
  { id:211, season:3, stage:'group', round:3, home:6, away:2, hg:3, ag:2 },
  { id:212, season:3, stage:'group', round:3, home:1, away:7, hg:1, ag:0 },
  { id:213, season:3, stage:'group', round:3, home:13, away:5, hg:1, ag:0 },
  { id:214, season:3, stage:'group', round:3, home:8, away:11, hg:3, ag:0 },
  { id:215, season:3, stage:'group', round:3, home:12, away:4, hg:2, ag:1 },
  { id:216, season:3, stage:'group', round:4, home:7, away:6, hg:0, ag:0 },
  { id:217, season:3, stage:'group', round:4, home:5, away:2, hg:0, ag:1 },
  { id:218, season:3, stage:'group', round:4, home:11, away:1, hg:0, ag:1 },
  { id:219, season:3, stage:'group', round:4, home:4, away:13, hg:0, ag:1 },
  { id:220, season:3, stage:'group', round:4, home:12, away:8, hg:1, ag:3 },
  { id:221, season:3, stage:'group', round:5, home:6, away:5, hg:3, ag:3 },
  { id:222, season:3, stage:'group', round:5, home:7, away:11, hg:6, ag:0 },
  { id:223, season:3, stage:'group', round:5, home:2, away:4, hg:1, ag:1 },
  { id:224, season:3, stage:'group', round:5, home:1, away:12, hg:1, ag:1 },
  { id:225, season:3, stage:'group', round:5, home:13, away:8, hg:1, ag:2 },
  { id:226, season:3, stage:'group', round:6, home:11, away:6, hg:0, ag:1 },
  { id:227, season:3, stage:'group', round:6, home:4, away:5, hg:1, ag:1 },
  { id:228, season:3, stage:'group', round:6, home:12, away:7, hg:2, ag:1 },
  { id:229, season:3, stage:'group', round:6, home:8, away:2, hg:1, ag:2 },
  { id:230, season:3, stage:'group', round:6, home:13, away:1, hg:5, ag:3 },
  { id:231, season:3, stage:'group', round:7, home:6, away:4, hg:1, ag:2 },
  { id:232, season:3, stage:'group', round:7, home:11, away:12, hg:0, ag:1 },
  { id:233, season:3, stage:'group', round:7, home:5, away:8, hg:2, ag:0 },
  { id:234, season:3, stage:'group', round:7, home:7, away:13, hg:0, ag:1 },
  { id:235, season:3, stage:'group', round:7, home:2, away:1, hg:2, ag:1 },
  { id:236, season:3, stage:'group', round:8, home:12, away:6, hg:3, ag:2 },
  { id:237, season:3, stage:'group', round:8, home:8, away:4, hg:5, ag:1 },
  { id:238, season:3, stage:'group', round:8, home:13, away:11, hg:1, ag:1 },
  { id:239, season:3, stage:'group', round:8, home:1, away:5, hg:2, ag:1 },
  { id:240, season:3, stage:'group', round:8, home:2, away:7, hg:1, ag:2 },
  { id:241, season:3, stage:'group', round:9, home:6, away:8, hg:1, ag:1 },
  { id:242, season:3, stage:'group', round:9, home:12, away:13, hg:1, ag:1 },
  { id:243, season:3, stage:'group', round:9, home:4, away:1, hg:2, ag:2 },
  { id:244, season:3, stage:'group', round:9, home:11, away:2, hg:1, ag:1 },
  { id:245, season:3, stage:'group', round:9, home:5, away:7, hg:3, ag:0 },
  // Плей-офф
  { id:246, season:3, stage:'quarterfinal', round:1, home:6, away:2, hg:3, ag:2 },
  { id:247, season:3, stage:'quarterfinal', round:1, home:2, away:6, hg:0, ag:0, ph:7, pa:6 },
  { id:248, season:3, stage:'quarterfinal', round:2, home:5, away:1, hg:2, ag:1 },
  { id:249, season:3, stage:'quarterfinal', round:2, home:1, away:5, hg:2, ag:0 },
  { id:250, season:3, stage:'quarterfinal', round:3, home:13, away:7, hg:1, ag:3 },
  { id:251, season:3, stage:'quarterfinal', round:3, home:7, away:13, hg:3, ag:1 },
  { id:252, season:3, stage:'quarterfinal', round:4, home:12, away:8, hg:2, ag:2 },
  { id:253, season:3, stage:'quarterfinal', round:4, home:8, away:12, hg:3, ag:3, ph:2, pa:4 },
  { id:254, season:3, stage:'semifinal', round:1, home:6, away:1, hg:2, ag:1 },
  { id:255, season:3, stage:'semifinal', round:1, home:1, away:6, hg:1, ag:3 },
  { id:256, season:3, stage:'semifinal', round:2, home:7, away:12, hg:3, ag:1 },
  { id:257, season:3, stage:'semifinal', round:2, home:12, away:7, hg:3, ag:3, ph:2, pa:3 },
  { id:258, season:3, stage:'final', round:1, home:6, away:7, hg:2, ag:0 },
]

export const SEASON4_MATCHES = [
  { id:301, season:4, stage:'group', round:1, home:14, away:8, hg:1, ag:1 },
  { id:302, season:4, stage:'group', round:1, home:13, away:5, hg:1, ag:2 },
  { id:303, season:4, stage:'group', round:1, home:2, away:3, hg:5, ag:0 },
  { id:304, season:4, stage:'group', round:1, home:12, away:4, hg:0, ag:1 },
  { id:305, season:4, stage:'group', round:1, home:15, away:11, hg:1, ag:1 },
  { id:306, season:4, stage:'group', round:2, home:5, away:14, hg:1, ag:2 },
  { id:307, season:4, stage:'group', round:2, home:3, away:8, hg:1, ag:2 },
  { id:308, season:4, stage:'group', round:2, home:4, away:13, hg:2, ag:5 },
  { id:309, season:4, stage:'group', round:2, home:11, away:2, hg:4, ag:5 },
  { id:310, season:4, stage:'group', round:2, home:15, away:12, hg:1, ag:0 },
  { id:311, season:4, stage:'group', round:3, home:14, away:3, hg:2, ag:1 },
  { id:312, season:4, stage:'group', round:3, home:5, away:4, hg:2, ag:2 },
  { id:313, season:4, stage:'group', round:3, home:8, away:11, hg:2, ag:1 },
  { id:314, season:4, stage:'group', round:3, home:13, away:15, hg:1, ag:2 },
  { id:315, season:4, stage:'group', round:3, home:2, away:12, hg:1, ag:2 },
  { id:316, season:4, stage:'group', round:4, home:4, away:14, hg:3, ag:1 },
  { id:317, season:4, stage:'group', round:4, home:11, away:3, hg:0, ag:1 },
  { id:318, season:4, stage:'group', round:4, home:15, away:5, hg:2, ag:0 },
  { id:319, season:4, stage:'group', round:4, home:12, away:8, hg:0, ag:2 },
  { id:320, season:4, stage:'group', round:4, home:2, away:13, hg:1, ag:1 },
  { id:321, season:4, stage:'group', round:5, home:14, away:11, hg:0, ag:0 },
  { id:322, season:4, stage:'group', round:5, home:4, away:15, hg:1, ag:3 },
  { id:323, season:4, stage:'group', round:5, home:3, away:12, hg:0, ag:1 },
  { id:324, season:4, stage:'group', round:5, home:5, away:2, hg:0, ag:0 },
  { id:325, season:4, stage:'group', round:5, home:8, away:13, hg:0, ag:2 },
  { id:326, season:4, stage:'group', round:6, home:15, away:14, hg:1, ag:2 },
  { id:327, season:4, stage:'group', round:6, home:12, away:11, hg:1, ag:0 },
  { id:328, season:4, stage:'group', round:6, home:2, away:4, hg:2, ag:2 },
  { id:329, season:4, stage:'group', round:6, home:13, away:3, hg:0, ag:3 },
  { id:330, season:4, stage:'group', round:6, home:8, away:5, hg:2, ag:1 },
  { id:331, season:4, stage:'group', round:7, home:14, away:12, hg:1, ag:1 },
  { id:332, season:4, stage:'group', round:7, home:15, away:2, hg:1, ag:0 },
  { id:333, season:4, stage:'group', round:7, home:11, away:13, hg:1, ag:1 },
  { id:334, season:4, stage:'group', round:7, home:4, away:8, hg:2, ag:0 },
  { id:335, season:4, stage:'group', round:7, home:3, away:5, hg:0, ag:1 },
  { id:336, season:4, stage:'group', round:8, home:2, away:14, hg:1, ag:1 },
  { id:337, season:4, stage:'group', round:8, home:13, away:12, hg:1, ag:0 },
  { id:338, season:4, stage:'group', round:8, home:8, away:15, hg:2, ag:1 },
  { id:339, season:4, stage:'group', round:8, home:5, away:11, hg:2, ag:2 },
  { id:340, season:4, stage:'group', round:8, home:3, away:4, hg:2, ag:0 },
  { id:341, season:4, stage:'group', round:9, home:14, away:13, hg:0, ag:1 },
  { id:342, season:4, stage:'group', round:9, home:2, away:8, hg:0, ag:1 },
  { id:343, season:4, stage:'group', round:9, home:12, away:5, hg:1, ag:0 },
  { id:344, season:4, stage:'group', round:9, home:15, away:3, hg:1, ag:0 },
  { id:345, season:4, stage:'group', round:9, home:11, away:4, hg:1, ag:1 },
  // Плей-офф
  { id:346, season:4, stage:'quarterfinal', round:1, home:13, away:4, hg:4, ag:2 },
  { id:347, season:4, stage:'quarterfinal', round:1, home:4, away:13, hg:3, ag:2 },
  { id:348, season:4, stage:'quarterfinal', round:4, home:14, away:12, hg:1, ag:2 },
  { id:349, season:4, stage:'quarterfinal', round:4, home:12, away:14, hg:1, ag:0 },
  { id:350, season:4, stage:'semifinal', round:1, home:15, away:13, hg:2, ag:0 },
  { id:351, season:4, stage:'semifinal', round:1, home:13, away:15, hg:1, ag:3 },
  { id:352, season:4, stage:'semifinal', round:2, home:8, away:12, hg:0, ag:0 },
  { id:353, season:4, stage:'semifinal', round:2, home:12, away:8, hg:1, ag:1, ph:3, pa:4 },
  { id:354, season:4, stage:'third_place', round:1, home:13, away:12, hg:1, ag:2 },
  { id:355, season:4, stage:'final', round:1, home:15, away:8, hg:2, ag:0 },
]

export const SEASON5_MATCHES = [
  // Тур 1
  { id:501, season:5, stage:'group', round:1, home:2, away:16, hg:1, ag:4 },
  { id:502, season:5, stage:'group', round:1, home:3, away:15, hg:1, ag:2 },
  { id:503, season:5, stage:'group', round:1, home:4, away:17, hg:3, ag:3 },
  { id:504, season:5, stage:'group', round:1, home:8, away:13, hg:0, ag:1 },
  { id:505, season:5, stage:'group', round:1, home:5, away:14, hg:3, ag:3 },
  { id:506, season:5, stage:'group', round:1, home:12, away:11, hg:3, ag:0 },
  // Тур 2
  { id:507, season:5, stage:'group', round:2, home:15, away:2, hg:0, ag:1 },
  { id:508, season:5, stage:'group', round:2, home:17, away:16, hg:3, ag:0 },
  { id:509, season:5, stage:'group', round:2, home:13, away:3, hg:0, ag:2 },
  { id:510, season:5, stage:'group', round:2, home:14, away:4, hg:1, ag:1 },
  { id:511, season:5, stage:'group', round:2, home:11, away:8, hg:0, ag:0 },
  { id:512, season:5, stage:'group', round:2, home:12, away:5, hg:1, ag:0 },
  // Тур 3
  { id:513, season:5, stage:'group', round:3, home:2, away:17, hg:3, ag:2 },
  { id:514, season:5, stage:'group', round:3, home:15, away:13, hg:2, ag:0 },
  { id:515, season:5, stage:'group', round:3, home:16, away:14, hg:1, ag:0 },
  { id:516, season:5, stage:'group', round:3, home:3, away:11, hg:3, ag:1 },
  { id:517, season:5, stage:'group', round:3, home:4, away:12, hg:2, ag:3 },
  { id:518, season:5, stage:'group', round:3, home:8, away:5, hg:1, ag:1 },
  // Тур 4
  { id:519, season:5, stage:'group', round:4, home:13, away:2, hg:2, ag:3 },
  { id:520, season:5, stage:'group', round:4, home:14, away:17, hg:2, ag:1 },
  { id:521, season:5, stage:'group', round:4, home:11, away:15, hg:1, ag:1 },
  { id:522, season:5, stage:'group', round:4, home:12, away:16, hg:0, ag:1 },
  { id:523, season:5, stage:'group', round:4, home:5, away:3, hg:0, ag:1 },
  { id:524, season:5, stage:'group', round:4, home:8, away:4, hg:3, ag:1 },
  // Тур 5
  { id:525, season:5, stage:'group', round:5, home:2, away:14, hg:1, ag:2 },
  { id:526, season:5, stage:'group', round:5, home:13, away:11, hg:2, ag:2 },
  { id:527, season:5, stage:'group', round:5, home:17, away:12, hg:2, ag:2 },
  { id:528, season:5, stage:'group', round:5, home:15, away:5, hg:0, ag:0 },
  { id:529, season:5, stage:'group', round:5, home:16, away:8, hg:3, ag:1 },
  { id:530, season:5, stage:'group', round:5, home:3, away:4, hg:2, ag:1 },
  // Тур 6
  { id:531, season:5, stage:'group', round:6, home:11, away:2, hg:3, ag:1 },
  { id:532, season:5, stage:'group', round:6, home:12, away:14, hg:1, ag:1 },
  { id:533, season:5, stage:'group', round:6, home:5, away:13, hg:2, ag:1 },
  { id:534, season:5, stage:'group', round:6, home:8, away:17, hg:1, ag:2 },
  { id:535, season:5, stage:'group', round:6, home:4, away:15, hg:1, ag:0 },
  { id:536, season:5, stage:'group', round:6, home:3, away:16, hg:2, ag:0 },
  // Тур 7
  { id:537, season:5, stage:'group', round:7, home:2, away:12, hg:3, ag:0 },
  { id:538, season:5, stage:'group', round:7, home:11, away:5, hg:1, ag:0 },
  { id:539, season:5, stage:'group', round:7, home:14, away:8, hg:2, ag:0 },
  { id:540, season:5, stage:'group', round:7, home:13, away:4, hg:1, ag:1 },
  { id:541, season:5, stage:'group', round:7, home:17, away:3, hg:0, ag:0 },
  { id:542, season:5, stage:'group', round:7, home:15, away:16, hg:1, ag:2 },
  // Тур 8
  { id:543, season:5, stage:'group', round:8, home:5, away:2, hg:2, ag:1 },
  { id:544, season:5, stage:'group', round:8, home:8, away:12, hg:1, ag:1 },
  { id:545, season:5, stage:'group', round:8, home:4, away:11, hg:2, ag:2 },
  { id:546, season:5, stage:'group', round:8, home:3, away:14, hg:1, ag:1 },
  { id:547, season:5, stage:'group', round:8, home:16, away:13, hg:1, ag:2 },
  { id:548, season:5, stage:'group', round:8, home:15, away:17, hg:0, ag:0 },
  // Тур 9
  { id:549, season:5, stage:'group', round:9, home:2, away:8, hg:3, ag:0 },
  { id:550, season:5, stage:'group', round:9, home:5, away:4, hg:2, ag:3 },
  { id:551, season:5, stage:'group', round:9, home:12, away:3, hg:0, ag:1 },
  { id:552, season:5, stage:'group', round:9, home:11, away:16, hg:1, ag:3 },
  { id:553, season:5, stage:'group', round:9, home:14, away:15, hg:1, ag:3 },
  { id:554, season:5, stage:'group', round:9, home:13, away:17, hg:4, ag:3 },
  // Тур 10
  { id:555, season:5, stage:'group', round:10, home:4, away:2, hg:3, ag:2 },
  { id:556, season:5, stage:'group', round:10, home:3, away:8, hg:1, ag:2 },
  { id:557, season:5, stage:'group', round:10, home:16, away:5, hg:0, ag:1 },
  { id:558, season:5, stage:'group', round:10, home:15, away:12, hg:1, ag:2 },
  { id:559, season:5, stage:'group', round:10, home:17, away:11, hg:1, ag:2 },
  { id:560, season:5, stage:'group', round:10, home:13, away:14, hg:0, ag:2 },
  // Тур 11
  { id:561, season:5, stage:'group', round:11, home:2, away:3, hg:1, ag:0 },
  { id:562, season:5, stage:'group', round:11, home:4, away:16, hg:2, ag:1 },
  { id:563, season:5, stage:'group', round:11, home:8, away:15, hg:1, ag:1 },
  { id:564, season:5, stage:'group', round:11, home:5, away:17, hg:2, ag:2 },
  { id:565, season:5, stage:'group', round:11, home:12, away:13, hg:1, ag:2 },
  { id:566, season:5, stage:'group', round:11, home:11, away:14, hg:2, ag:4 },
  // Плей-офф
  { id:567, season:5, stage:'quarterfinal', round:1, home:3, away:15, hg:1, ag:2 },
  { id:568, season:5, stage:'quarterfinal', round:1, home:15, away:3, hg:0, ag:2 },
  { id:569, season:5, stage:'quarterfinal', round:2, home:16, away:4, hg:2, ag:5 },
  { id:570, season:5, stage:'quarterfinal', round:2, home:4, away:16, hg:4, ag:1 },
  { id:571, season:5, stage:'quarterfinal', round:3, home:2, away:12, hg:0, ag:4 },
  { id:572, season:5, stage:'quarterfinal', round:3, home:12, away:2, hg:1, ag:1 },
  { id:573, season:5, stage:'quarterfinal', round:4, home:14, away:13, hg:2, ag:3 },
  { id:574, season:5, stage:'quarterfinal', round:4, home:13, away:14, hg:0, ag:2 },
  { id:575, season:5, stage:'semifinal', round:1, home:3, away:4, hg:1, ag:2 },
  { id:576, season:5, stage:'semifinal', round:1, home:4, away:3, hg:1, ag:1 },
  { id:577, season:5, stage:'semifinal', round:2, home:12, away:14, hg:0, ag:3 },
  { id:578, season:5, stage:'semifinal', round:2, home:14, away:12, hg:0, ag:1 },
  { id:579, season:5, stage:'third_place', round:1, home:3, away:12, hg:1, ag:2 },
  { id:580, season:5, stage:'final', round:1, home:4, away:14, hg:3, ag:1 },
]

export const ALL_MATCHES = [
  ...SEASON1_MATCHES,
  ...SEASON2_MATCHES,
  ...SEASON3_MATCHES,
  ...SEASON4_MATCHES,
  ...SEASON5_MATCHES,
]

// Утилиты
export function getPlayer(id) {
  return PLAYERS.find(p => p.id === id)
}

export function getPlayerByName(name) {
  return PLAYERS.find(p => p.name === name)
}

export function getSeasonMatches(seasonId, stage = null) {
  return ALL_MATCHES.filter(m => 
    m.season === seasonId && (stage ? m.stage === stage : true)
  )
}

export function computeGroupTable(seasonId) {
  const matches = getSeasonMatches(seasonId, 'group')
  const season = SEASONS.find(s => s.id === seasonId)
  const table = {}

  season.participants.forEach(pid => {
    table[pid] = { playerId: pid, played:0, wins:0, draws:0, losses:0, gf:0, ga:0, points:0 }
  })

  matches.forEach(m => {
    const h = table[m.home], a = table[m.away]
    if (!h || !a) return
    h.played++; a.played++
    h.gf += m.hg; h.ga += m.ag
    a.gf += m.ag; a.ga += m.hg
    if (m.hg > m.ag) { h.wins++; h.points += 3; a.losses++ }
    else if (m.hg < m.ag) { a.wins++; a.points += 3; h.losses++ }
    else { h.draws++; a.draws++; h.points++; a.points++ }
  })

  return Object.values(table).sort((a, b) => {
    if (b.points !== a.points) return b.points - a.points
    const diff = (b.gf - b.ga) - (a.gf - a.ga)
    if (diff !== 0) return diff
    return b.gf - a.gf
  })
}

export function getPlayerAllTimeStats(playerId) {
  const playerMatches = ALL_MATCHES.filter(m =>
    (m.home === playerId || m.away === playerId) && m.stage === 'group'
  )
  let played = 0, wins = 0, draws = 0, losses = 0, gf = 0, ga = 0
  playerMatches.forEach(m => {
    const isHome = m.home === playerId
    const myG = isHome ? m.hg : m.ag
    const oppG = isHome ? m.ag : m.hg
    played++; gf += myG; ga += oppG
    if (myG > oppG) wins++
    else if (myG === oppG) draws++
    else losses++
  })
  return { played, wins, draws, losses, gf, ga }
}

export function getH2H(p1Id, p2Id) {
  const matches = ALL_MATCHES.filter(m =>
    (m.home === p1Id && m.away === p2Id) || (m.home === p2Id && m.away === p1Id)
  )
  let wins = 0, draws = 0, losses = 0, gf = 0, ga = 0
  matches.forEach(m => {
    const isHome = m.home === p1Id
    const myG = isHome ? m.hg : m.ag
    const oppG = isHome ? m.ag : m.hg
    gf += myG; ga += oppG
    if (myG > oppG) wins++
    else if (myG === oppG) draws++
    else losses++
  })
  return { wins, draws, losses, gf, ga, matches }
}

// ── Лучший бомбардир сезона (только групповой этап) ──
export function getSeasonTopScorer(seasonId) {
  const matches = getSeasonMatches(seasonId, 'group')
  const goals = {}
  matches.forEach(m => {
    goals[m.home] = (goals[m.home] || 0) + m.hg
    goals[m.away] = (goals[m.away] || 0) + m.ag
  })
  const sorted = Object.entries(goals).sort((a, b) => b[1] - a[1])
  if (sorted.length === 0) return null
  return { playerId: Number(sorted[0][0]), goals: sorted[0][1] }
}

// ── Все золотые бутсы игрока за историю ──
export function getPlayerGoldenBoots(playerId) {
  return SEASONS.filter(s => getSeasonTopScorer(s.id)?.playerId === playerId)
}

// ── Рейтинг бомбардиров за всю историю (только групповой этап) ──
export function getAllTimeTopScorers() {
  const goals = {}
  ALL_MATCHES.filter(m => m.stage === 'group').forEach(m => {
    goals[m.home] = (goals[m.home] || 0) + m.hg
    goals[m.away] = (goals[m.away] || 0) + m.ag
  })
  return Object.entries(goals)
    .map(([id, g]) => ({ playerId: Number(id), goals: g }))
    .sort((a, b) => b.goals - a.goals)
}

// ── НОВАЯ формула общего рейтинга ──
// Золото=3, Серебро=2, Бронза=1
// + 0.5 за участие в сезоне
// + 0.5 за попадание в плей-офф
// + 1.0 за золотую бутсу сезона
// + 0.05 за каждую победу в группе
// + 0.02 за каждый забитый гол (в группе)
export function computeOverallRating() {
  const result = {}

  PLAYERS.forEach(p => {
    result[p.id] = {
      playerId: p.id, gold: 0, silver: 0, bronze: 0,
      seasonsPlayed: 0, playoffReached: 0, goldenBoots: 0,
      wins: 0, goals: 0, points: 0,
    }
  })

  SEASONS.forEach(s => {
    s.participants.forEach(pid => {
      if (!result[pid]) return
      result[pid].seasonsPlayed++
    })
    if (result[s.gold])   result[s.gold].gold++
    if (result[s.silver]) result[s.silver].silver++
    if (result[s.bronze]) result[s.bronze].bronze++

    // Попадание в плей-офф — берём топ-N участников группового этапа
    // Сезон 1 — без плей-офф, сезоны 2-3 — топ 4, сезон 4 — топ 6
    const playoffSizes = { 1: 0, 2: 4, 3: 4, 4: 6, 5: 8 }
    const pfSize = playoffSizes[s.id] || 0
    if (pfSize > 0) {
      const table = computeGroupTable(s.id)
      table.slice(0, pfSize).forEach(row => {
        if (result[row.playerId]) result[row.playerId].playoffReached++
      })
    }

    // Золотая бутса сезона
    const topScorer = getSeasonTopScorer(s.id)
    if (topScorer && result[topScorer.playerId]) {
      result[topScorer.playerId].goldenBoots++
    }
  })

  ALL_MATCHES.filter(m => m.stage === 'group').forEach(m => {
    if (result[m.home]) {
      result[m.home].goals += m.hg
      if (m.hg > m.ag) result[m.home].wins++
    }
    if (result[m.away]) {
      result[m.away].goals += m.ag
      if (m.ag > m.hg) result[m.away].wins++
    }
  })

  Object.values(result).forEach(r => {
    r.points =
      r.gold * 3 + r.silver * 2 + r.bronze * 1 +
      r.seasonsPlayed * 0.5 +
      r.playoffReached * 0.5 +
      r.goldenBoots * 1.0 +
      r.wins * 0.05 +
      r.goals * 0.02
    r.points = Math.round(r.points * 100) / 100
  })

  return Object.values(result)
    .filter(r => r.seasonsPlayed > 0)
    .sort((a, b) => b.points - a.points)
}

// ── Все награды игрока (медали + золотые бутсы) для "зала наград" ──
export function getPlayerAwards(playerId) {
  const medals = SEASONS.filter(s => s.gold === playerId || s.silver === playerId || s.bronze === playerId)
    .map(s => ({
      seasonId: s.id,
      seasonName: s.name,
      type: s.gold === playerId ? 'gold' : s.silver === playerId ? 'silver' : 'bronze',
    }))

  const goldenBoots = getPlayerGoldenBoots(playerId).map(s => ({
    seasonId: s.id,
    seasonName: s.name,
    goals: getSeasonTopScorer(s.id).goals,
  }))

  return { medals, goldenBoots }
}


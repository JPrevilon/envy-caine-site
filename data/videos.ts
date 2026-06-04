export type Video = {
  title: string;
  videoId: string;
  url: string;
  tag?: string;
  featured?: boolean;
  localThumb?: string;
};

export const featuredVideos: Video[] = [
  {
    title: 'Marathon',
    videoId: 'sqXzhfGaKuI',
    url: 'https://www.youtube.com/watch?v=sqXzhfGaKuI',
    tag: 'Newest Release',
    featured: true
  },
  {
    title: 'Talkin Spicy',
    videoId: 'BZjl4B1VIvE',
    url: 'https://www.youtube.com/watch?v=BZjl4B1VIvE',
    tag: 'Biggest Song',
    featured: true
  },
  {
    title: 'Target Practice',
    videoId: 'WbMknL1MB_M',
    url: 'https://youtu.be/WbMknL1MB_M?si=f2Fi8OQs2rlyE7Rs',
    tag: 'Best Video',
    featured: true
  },
  {
    title: 'On The Radar Freestyle',
    videoId: '7C79C76-mFo',
    url: 'https://youtu.be/7C79C76-mFo?si=u_qJLyqmb5mkjby0',
    tag: 'Homepage Feature',
    featured: true,
    localThumb: '/assets/video-thumbnails/on-the-radar-freestyle.webp'
  },
  {
    title: 'Never Had',
    videoId: 'oaBGr2rddjc',
    url: 'https://youtu.be/oaBGr2rddjc?si=2ks5Aus3Sro3YS1w',
    tag: 'With Nas Blixky'
  },
  {
    title: 'Bankroll',
    videoId: 'jG3enShZiC4',
    url: 'https://youtu.be/jG3enShZiC4?si=YH17rQtc-B-SDfNQ',
    tag: 'With Nas Blixky'
  },
  {
    title: 'Situations',
    videoId: '3VN8J_TYaQ8',
    url: 'https://youtu.be/3VN8J_TYaQ8?si=HdHJW9CwYa8si_9G',
    tag: 'Situation Gang'
  }
];

export const curatedVideoLinks: Video[] = [
  ...featuredVideos,
  { title: 'Ready or Not', videoId: '6j01DdlCiNc', url: 'https://youtu.be/6j01DdlCiNc?si=hRss9xNdB9VSLEqG' },
  { title: 'Situation 4', videoId: 'yJ8qk1SA1AE', url: 'https://youtu.be/yJ8qk1SA1AE?si=gCgr2AkTIuJz34dE' },
  { title: 'Grippin 44z', videoId: 'BlYgv-mBkpc', url: 'https://youtu.be/BlYgv-mBkpc?si=WKhiF-SObqT44W8-' },
  { title: 'Set Trippin (Twirl Mix)', videoId: 'JzdM3hAM6_8', url: 'https://youtu.be/JzdM3hAM6_8?si=TFtOf0LIO_ULcWj2' },
  { title: 'Controversy', videoId: 'hwLZ0-cFsqA', url: 'https://youtu.be/hwLZ0-cFsqA?si=GlxptDv5-WfAHIIH' },
  { title: 'Drop A Bomb', videoId: 'dGcAXZRseP8', url: 'https://youtu.be/dGcAXZRseP8?si=MYYxWBQZrQQEVZpC' },
  { title: 'What More Can I Say / What We Do', videoId: 's3lFIl7Pujg', url: 'https://youtu.be/s3lFIl7Pujg?si=U9o3hpRMjoMKXqZB' },
  { title: 'My City', videoId: 'ly33kv2ECQ4', url: 'https://youtu.be/ly33kv2ECQ4?si=bQyZQiksXZf3lR74' },
  { title: 'Song Cry', videoId: 'zk-q3L8mUNQ', url: 'https://youtu.be/zk-q3L8mUNQ?si=MQyxg51MSK7oCohX' }
];

export const youtubeChannel = 'https://www.youtube.com/channel/UCw9no6TlDStixPkBWr5WdAg';

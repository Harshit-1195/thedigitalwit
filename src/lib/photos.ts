// Every photo on the agency pages, in one place. Pages, the image sitemap, Open Graph share cards
// and structured data all read from here, so alt text, captions and sizes stay consistent.
// Files live in public/photos/ with descriptive, keyword-led names (Google reads file names).
// Source: Pexels (free for commercial use, no attribution required: https://www.pexels.com/license/).

export type Photo = {
  src: string;
  /** What is in the picture, for screen readers and image search. */
  alt: string;
  /** Short visible caption that ties the picture to the topic. */
  caption: string;
  width: number;
  height: number;
};

const p = (file: string, width: number, height: number, alt: string, caption: string): Photo => ({ src: `/photos/${file}.jpg`, width, height, alt, caption });

export const PHOTOS = {
  ctvFamily: p("connected-tv-advertising-family-watching-streaming-tv", 1600, 2400, "A family relaxing on the sofa watching streaming TV together", "Connected TV reaches households on the biggest screen at home."),
  ctvCouple: p("connected-tv-couple-watching-streaming-service", 2000, 1333, "A couple on the sofa watching a streaming service on a big smart TV", "CTV ads run inside the streaming apps people choose to watch."),
  doohBillboard: p("digital-out-of-home-3d-billboard-city-night", 1600, 1067, "A giant 3D digital billboard lighting up a city plaza at night", "Digital out-of-home: screens in the real world, bought programmatically."),
  socialPhone: p("paid-social-advertising-woman-scrolling-phone", 1600, 2400, "A young woman scrolling her social feed on her phone", "Paid social meets people in the feeds they check every day."),
  socialFriends: p("friends-laughing-social-media-smartphone", 2000, 1333, "Three friends laughing together over a smartphone at home", "Social works when ads feel like part of the conversation."),
  retailShopping: p("retail-media-online-shopping-laptop-card", 1600, 1067, "A woman shopping online on her laptop with a card in hand", "Retail media reaches shoppers at the moment they buy."),
  retailDelivery: p("ecommerce-delivery-packages-doorstep", 2000, 1333, "E-commerce delivery parcels waiting on a doorstep", "Retail media is judged on orders delivered, not clicks."),
  audioHeadphones: p("digital-audio-advertising-woman-headphones", 1600, 2154, "A smiling woman enjoying music on her headphones", "Digital audio reaches people when screens can't."),
  audioPodcast: p("podcast-advertising-studio-recording", 2000, 1333, "Two hosts recording a podcast in a studio with microphones", "Podcast and streaming audio ads, heard in trusted voices."),
  programmaticData: p("programmatic-advertising-campaign-analytics", 1600, 1067, "Campaign charts and analytics on paper, a phone and a laptop", "Programmatic buying runs on data, not guesswork."),
  programmaticDesk: p("programmatic-trading-desk-analyst-monitors", 2000, 1335, "An analyst monitoring live campaign charts across several screens", "Live bids, pacing and quality checked across every campaign."),
  earnedCreator: p("earned-media-creator-filming-video", 1600, 2400, "A smiling creator filming a video with a ring light", "Creators turn brand stories into content people share."),
  earnedPress: p("digital-pr-press-interview-journalists", 2000, 1333, "A spokesperson answering journalists' questions at a press interview", "Digital PR earns coverage in the titles your buyers read."),
  investmentTeam: p("media-investment-team-performance-dashboard", 1600, 900, "A marketing team reviewing a performance dashboard together", "Media budgets managed against business results."),
  teamMeeting: p("b2b-marketing-team-campaign-presentation", 1600, 900, "A team presenting campaign results in a meeting room", "Plans built with your team, reported in business terms."),
  timesSquare: p("geotargeting-times-square-crowd-billboards", 1600, 1067, "Crowds and digital billboards in Times Square", "Geotargeting puts ads where your buyers are."),
  mapPhone: p("geofencing-smartphone-map-location", 2000, 2657, "A hand holding a smartphone showing a city map", "Geofencing reaches devices inside the places that matter."),
  dubai: p("dubai-skyline-burj-khalifa-media-buying", 1400, 1750, "Dubai's skyline and the Burj Khalifa on a clear day", "Dubai and the UAE: campaigns in Arabic and English."),
  london: p("london-skyline-river-thames-media-buying", 1400, 927, "The London skyline and the Shard along the River Thames on a sunny day", "London: campaigns across the UK and Europe."),
  newYork: p("new-york-manhattan-skyline-advertising-agency", 1400, 1878, "Aerial view of the Midtown Manhattan skyline in New York on a clear day", "New York: reaching buyers across the Americas."),
  mumbai: p("mumbai-taj-mahal-palace-hotel-advertising", 1400, 933, "The Taj Mahal Palace hotel on the Mumbai waterfront by day", "Mumbai: mobile-first campaigns across India."),
  tokyo: p("tokyo-skyline-tokyo-tower-advertising", 1400, 765, "The Tokyo skyline and Tokyo Tower across the bay under a blue sky", "Tokyo: premium digital and DOOH across Japan."),
  shanghai: p("shanghai-pudong-skyline-advertising", 1400, 933, "The Pudong skyline and Oriental Pearl Tower in Shanghai by day", "Shanghai: reaching Chinese consumers at home and abroad."),
  singapore: p("singapore-marina-bay-sands-advertising", 1400, 933, "Aerial view of Marina Bay Sands and the Singapore waterfront by day", "Singapore: a hub for campaigns across Southeast Asia."),
  saoPaulo: p("sao-paulo-skyline-brazil-advertising", 1400, 1867, "The dense São Paulo skyline in Brazil under a blue sky", "São Paulo: campaigns across Brazil and Latin America."),
  moscow: p("moscow-city-skyscrapers-advertising", 1400, 1750, "The Moscow City business district skyscrapers by day", "Moscow: local platforms and buying routes across the CIS."),
  socialFeed: p("social-media-advertising-feed-on-smartphone", 1800, 2700, "Close-up of a hand scrolling a social media feed on a smartphone", "Thumb-stopping creative, placed in the feeds your buyers scroll."),
  appInstalls: p("app-install-campaigns-smartphone-apps", 1400, 1050, "A hand holding a smartphone with a home screen full of apps", "App install campaigns, judged on users who stay and pay."),
  growthDesk: p("growth-marketing-ppc-lead-generation-desk", 1800, 1201, "A marketer at a desk working on a digital marketing campaign", "Search, lead gen and demand gen run as one performance engine."),
  investmentAnalyst: p("media-investment-analyst-reviewing-results", 1400, 933, "An analyst reviewing campaign results and spend at her desk", "Every dollar tracked against plan and return."),
  budgetReview: p("media-budget-review-team-presentation", 1800, 1168, "A team reviewing a media performance dashboard on a big screen", "Monthly and quarterly reviews decide where budget moves next."),
  ctvRemote: p("connected-tv-remote-control-streaming", 1400, 2086, "A hand pointing a TV remote at a streaming screen", "Viewers choose the show; CTV puts your ad inside it."),
  ctvLivingRoom: p("smart-tv-living-room-ctv-advertising", 1800, 1200, "A smart TV showing streaming content in a bright living room", "The living-room screen, now bought like digital."),
  audioListener: p("digital-audio-listener-headphones-city", 1400, 933, "A man in headphones crossing a city street", "Audio follows people on the move, when screens can't."),
  podcastHosts: p("podcast-hosts-recording-studio-advertising", 1800, 1200, "Two podcast hosts recording a conversation in a dark studio", "Host-read and programmatic podcast ads in trusted shows."),
  courier: p("ecommerce-courier-delivering-parcels", 1800, 1200, "A courier carrying a stack of e-commerce parcels", "Retail media is judged on orders delivered, not clicks."),
  shibuya: p("dooh-advertising-shibuya-tokyo-screens", 1400, 942, "Digital billboards lighting up Shibuya Crossing in Tokyo", "Digital screens where crowds gather, bought programmatically."),
  airport: p("airport-digital-screens-dooh-advertising", 1800, 1199, "Travellers walking under digital screens in an airport terminal", "Airports, malls and transit: high-value audiences on the move."),
  newspaper: p("digital-pr-business-newspaper-coverage", 1800, 1209, "A person reading the business section of a newspaper", "Coverage in the titles your buyers already read."),
  shoppingStreet: p("geotargeting-busy-shopping-street-crowd", 1400, 933, "A busy shopping street crowded with people", "Location targeting reaches people where they shop and spend."),
} satisfies Record<string, Photo>;

/** Homepage photos, one per slot. */
export const HOME_PHOTOS = {
  hero: PHOTOS.ctvFamily,
  channel: PHOTOS.doohBillboard,
  premium: PHOTOS.audioHeadphones,
  investment: PHOTOS.investmentTeam,
  sectors: PHOTOS.teamMeeting,
  faq: PHOTOS.timesSquare,
};

/** Per service page: a portrait photo beside the headline and a wide banner below it. */
export const SERVICE_PHOTOS: Record<string, { hero: Photo; banner: Photo }> = {
  programmatic: { hero: PHOTOS.programmaticData, banner: PHOTOS.programmaticDesk },
  social: { hero: PHOTOS.socialPhone, banner: PHOTOS.socialFeed },
  "growth-marketing": { hero: PHOTOS.appInstalls, banner: PHOTOS.growthDesk },
  ctv: { hero: PHOTOS.ctvRemote, banner: PHOTOS.ctvLivingRoom },
  audio: { hero: PHOTOS.audioListener, banner: PHOTOS.podcastHosts },
  "retail-media": { hero: PHOTOS.retailShopping, banner: PHOTOS.courier },
  dooh: { hero: PHOTOS.shibuya, banner: PHOTOS.airport },
  "earned-media": { hero: PHOTOS.earnedCreator, banner: PHOTOS.newspaper },
};

/** Cities we run campaigns in, shown on the homepage "Where we work" section. */
export const CITIES: { photo: Photo; city: string; country: string }[] = [
  { photo: PHOTOS.london, city: "London", country: "United Kingdom" },
  { photo: PHOTOS.dubai, city: "Dubai", country: "United Arab Emirates" },
  { photo: PHOTOS.newYork, city: "New York", country: "United States" },
  { photo: PHOTOS.mumbai, city: "Mumbai", country: "India" },
  { photo: PHOTOS.tokyo, city: "Tokyo", country: "Japan" },
  { photo: PHOTOS.shanghai, city: "Shanghai", country: "China" },
  { photo: PHOTOS.singapore, city: "Singapore", country: "Singapore" },
  { photo: PHOTOS.saoPaulo, city: "São Paulo", country: "Brazil" },
  { photo: PHOTOS.moscow, city: "Moscow", country: "Russia" },
];

/** The homepage gallery: one big picture per channel, each linking to its service page. */
export const HOME_GALLERY: { photo: Photo; slug: string; label: string }[] = [
  { photo: PHOTOS.ctvCouple, slug: "ctv", label: "Connected TV" },
  { photo: PHOTOS.audioPodcast, slug: "audio", label: "Podcasts & audio" },
  { photo: PHOTOS.socialFriends, slug: "social", label: "Paid social" },
  { photo: PHOTOS.earnedPress, slug: "earned-media", label: "Digital PR" },
  { photo: PHOTOS.retailDelivery, slug: "retail-media", label: "Retail media" },
];

export const TARGETING_PHOTOS = { hero: PHOTOS.shoppingStreet, banner: PHOTOS.mapPhone };
export const INVESTMENT_PHOTOS = { hero: PHOTOS.investmentAnalyst, banner: PHOTOS.budgetReview };

/** Photos shown on each page, for the image sitemap and share cards. */
export function photosForPath(path: string): Photo[] {
  if (path === "/") return [...Object.values(HOME_PHOTOS), ...HOME_GALLERY.map((g) => g.photo), ...CITIES.map((c) => c.photo)];
  if (path === "/targeting") return [TARGETING_PHOTOS.hero, TARGETING_PHOTOS.banner];
  if (path === "/media-investment") return [INVESTMENT_PHOTOS.hero, INVESTMENT_PHOTOS.banner];
  const slug = path.match(/^\/services\/([^/]+)$/)?.[1];
  const s = slug ? SERVICE_PHOTOS[slug] : undefined;
  return s ? [s.banner, s.hero] : [];
}

export type Idol = {
  id: string;           // slug: "stagename-group", lowercase, hyphenated
  stageName: string;
  fullName?: string;    // optional — skip if you don't have it yet
  group: string;
  company?: string;
  gender: "male" | "female";
  status: "active" | "inactive" | "hiatus" | "disbanded";
  imageUrl: string;     // path under /public, e.g. "/images/idols/nayeon-twice.jpg"
  updatedAt: string;      // ISO date, just for your own tracking
  verified: boolean;    // have you personally confirmed the photo is correct/current?
};

export const idols: Idol[] = [
    // Example idol entry:
    // #region Example Idol
    /*
    {
    id: "",
    stageName: "",
    fullName: "",
    group: "",
    company: "",
    gender: "",
    status: "",
    imageUrl: "",
    updatedAt: "",
    verified: false,
   },
   */
    // #endregion Example Idol

    // #region Boy Groups

    // #region &TEAM
    {
        id: "ej-&team",
        stageName: "EJ",
        fullName: "Byun Euijoo",
        group: "&TEAM",
        company: "HYBE Labels Japan",
        gender: "male",
        status: "active",
        imageUrl: "/images/idols/ej-&team.jpg",
        updatedAt: "2026-07-15",
        verified: false,
    },
    {
        id: "fuma-&team",
        stageName: "Fuma",
        fullName: "Muruta Fuma",
        group: "&TEAM",
        company: "HYBE Labels Japan",
        gender: "male",
        status: "active",
        imageUrl: "/images/idols/fuma-&team.jpg",
        updatedAt: "2026-07-15",
        verified: false,
    },
    {
        id: "k-&team",
        stageName: "K",
        fullName: "Koga Yudai",
        group: "&TEAM",
        company: "HYBE Labels Japan",
        gender: "male",
        status: "active",
        imageUrl: "/images/idols/k-&team.jpg",
        updatedAt: "2026-07-15",
        verified: false,
    },
   {
        id: "nicholas-&team",
        stageName: "Nicholas",
        fullName: "Wang Yixiang",
        group: "&TEAM",
        company: "HYBE Labels Japan",
        gender: "male",
        status: "active",
        imageUrl: "/images/idols/nicholas-&team.jpg",
        updatedAt: "2026-07-15",
        verified: false,
    },
   {
        id: "yuma-&team",
        stageName: "Yuma",
        fullName: "Nakakita Yuma",
        group: "&TEAM",
        company: "HYBE Labels Japan",
        gender: "male",
        status: "active",
        imageUrl: "/images/idols/yuma-&team.jpg",
        updatedAt: "2026-07-15",
        verified: false,
    },
   {
        id: "jo-&team",
        stageName: "Jo",
        fullName: "Asakura Jo",
        group: "&TEAM",
        company: "HYBE Labels Japan",
        gender: "male",
        status: "active",
        imageUrl: "/images/idols/jo-&team.jpg",
        updatedAt: "2026-07-15",
        verified: false,
    },
   {
        id: "harua-&team",
        stageName: "Harua",
        fullName: "Shigeta Harua",
        group: "&TEAM",
        company: "HYBE Labels Japan",
        gender: "male",
        status: "active",
        imageUrl: "/images/idols/harua-&team.jpg",
        updatedAt: "2026-07-15",
        verified: false,
    },
   {
        id: "taki-&team",
        stageName: "Taki",
        fullName: "Takiyama Riki",
        group: "&TEAM",
        company: "HYBE Labels Japan",
        gender: "male",
        status: "active",
        imageUrl: "/images/idols/taki-&team.jpg",
        updatedAt: "2026-07-15",
        verified: false,
    },
   {
        id: "maki-&team",
        stageName: "Maki",
        fullName: "Riki Wilhelm Mauss",
        group: "&TEAM",
        company: "HYBE Labels Japan",
        gender: "male",
        status: "active",
        imageUrl: "/images/idols/maki-&team.jpg",
        updatedAt: "2026-07-15",
        verified: false,
    },

    // #endregion &TEAM

    // #region 1VERSE
    {
        id: "hyuk-1verse",
        stageName: "Hyuk",
        fullName: "Yu Hyuk",
        group: "1VERSE",
        company: "Singing Beetle Entertainment",
        gender: "male",
        status: "hiatus",
        imageUrl: "/images/idols/hyuk-1verse.jpg",
        updatedAt: "2026-07-15",
        verified: false,
    },
    {
        id: "seok-1verse",
        stageName: "Seok",
        fullName: "Kim Seok",
        group: "1VERSE",
        company: "Singing Beetle Entertainment",
        gender: "male",
        status: "active",
        imageUrl: "/images/idols/seok-1verse.jpg",
        updatedAt: "2026-07-15",
        verified: false,
    },
    {
        id: "nathan-1verse",
        stageName: "Nathan",
        fullName: "Nathan Kousol",
        group: "1VERSE",
        company: "Singing Beetle Entertainment",
        gender: "male",
        status: "active",
        imageUrl: "/images/idols/nathan-1verse.jpg",
        updatedAt: "2026-07-15",
        verified: false,
    },
    {
        id: "kenny-1verse",
        stageName: "Kenny",
        fullName: "Hao Ruiran",
        group: "1VERSE",
        company: "Singing Beetle Entertainment",
        gender: "male",
        status: "active",
        imageUrl: "/images/idols/kenny-1verse.jpg",
        updatedAt: "2026-07-15",
        verified: false,
    },
    {
        id: "aito-1verse",
        stageName: "Aito",
        fullName: "Muruta Aito",
        group: "1VERSE",
        company: "Singing Beetle Entertainment",
        gender: "male",
        status: "active",
        imageUrl: "/images/idols/aito-1verse.jpg",
        updatedAt: "2026-07-15",
        verified: false,
    },

    // #endregion 1VERSE

    // #region BTS
    {
        id: "rm-bts",
        stageName: "RM",
        fullName: "Kim Namjoon",
        group: "BTS",
        company: "Big Hit Entertainment",
        gender: "male",
        status: "active",
        imageUrl: "/images/idols/rm-bts.jpg",
        updatedAt: "2026-07-15",
        verified: false,
    },
    {
        id: "jin-bts",
        stageName: "Jin",
        fullName: "Kim Seokjin",
        group: "BTS",
        company: "Big Hit Entertainment",
        gender: "male",
        status: "active",
        imageUrl: "/images/idols/jin-bts.jpg",
        updatedAt: "2026-07-15",
        verified: false,
    },
    {
        id: "suga-bts",
        stageName: "Suga",
        fullName: "Min Yoongi",
        group: "BTS",
        company: "Big Hit Entertainment",
        gender: "male",
        status: "active",
        imageUrl: "/images/idols/suga-bts.jpg",
        updatedAt: "2026-07-15",
        verified: false,
    },
    {
        id: "j-hope-bts",
        stageName: "J-Hope",
        fullName: "Jung Hoseok",
        group: "BTS",
        company: "Big Hit Entertainment",
        gender: "male",
        status: "active",
        imageUrl: "/images/idols/j-hope-bts.jpg",
        updatedAt: "2026-07-15",
        verified: false,
    },
    {
        id: "jimin-bts",
        stageName: "Jimin",
        fullName: "Park Jimin",
        group: "BTS",
        company: "Big Hit Entertainment",
        gender: "male",
        status: "active",
        imageUrl: "/images/idols/jimin-bts.jpg",
        updatedAt: "2026-07-15",
        verified: false,
    },
    {
        id: "v-bts",
        stageName: "V",
        fullName: "Kim Taehyung",
        group: "BTS",
        company: "Big Hit Entertainment",
        gender: "male",
        status: "active",
        imageUrl: "/images/idols/v-bts.jpg",
        updatedAt: "2026-07-15",
        verified: false,
    },
    {
        id: "jungkook-bts",
        stageName: "Jungkook",
        fullName: "Jeon Jungkook",
        group: "BTS",
        company: "Big Hit Entertainment",
        gender: "male",
        status: "active",
        imageUrl: "/images/idols/jungkook-bts.jpg",
        updatedAt: "2026-07-15",
        verified: false,
    },
    // #endregion BTS

    // #endregion Boy Groups
    // ------------------------------------------------
    // #region Girl Groups

    // #region BLACKPINK
    
    // #endregion BLACKPINK

    // #endregion Girl Groups
    // ------------------------------------------------
    // #region Soloists
    {
        id: "evan",
        stageName: "Evan",
        fullName: "Lee Heeseung",
        group: "Soloist",
        company: "Belift Lab",
        gender: "male",
        status: "active",
        imageUrl: "/images/idols/evan.jpg",
        updatedAt: "2026-07-15",
        verified: false,
    },
    // #endregion Soloists
];
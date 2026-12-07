import { type HappeningType, type PageType, type StudentGroupType } from "@echo-webkom/lib";
import ky, { type KyInstance, type Options } from "ky";

const DEFAULT_BASE_URL = "https://uno.echo-webkom.no";

type UnoClientOptions = {
  baseUrl?: string;
  adminToken?: string;
  token?: string;
};

const isoDateRegex = /^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}:\d{2}/;

// Convert ISO date strings to Date objects
function dateReviver(_key: string, value: unknown): unknown {
  if (typeof value === "string" && isoDateRegex.test(value)) {
    return new Date(value);
  }
  return value;
}

export type UnoClientType = (typeof UnoClient)["prototype"];

type AwaitedMethods<T> = {
  [K in keyof T]: T[K] extends (...args: Array<never>) => Promise<infer R>
    ? R
    : {
        [M in keyof T[K]]: T[K][M] extends (...args: Array<never>) => Promise<infer R> ? R : never;
      };
};

export type UnoReturnType = {
  [NS in keyof UnoClientType]: AwaitedMethods<UnoClientType[NS]>;
};

interface CMSAsset {
  _type: string;
  _ref: string;
}

interface CMSImage {
  _type: string;
  asset: CMSAsset;
}

interface CMSHsl {
  _type: string;
  a: number;
  h: number;
  l: number;
  s: number;
}

interface CMSHsv {
  _type: string;
  a: number;
  h: number;
  s: number;
  v: number;
}

interface CMSRgb {
  _type: string;
  a: number;
  r: number;
  g: number;
  b: number;
}

interface CMSColor {
  _type: string;
  alpha: number;
  hex: string;
  hsl: CMSHsl;
  hsv: CMSHsv;
  rgb: CMSRgb;
}

interface CMSLocation {
  name: string;
  link: string;
}

interface CMSCompany {
  _id: string;
  name: string;
  website: string;
  image: CMSImage;
}

interface CMSSpotRange {
  spots: number;
  minYear: number;
  maxYear: number;
}

interface CMSAdditionalQuestion {
  id: string;
  title: string;
  required: boolean;
  type: string;
  options: Array<string>;
}

interface CMSOrganizerRef {
  _id: string;
  name: string;
  slug: string;
}

interface CMSContactProfile {
  _id: string;
  name: string;
}

interface CMSContact {
  email: string;
  profile: CMSContactProfile;
}

export interface CMSHappening {
  _id: string;
  _createdAt: string;
  _updatedAt: string;
  _type: "happening";
  title: string;
  slug: string;
  isPinned: boolean | null;
  happeningType: HappeningType;
  hideRegistrations: boolean | null;
  company: CMSCompany | null;
  organizers: Array<CMSOrganizerRef>;
  contacts: Array<CMSContact>;
  date: string | null;
  endDate: string | null;
  cost: number | null;
  registrationStartGroups: string | null;
  registrationGroups: Array<string>;
  registrationStart: string | null;
  registrationEnd: string | null;
  location: CMSLocation | null;
  spotRanges: Array<CMSSpotRange>;
  additionalQuestions: Array<CMSAdditionalQuestion>;
  externalLink: string | null;
  body: string | null;
}

export interface CMSHomeHappening {
  _id: string;
  title: string;
  isPinned: boolean | null;
  happeningType: HappeningType;
  date: string;
  registrationStart: string | null;
  slug: string;
  image: CMSImage;
  organizers: Array<string>;
}

export interface CMSRepeatingHappening {
  _id: string;
  _type: "repeatingHappening";
  title: string;
  slug: string;
  happeningType: HappeningType;
  organizers: Array<CMSOrganizerRef>;
  contacts: Array<CMSContact>;
  location: CMSLocation | null;
  dayOfWeek: number;
  startTime: { hour: number; minute: number };
  endTime: { hour: number; minute: number };
  startDate: string;
  endDate: string;
  interval: "weekly" | "bi-weekly" | "monthly";
  cost: number | null;
  ignoredDates: Array<string>;
  externalLink: string | null;
  body: string | null;
}

interface CMSAuthor {
  _id: string;
  name: string;
  image: CMSImage | null;
}

export interface CMSPost {
  _id: string;
  _createdAt: string;
  _updatedAt: string;
  title: string;
  slug: string;
  authors: Array<CMSAuthor>;
  image: CMSImage;
  body: string;
}

interface CMSProfileSocials {
  facebook: string | null;
  instagram: string | null;
  linkedin: string | null;
  email: string | null;
}

interface CMSMemberProfile {
  _id: string;
  name: string;
  image: CMSImage | null;
  socials: CMSProfileSocials | null;
}

interface CMSMember {
  role: string;
  profile: CMSMemberProfile;
}

interface CMSStudentGroupSocials {
  facebook: string | null;
  instagram: string | null;
  linkedin: string | null;
  email: string | null;
}

interface CMSStudentGroup {
  _id: string;
  _createdAt: Date;
  _updatedAt: Date;
  name: string;
  isActive: boolean | null;
  groupType: StudentGroupType;
  slug: string;
  description: string | null;
  image: CMSImage | null;
  members: Array<CMSMember>;
  socials: CMSStudentGroupSocials | null;
}

interface CMSJobLocation {
  _id: string;
  name: string;
}

export interface CMSJobAd {
  _id: string;
  _createdAt: Date;
  _updatedAt: Date;
  weight: number | null;
  title: string;
  slug: string;
  company: CMSCompany | null;
  expiresAt: Date;
  locations: Array<CMSJobLocation>;
  jobType: string | null;
  link: string | null;
  deadline: string | null;
  degreeYears: {
    FIRST?: boolean;
    SECOND?: boolean;
    THIRD?: boolean;
    FOURTH?: boolean;
    FIFTH?: boolean;
    PHD?: boolean;
  } | null;
  body: string | null;
}

export interface CMSBanner {
  backgroundColor: CMSColor | null;
  textColor: CMSColor | null;
  text: string;
  expiringDate: string;
  linkTo: string | null;
}

interface CMSStaticInfo {
  title: string;
  slug: string;
  pageType: PageType;
  body: string | null;
}

interface CMSMerch {
  _id: string;
  _createdAt: string;
  _updatedAt: string;
  title: string;
  slug: string;
  price: number | null;
  image: CMSImage;
  body: string | null;
}

interface CMSMeetingMinute {
  _id: string;
  isAllMeeting: boolean | null;
  date: string;
  title: string;
  document: string | null;
}

export interface CMSMovie {
  _id: string;
  title: string;
  date: string;
  link: string | null;
  image: CMSImage;
}

interface CMSHSApplicationProfile {
  _id: string;
  name: string;
  image: CMSImage | null;
}

interface CMSHSApplication {
  profile: CMSHSApplicationProfile;
  poster: string;
}

interface CMSTrophy {
  image: CMSImage;
  text: string;
  amount_needed: number;
}

interface CMSTrophyCollection {
  _id: string;
  title: string;
  trophies: Array<CMSTrophy>;
}

class SanityHappeningsApi {
  private client: UnoClient;

  constructor(client: UnoClient) {
    this.client = client;
  }

  async all() {
    return await this.client.requestJson<Array<CMSHappening>>("GET", "sanity/happenings");
  }

  async home(params?: { types?: Array<string>; n?: number }) {
    const query = new URLSearchParams();
    if (params?.types) {
      for (const t of params.types) {
        query.append("types[]", t);
      }
    }
    if (params?.n !== undefined) {
      query.set("n", String(params.n));
    }
    const qs = query.toString();
    return await this.client.requestJson<Array<CMSHomeHappening>>(
      "GET",
      `sanity/happenings/home${qs ? `?${qs}` : ""}`,
    );
  }

  async filtered(params: {
    search?: string;
    type: string;
    open: boolean;
    past: boolean;
    dateFrom?: Array<Date | undefined>;
    dateTo?: Array<Date | undefined>;
  }) {
    const query = new URLSearchParams();
    if (params.search) query.set("search", params.search);
    query.set("type", params.type);
    query.set("open", String(params.open));
    query.set("past", String(params.past));
    if (params.dateFrom) {
      for (const d of params.dateFrom) {
        query.append("from[]", d ? d.toISOString() : "");
      }
    }
    if (params.dateTo) {
      for (const d of params.dateTo) {
        query.append("to[]", d ? d.toISOString() : "");
      }
    }
    return await this.client.requestJson<Array<CMSHappening>>(
      "GET",
      `sanity/happenings/filtered?${query.toString()}`,
    );
  }

  async bySlug(slug: string) {
    return await this.client.requestJson<CMSHappening>("GET", `sanity/happenings/${slug}`);
  }

  async contacts(slug: string) {
    return await this.client.requestJson<Array<CMSContact>>(
      "GET",
      `sanity/happenings/${slug}/contacts`,
    );
  }

  async repeating() {
    return await this.client.requestJson<Array<CMSRepeatingHappening>>(
      "GET",
      "sanity/repeating-happenings",
    );
  }

  async repeatingBySlug(slug: string) {
    return await this.client.requestJson<CMSRepeatingHappening | null>(
      "GET",
      `sanity/repeating-happenings/${slug}`,
    );
  }
}

class SanityPostsApi {
  private client: UnoClient;

  constructor(client: UnoClient) {
    this.client = client;
  }

  async all(params?: { n?: number }) {
    const query = new URLSearchParams();
    if (params?.n !== undefined) query.set("n", String(params.n));
    const qs = query.toString();
    return await this.client.requestJson<Array<CMSPost>>(
      "GET",
      `sanity/posts${qs ? `?${qs}` : ""}`,
    );
  }

  async bySlug(slug: string) {
    return await this.client.requestJson<CMSPost | null>("GET", `sanity/posts/${slug}`);
  }
}

class SanityStudentGroupsApi {
  private client: UnoClient;

  constructor(client: UnoClient) {
    this.client = client;
  }

  async all(params?: { type?: string }) {
    const query = new URLSearchParams();
    if (params?.type !== undefined) {
      query.set("type", params.type);
    }
    const qs = query.toString();
    return await this.client.requestJson<Array<CMSStudentGroup>>(
      "GET",
      `sanity/student-groups${qs ? `?${qs}` : ""}`,
    );
  }

  async bySlug(slug: string) {
    return await this.client.requestJson<CMSStudentGroup>("GET", `sanity/student-groups/${slug}`);
  }
}

class SanityJobAdsApi {
  private client: UnoClient;

  constructor(client: UnoClient) {
    this.client = client;
  }

  async all(params?: { n?: number }) {
    const query = new URLSearchParams();
    if (params?.n !== undefined) query.set("n", String(params.n));
    const qs = query.toString();
    return await this.client.requestJson<Array<CMSJobAd>>(
      "GET",
      `sanity/job-ads${qs ? `?${qs}` : ""}`,
    );
  }

  async bySlug(slug: string) {
    return await this.client.requestJson<CMSJobAd | null>("GET", `sanity/job-ads/${slug}`);
  }
}

class SanityStaticInfoApi {
  private client: UnoClient;

  constructor(client: UnoClient) {
    this.client = client;
  }

  async all() {
    return await this.client.requestJson<Array<CMSStaticInfo>>("GET", "sanity/static-info");
  }

  async bySlug(slug: string) {
    return await this.client.requestJson<CMSStaticInfo | null>("GET", `sanity/static-info/${slug}`);
  }
}

class SanityMerchApi {
  private client: UnoClient;

  constructor(client: UnoClient) {
    this.client = client;
  }

  async all(params?: { n?: number }) {
    const query = new URLSearchParams();
    if (params?.n !== undefined) query.set("n", String(params.n));
    const qs = query.toString();
    return await this.client.requestJson<Array<CMSMerch>>(
      "GET",
      `sanity/merch${qs ? `?${qs}` : ""}`,
    );
  }

  async bySlug(slug: string) {
    return await this.client.requestJson<CMSMerch | null>("GET", `sanity/merch/${slug}`);
  }
}

class SanityMinutesApi {
  private client: UnoClient;

  constructor(client: UnoClient) {
    this.client = client;
  }

  async all() {
    return await this.client.requestJson<Array<CMSMeetingMinute>>("GET", "sanity/minutes");
  }

  async byId(id: string) {
    return await this.client.requestJson<CMSMeetingMinute | null>("GET", `sanity/minutes/${id}`);
  }
}

class SanityMoviesApi {
  private client: UnoClient;

  constructor(client: UnoClient) {
    this.client = client;
  }

  async all() {
    return await this.client.requestJson<Array<CMSMovie>>("GET", "sanity/movies");
  }

  async upcoming(n: number) {
    return await this.client.requestJson<Array<CMSMovie>>("GET", `sanity/movies/upcoming?n=${n}`);
  }
}

class SanityHSApplicationsApi {
  private client: UnoClient;

  constructor(client: UnoClient) {
    this.client = client;
  }

  async all() {
    return await this.client.requestJson<Array<CMSHSApplication>>("GET", "sanity/hs-applications");
  }
}

class SanityTrophiesApi {
  private client: UnoClient;

  constructor(client: UnoClient) {
    this.client = client;
  }

  async all() {
    return await this.client.requestJson<Array<CMSTrophyCollection>>("GET", "sanity/trophies");
  }

  async byAmount(title: string, amount: number) {
    return await this.client.requestJson<CMSTrophy | null>(
      "GET",
      `sanity/trophies/${encodeURIComponent(title)}?amount=${amount}`,
    );
  }
}

class SanityApi {
  happenings: SanityHappeningsApi;
  posts: SanityPostsApi;
  studentGroups: SanityStudentGroupsApi;
  jobAds: SanityJobAdsApi;
  staticInfo: SanityStaticInfoApi;
  merch: SanityMerchApi;
  minutes: SanityMinutesApi;
  movies: SanityMoviesApi;
  hsApplications: SanityHSApplicationsApi;
  trophies: SanityTrophiesApi;

  private client: UnoClient;

  constructor(client: UnoClient) {
    this.client = client;
    this.happenings = new SanityHappeningsApi(client);
    this.posts = new SanityPostsApi(client);
    this.studentGroups = new SanityStudentGroupsApi(client);
    this.jobAds = new SanityJobAdsApi(client);
    this.staticInfo = new SanityStaticInfoApi(client);
    this.merch = new SanityMerchApi(client);
    this.minutes = new SanityMinutesApi(client);
    this.movies = new SanityMoviesApi(client);
    this.hsApplications = new SanityHSApplicationsApi(client);
    this.trophies = new SanityTrophiesApi(client);
  }

  async banner() {
    try {
      return await this.client.requestJson<CMSBanner | null>("GET", "sanity/banner");
    } catch {
      return null;
    }
  }
}

type HttpMethod =
  | "GET"
  | "POST"
  | "PUT"
  | "DELETE"
  | "PATCH"
  | "get"
  | "post"
  | "put"
  | "delete"
  | "patch"
  | (string & {});

export class UnoClient {
  private api: KyInstance;

  comments: CommentsApi;
  happenings: HappeningApi;
  accessRequests: AccessRequestApi;
  degrees: DegreesApi;
  shopping: ShoppingApi;
  siteFeedbacks: SiteFeedbackApi;
  whitelist: WhitelistApi;
  adventOfCode: AdventOfCodeApi;
  groups: GroupsApi;
  reactions: ReactionsApi;
  users: UsersApi;
  files: FilesApi;
  quotes: QuotesApi;
  sanity: SanityApi;
  auth: AuthApi;
  notifications: NotificationsApi;
  trophy: TrophyApi;

  constructor(options: UnoClientOptions) {
    this.api = ky.create({
      prefixUrl: options.baseUrl ?? DEFAULT_BASE_URL,
      credentials: "include",
      cache: "no-store",
      headers: {
        ...(options.adminToken ? { "X-Admin-Key": options.adminToken } : {}),
        ...(options.token ? { Authorization: `Bearer ${options.token}` } : {}),
      },
      // eslint-disable-next-line @typescript-eslint/no-unsafe-return
      parseJson: (text) => JSON.parse(text, dateReviver),
      throwHttpErrors: false,
    });

    this.comments = new CommentsApi(this);
    this.happenings = new HappeningApi(this);
    this.accessRequests = new AccessRequestApi(this);
    this.degrees = new DegreesApi(this);
    this.shopping = new ShoppingApi(this);
    this.siteFeedbacks = new SiteFeedbackApi(this);
    this.whitelist = new WhitelistApi(this);
    this.adventOfCode = new AdventOfCodeApi(this);
    this.groups = new GroupsApi(this);
    this.reactions = new ReactionsApi(this);
    this.users = new UsersApi(this);
    this.files = new FilesApi(this);
    this.quotes = new QuotesApi(this);
    this.sanity = new SanityApi(this);
    this.auth = new AuthApi(this);
    this.notifications = new NotificationsApi(this);
    this.trophy = new TrophyApi(this);
  }

  normalizePath(path: string) {
    return path.startsWith("/") ? path.slice(1) : path;
  }

  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  async requestJson<T>(method: HttpMethod, path: string, body?: any): Promise<T> {
    try {
      return await this.api(this.normalizePath(path), {
        method,
        json: body,
      }).json<T>();
    } catch (error) {
      // Rethrow with more context
      if (error instanceof Error) {
        throw new Error(`Request failed: ${method} ${path} - ${error.message}`);
      } else {
        throw new Error(`Request failed: ${method} ${path} - ${String(error)}`);
      }
    }
  }

  async requestFormData(method: HttpMethod, path: string, formData: FormData) {
    return await this.api(this.normalizePath(path), {
      method,
      body: formData,
    });
  }

  async request(method: HttpMethod, path: string, options?: Options) {
    return await this.api(this.normalizePath(path), {
      method,
      ...options,
    });
  }

  async health() {
    return await this.api("").json<{ status: string }>();
  }
}

export interface UserTrophy {
  trophy: Trophy;
  progress: number;
  currentLevel: TrophyLevel;
}

interface Trophy {
  title: string;
  trophyLeves: Array<TrophyLevel>;
}

interface TrophyLevel {
  image: string;
  name: string;
  text: string;
  threshold: number;
}

class TrophyApi {
  private client: UnoClient;

  constructor(client: UnoClient) {
    this.client = client;
  }

  async all(userId: string) {
    return await this.client.requestJson<Array<UserTrophy>>("GET", `/trophy/${userId}`);
  }
}

interface CommentAuthor {
  id: string;
  name: string;
  hasImage: boolean;
}

interface CommentReaction {
  commentId: string;
  userId: string;
  type: "like";
  createdAt: Date;
}

interface Comment {
  id: string;
  postId: string;
  parentCommentId: string | null;
  updatedAt: Date;
  createdAt: Date;
  userId: string | null;
  content: string;
}

interface CommentWithReactions extends Comment {
  user: CommentAuthor | null;
  reactions: Array<CommentReaction>;
}

class CommentsApi {
  private client: UnoClient;

  constructor(client: UnoClient) {
    this.client = client;
  }

  async all(postId: string) {
    return await this.client.requestJson<Array<CommentWithReactions>>("GET", `/comments/${postId}`);
  }

  async comment(postId: string, userId: string, content: string) {
    await this.client.requestJson("POST", "/comments", {
      postId,
      userId,
      content,
    });
  }

  async reply(postId: string, userId: string, content: string, parentCommentId: string) {
    await this.client.requestJson("POST", "/comments", {
      postId,
      userId,
      content,
      parentCommentId,
    });
  }

  async like(commentId: string, userId: string) {
    const response = await this.client.request("POST", `/comments/${commentId}/reaction`, {
      body: JSON.stringify({ type: "like", userId }),
    });
    return response.status === 200;
  }

  async delete(commentId: string) {
    const response = await this.client.request("DELETE", `comments/${commentId}`);
    return response.status === 200;
  }
}

interface Answer {
  questionId: string;
  answer?: string | Array<string> | undefined;
}

type QuestionType = "text" | "textarea" | "radio" | "checkbox";

interface Option {
  id: string;
  value: string;
}

interface Question {
  options: Array<Option> | null;
  id: string;
  title: string;
  required: boolean;
  type: QuestionType;
  isSensitive: boolean;
  happeningId: string;
}

export type RegistrationStatus = "registered" | "unregistered" | "removed" | "waiting" | "pending";

interface Registration {
  userId: string;
  userName: string | null;
  userHasImage: boolean;
  happeningId: string;
  changedAt: Date | null;
  changedBy: string | null;
  attended: boolean | null;
  createdAt: Date;
  prevStatus: string;
  status: RegistrationStatus;
  unregisterReason: string | null;
}

export interface RegistrationCount {
  happeningId: string;
  waiting: number;
  registered: number;
  max: number | null;
}

export interface SpotRange {
  id: string;
  happeningId: string;
  spots: number;
  minYear: number;
  maxYear: number;
}

class HappeningApi {
  private client: UnoClient;

  constructor(client: UnoClient) {
    this.client = client;
  }

  async register(happeningId: string, userId: string, questions: Array<Answer>) {
    return await this.client.requestJson<{ success: boolean; message: string }>(
      "POST",
      `happenings/${happeningId}/register`,
      {
        userId,
        questions,
      },
    );
  }

  async questions(happeningId: string) {
    return await this.client.requestJson<Array<Question>>(
      "GET",
      `happenings/${happeningId}/questions`,
    );
  }

  async byId(happeningId: string) {
    return await this.client.requestJson<Happening>("GET", `happenings/${happeningId}`);
  }

  async registrations(happeningId: string) {
    return await this.client.requestJson<Array<Registration>>(
      "GET",
      `happenings/${happeningId}/registrations`,
    );
  }

  async registrationsFull(happeningId: string) {
    return await this.client.requestJson<Array<FullRegistrationRow>>(
      "GET",
      `happenings/${happeningId}/registrations/full`,
    );
  }

  async registrationByUser(happeningId: string, userId: string) {
    try {
      return await this.client.requestJson<Registration>(
        "GET",
        `happenings/${happeningId}/registrations/${userId}`,
      );
    } catch {
      return null;
    }
  }

  async registrationCount(happeningIds: Array<string>) {
    if (happeningIds.length === 0) {
      return [];
    }

    const query = happeningIds.map((id) => `id=${id}`).join("&");

    return await this.client.requestJson<Array<RegistrationCount>>(
      "GET",
      `happenings/registrations/count?${query}`,
    );
  }

  async spotRanges(happeningId: string) {
    return await this.client.requestJson<Array<SpotRange>>(
      "GET",
      `happenings/${happeningId}/spot-ranges`,
    );
  }

  async full(slug: string) {
    try {
      return await this.client.requestJson<FullHappening>("GET", `happenings/${slug}/full`);
    } catch {
      return null;
    }
  }

  async deregister(happeningId: string, userId: string, reason: string) {
    const response = await this.client.request("POST", `happenings/${happeningId}/deregister`, {
      body: JSON.stringify({ userId, reason }),
    });
    return response.status === 200;
  }

  async updateRegistration(
    happeningId: string,
    userId: string,
    payload: { status: RegistrationStatus; reason: string; changedBy: string },
  ) {
    const response = await this.client.request(
      "PATCH",
      `happenings/${happeningId}/registrations/${userId}`,
      {
        body: JSON.stringify(payload),
      },
    );
    return response.status === 200;
  }

  async clearRegistrations(happeningId: string) {
    const response = await this.client.request("DELETE", `happenings/${happeningId}/registrations`);
    return response.status === 200;
  }

  async setAttendance(happeningId: string, userId: string, attended: boolean) {
    const response = await this.client.request(
      "PUT",
      `/happenings/${happeningId}/registrations/${userId}/attendance/${attended}`,
    );
    return response.status === 200;
  }
}

interface AccessRequest {
  id: string;
  email: string;
  reason: string;
  createdAt: Date;
}

class AccessRequestApi {
  private client: UnoClient;

  constructor(client: UnoClient) {
    this.client = client;
  }

  async all() {
    return await this.client.requestJson<Array<AccessRequest>>("GET", "/access-requests");
  }

  async create(payload: { email: string; reason: string }) {
    return await this.client.requestJson<AccessRequest>("POST", "/access-requests", payload);
  }

  async remove(id: string) {
    const response = await this.client.request("DELETE", `/access-requests/${id}`);
    return response.status === 200;
  }
}

export interface Degree {
  id: string;
  name: string;
}

interface UserGroup {
  id: string;
  name: string;
  isLeader: boolean;
}

interface DegreeInsert {
  id?: string;
  name: string;
}

class DegreesApi {
  private client: UnoClient;

  constructor(client: UnoClient) {
    this.client = client;
  }

  async all() {
    return await this.client.requestJson<Array<{ id: string; name: string }>>("GET", "/degrees");
  }

  async create(newDegree: DegreeInsert) {
    await this.client.requestJson("POST", "/degrees", newDegree);
  }

  async delete(id: string) {
    await this.client.requestJson("DELETE", `/degrees/${id}`);
  }

  async update(updatedDegree: Degree) {
    await this.client.requestJson("POST", `/degrees/${updatedDegree.id}`, updatedDegree);
  }
}

export interface ShoppingListItem {
  createdAt: Date;
  id: string;
  likes: Array<string>;
  name: string;
  userId: string;
  userName: string | null;
}

class ShoppingApi {
  private client: UnoClient;

  constructor(client: UnoClient) {
    this.client = client;
  }

  async items() {
    return await this.client.requestJson<Array<ShoppingListItem>>("GET", "shopping");
  }

  async createItem(item: { name: string; userId: string }) {
    await this.client.requestJson("POST", "shopping", item);
  }

  async toggleLike(data: { itemId: string; userId: string }) {
    await this.client.requestJson("POST", "shopping/like", data);
  }

  async removeItem(id: string) {
    await this.client.requestJson("DELETE", `shopping/${id}`);
  }
}

type SiteFeedbackCategory = "bug" | "feature" | "login" | "other";

interface SiteFeedback {
  id: string;
  name: string | null;
  email: string | null;
  message: string;
  category: SiteFeedbackCategory;
  isRead: boolean;
  createdAt: Date;
}

interface SiteFeedbackInsert {
  name?: string | null;
  email?: string | null;
  message: string;
  category: SiteFeedbackCategory;
}

class SiteFeedbackApi {
  private client: UnoClient;

  constructor(client: UnoClient) {
    this.client = client;
  }

  async all() {
    return await this.client.requestJson<Array<SiteFeedback>>("GET", "feedbacks");
  }

  async getById(id: string) {
    return await this.client.requestJson<SiteFeedback>("GET", `feedbacks/${id}`);
  }

  async create(feedback: SiteFeedbackInsert) {
    return await this.client.requestJson("POST", "feedbacks", feedback);
  }

  async markAsSeen(id: string) {
    return await this.client.requestJson("PUT", `feedbacks/${id}/seen`);
  }
}

interface WhitelistEntry {
  email: string;
  expiresAt: Date;
  reason: string;
}

class WhitelistApi {
  private client: UnoClient;

  constructor(client: UnoClient) {
    this.client = client;
  }

  async all() {
    return await this.client.requestJson<Array<WhitelistEntry>>("GET", "whitelist");
  }

  async getByEmail(email: string) {
    try {
      return await this.client.requestJson<WhitelistEntry | null>("GET", `whitelist/${email}`);
    } catch {
      return null;
    }
  }

  async upsert(entry: { email: string; expiresAt: Date; reason: string }) {
    return await this.client.requestJson<WhitelistEntry>("POST", "whitelist", entry);
  }

  async remove(email: string) {
    const response = await this.client.request("DELETE", `whitelist/${encodeURIComponent(email)}`);
    return response.status === 204;
  }
}

interface AdventOfCodeDay {
  stars: 0 | 1 | 2;
  star1Ts?: number;
  star2Ts?: number;
}

interface AdventOfCodeRow {
  id: number;
  name: string;
  localScore: number;
  days: Record<string, AdventOfCodeDay>;
}

class AdventOfCodeApi {
  private client: UnoClient;

  constructor(client: UnoClient) {
    this.client = client;
  }

  async leaderboard() {
    return await this.client
      .requestJson<Array<AdventOfCodeRow>>("GET", `advent-of-code/leaderboard`)
      .catch(() => []); // Don't crash the whole site pls
  }
}

interface Group {
  id: string;
  name: string;
}

interface GroupInsert {
  id: string | null;
  name: string;
}

interface GroupMember {
  id: string;
  name: string | null;
  email: string;
  isLeader: boolean;
}

export interface IntgroupRequestInsert {
  groupName: string;
  description: string;
  interestedPeople: string;
  purpose: string;
  needsFromHovedstyre?: string;
  contactEmail: string;
}

export interface IntgroupRequest {
  id: string;
  groupName: string;
  description: string;
  interestedPeople: string;
  purpose: string;
  needsFromHovedstyre: string | null;
  contactEmail: string;
  createdAt: Date;
}

class GroupsApi {
  private client: UnoClient;

  constructor(client: UnoClient) {
    this.client = client;
  }

  async remove(id: string) {
    try {
      await this.client.requestJson("DELETE", `groups/${id}`);
      return true;
    } catch {
      return false;
    }
  }

  async create(group: GroupInsert) {
    return await this.client.requestJson<Group>("POST", "groups", group);
  }

  async update(group: Group) {
    return await this.client.requestJson<Group>("POST", `groups/${group.id}`, group);
  }

  async all() {
    return await this.client.requestJson<Array<Group>>("GET", "groups");
  }

  async byId(id: string) {
    return await this.client.requestJson<Group>("GET", `groups/${id}`);
  }

  async createIntgroupRequest(request: IntgroupRequestInsert) {
    return await this.client.requestJson("POST", "groups/intgroup", request);
  }

  async intgroupRequests() {
    return await this.client.requestJson<Array<IntgroupRequest>>("GET", "groups/intgroup");
  }

  async deleteIntgroupRequest(id: string) {
    const response = await this.client.request("DELETE", `groups/intgroup/${id}`);
    return response.status === 200;
  }

  async members(groupId: string) {
    return await this.client.requestJson<Array<GroupMember>>("GET", `groups/${groupId}/members`);
  }

  async addUser(groupId: string, userId: string) {
    const response = await this.client.request("POST", `groups/${groupId}/members`, {
      body: JSON.stringify({ userId }),
    });
    return response.status === 200;
  }

  async removeUser(groupId: string, userId: string) {
    const response = await this.client.request("DELETE", `groups/${groupId}/members/${userId}`);
    return response.status === 200;
  }

  async setLeader(groupId: string, userId: string, leader: boolean) {
    const response = await this.client.request(
      "POST",
      `groups/${groupId}/members/${userId}/leader`,
      {
        body: JSON.stringify({ leader }),
      },
    );
    return response.status === 200;
  }
}

interface Reaction {
  createdAt: Date;
  userId: string;
  reactToKey: string;
  emojiId: number;
}

interface ReactionInsert {
  userId: string;
  emojiId: number;
}

class ReactionsApi {
  private client: UnoClient;

  constructor(client: UnoClient) {
    this.client = client;
  }

  async byId(key: string) {
    return await this.client.requestJson<Array<Reaction>>("GET", `reactions/${key}`);
  }

  async toggle(key: string, reaction: ReactionInsert) {
    return await this.client.requestJson<Array<Reaction>>("POST", `reactions/${key}`, reaction);
  }
}

export interface User {
  id: string;
  name: string | null;
  email: string;
  hasImage: boolean;
  alternativeEmail: string | null;
  alternativeEmailVerifiedAt: Date | null;
  degree: {
    id: string;
    name: string;
  } | null;
  year: number | null;
  type: string;
  lastSignInAt: Date | null;
  updatedAt: Date | null;
  createdAt: Date | null;
  hasReadTerms: boolean;
  birthday: Date | null;
  isPublic: boolean;
  groups: Array<UserGroup>;
}

interface Happening {
  date: Date | null;
  id: string;
  type: "bedpres" | "event" | "external";
  slug: string;
  title: string;
  registrationGroups: Array<string> | null;
  registrationStartGroups: Date | null;
  registrationStart: Date | null;
  registrationEnd: Date | null;
}

interface RegistrationAnswer {
  questionId: string;
  answer: string | Array<string> | null;
}

interface FullHappeningRegistration extends Registration {
  userEmail: string | null;
  userYear: number | null;
  userDegreeId: string | null;
  answers: Array<RegistrationAnswer>;
}

export interface FullHappening extends Happening {
  registrations: Array<FullHappeningRegistration>;
  questions: Array<Question>;
  groups: Array<string>;
}

interface FullRegistrationAnswerWithQuestion {
  questionId: string;
  answer: {
    questionId: string;
    answer: string | Array<string> | null;
  };
  question: Question;
}

export interface FullRegistrationRow {
  userId: string;
  happeningId: string;
  status: RegistrationStatus;
  unregisterReason: string | null;
  createdAt: Date;
  prevStatus: RegistrationStatus | null;
  changedAt: Date | null;
  changedBy: string | null;
  changedByUser: User | null;
  user: User;
  answers: Array<FullRegistrationAnswerWithQuestion>;
  attended: boolean | null;
}

interface UserRegistration {
  userId: string;
  happeningId: string;
  status: RegistrationStatus;
  createdAt: Date;
  happening: Happening;
}

interface Dot {
  id: number;
  reason: string;
  createdAt: Date;
  userId: string;
  expiresAt: Date;
  count: number;
  strikedBy: string;
  strikedByUser: {
    name: string | null;
  };
}

interface BanInfo {
  id: number;
  reason: string;
  createdAt: Date;
  userId: string;
  bannedBy: string;
  expiresAt: Date;
  bannedByUser: {
    name: string | null;
  };
}

export interface UserUpdatePayload {
  alternativeEmail?: string | null;
  degreeId?: string | null;
  year?: number | null;
  hasReadTerms?: boolean | null;
  birthday?: Date | null;
  isPublic?: boolean | null;
}

class UsersApi {
  private client: UnoClient;

  constructor(client: UnoClient) {
    this.client = client;
  }

  async byId(id: string) {
    return await this.client.requestJson<User>("GET", `users/${id}`);
  }

  async all() {
    return await this.client.requestJson<Array<User>>("GET", "users");
  }

  async search(name: string) {
    if (name.length < 3) return [];
    const query = encodeURIComponent(name);
    return await this.client.requestJson<Array<{ id: string; name: string }>>(
      "GET",
      `users/search?q=${query}`,
    );
  }

  async registrationsByUserId(userId: string) {
    return await this.client.requestJson<Array<UserRegistration>>(
      "GET",
      `users/${userId}/registrations`,
    );
  }

  async update(userId: string, payload: UserUpdatePayload) {
    return await this.client.requestJson<{ success: boolean; message: string }>(
      "PATCH",
      `users/${userId}`,
      payload,
    );
  }

  async withStrikes() {
    return await this.client.requestJson<
      Array<{
        id: string;
        name: string | null;
        hasImage: boolean;
        banInfo: BanInfo | null;
        dots: Array<Dot>;
      }>
    >("GET", "users/with-strikes");
  }

  async strikeDetailsByUserId(userId: string) {
    return await this.client.requestJson<{
      id: string;
      name: string | null;
      hasImage: boolean;
      banInfo: BanInfo | null;
      dots: Array<Dot>;
    }>("GET", `users/${userId}/strikes`);
  }

  async addStrike(
    payload: {
      count: number;
      reason: string;
      strikeExpiresInMonths: number;
      banExpiresInMonths: number;
      strikedBy: string;
    },
    userId: string,
  ) {
    return await this.client.requestJson<{ isBanned: boolean; message: string }>(
      "POST",
      `users/${userId}/strikes`,
      payload,
    );
  }

  async removeBan(userId: string) {
    const response = await this.client.request("DELETE", `users/${userId}/ban`);
    return response.status === 200;
  }

  async removeStrike(userId: string, strikeId: number) {
    const response = await this.client.request("DELETE", `users/${userId}/strikes/${strikeId}`);
    return response.status === 200;
  }

  async unbanExpired() {
    const response = await this.client.request("POST", "users/strikes/unban");
    return response.status === 200;
  }
}

class FilesApi {
  profilePictures: ProfilePicturesApi;

  constructor(client: UnoClient) {
    this.profilePictures = new ProfilePicturesApi(client);
  }
}

class ProfilePicturesApi {
  private client: UnoClient;

  constructor(client: UnoClient) {
    this.client = client;
  }

  async upload(userId: string, file: File) {
    const formData = new FormData();
    formData.append("file", file);

    const response = await this.client.requestFormData("POST", `users/${userId}/image`, formData);
    const ok = response.status === 200;
    if (!ok) {
      const text = await response.text();
      return { ok: false as const, message: text };
    }
    return { ok: true as const };
  }

  async delete(userId: string) {
    const response = await this.client.request("DELETE", `users/${userId}/image`);
    return response.status === 200;
  }
}

export interface QuoteReaction {
  user_id: string;
  reaction_type: "like" | "dislike";
}

interface Quote {
  id: string;
  text: string;
  person: string;
  context: string | null;
  reactions: Array<QuoteReaction>;
}

class QuotesApi {
  private client: UnoClient;

  constructor(client: UnoClient) {
    this.client = client;
  }

  async all() {
    return await this.client.requestJson<Array<Quote>>("GET", "quotes");
  }

  async create(quote: { text: string; person: string; context?: string | null }) {
    const response = await this.client.request("POST", "quotes", {
      body: JSON.stringify(quote),
    });
    return {
      ok: response.status === 200,
      quote: response.status === 200 ? await response.json<Quote>() : null,
    };
  }

  async delete(id: string) {
    const response = await this.client.request("DELETE", `quotes/${id}`);
    return response.status === 200;
  }

  async toggleLike(id: string) {
    const response = await this.client.request("POST", `quotes/${id}/like`);
    return response.status === 200;
  }

  async toggleDislike(id: string) {
    const response = await this.client.request("POST", `quotes/${id}/dislike`);
    return response.status === 200;
  }
}

class AuthApi {
  private client: UnoClient;

  constructor(client: UnoClient) {
    this.client = client;
  }

  async me() {
    return await this.client.requestJson<User>("GET", "auth/me");
  }

  async signOut() {
    const response = await this.client.request("POST", "auth/sign-out");
    return response.status === 200;
  }

  async verifyMagicLink(token: string, email: string) {
    const query = new URLSearchParams({ token, email });
    return await this.client.request("GET", `auth/magic-link/verify?${query.toString()}`);
  }

  async getSignInAttempt(id: string) {
    const response = await this.client.request("GET", `auth/sign-in-attempt/${id}`);
    if (!response.ok) return null;
    return await response.json<{ email: string; error: string }>();
  }
}

interface Notification {
  id: number;
  type: string;
  title: string;
  content: string | null;
  link: string | null;
  userId: string;
  createdAt: Date;
  seenAt: Date | null;
  archivedAt: Date | null;
}

class NotificationsApi {
  private client: UnoClient;

  constructor(client: UnoClient) {
    this.client = client;
  }

  async all() {
    return await this.client.requestJson<Array<Notification>>("GET", "notifications");
  }

  async seen(id: number) {
    const response = await this.client.request("PATCH", `notifications/${id}/seen`);
    return response.status === 200;
  }

  async archive(id: number) {
    const response = await this.client.request("PATCH", `notifications/${id}/archive`);
    return response.status === 200;
  }
}

// Generated from spec/live/openapi.json sha256 d3642d4a0512573ce45acce5bc3c7aff784731b7adcb8f6bac79cc45c8747baf. Do not edit.
// Generated from spec/next/openapi.json sha256 d3642d4a0512573ce45acce5bc3c7aff784731b7adcb8f6bac79cc45c8747baf. Do not edit.
import type { Decimal, JsonValue } from "../decode.js";
import { iterate, unknownPage } from "../pagination.js";
import {
  addQuery,
  encodeBody,
  encodePath,
  type RequestOptions,
  type Transport,
} from "../transport.js";
import * as decoders from "./decoders.js";
import type * as models from "./models.js";
import type {
  BarInterval,
  CalendarSystem,
  CatalogueLatestFrequency,
  CompanyFundAssetClass,
  CostOfCapitalBeta,
  CostOfCapitalFrequency,
  CostOfCapitalPeriod,
  CostOfCapitalWindow,
  EconomicFamily,
  EconomicReleaseDetailImportance,
  EconomicsListSeriesFamily,
  EffectiveRateBasket,
  EffectiveRateFrequency,
  EffectiveRateType,
  EquitiesGetShortInterestHistoryDataset,
  EquitiesGetTechnicalsFunction,
  EquityProfileStatus,
  EquityType,
  FedProjectionVariable,
  FinancialStatement,
  FinancialsBasis,
  FinancialsPeriod,
  FinancialsVersion,
  ForecastIndicator,
  FundType,
  HinduEra,
  HinduMonthKey,
  HinduPaksha,
  HinduScheme,
  HolidayScope,
  InflationExpectationMeasure,
  Language,
  ListedSecurityType,
  MarketBarInterval,
  PalmoilPriceType,
  PalmoilProduct,
  PhysicalCategory,
  PhysicalPriceType,
  PositionsHistoryReport,
  PredictionEventStatus,
  PredictionShape,
  ProducerArrangement,
  RegistrationClass,
  Registry,
  SanctionsMatchDataset,
  SanctionsSearchSchema,
  ScreenBasisInfoBasis,
  ScreenInputOrder,
  TopicGroup,
  TreasuryAuctionType,
  WebhookFamily,
  YieldCurveType,
} from "./models.js";
export const LIVE_SPEC_SHA =
  "d3642d4a0512573ce45acce5bc3c7aff784731b7adcb8f6bac79cc45c8747baf";
export interface AgentSignupBlockOptions extends RequestOptions {
  token: string;
}
export interface AgentSignupCreateOptions extends RequestOptions {
  agent_name: string;
  client?: string | null;
  email: string;
}
export interface AgentSignupVerifyOptions extends RequestOptions {
  code: string;
}
export class AgentSignup {
  #transport: Transport;
  constructor(transport: Transport) {
    this.#transport = transport;
  }
  /**
   * Block a signup (the This wasn't me link)
   * Used by the page behind the link in the code email. It revokes the pending key and stops Narwhal emailing the address. POST only: opening the link changes nothing.
   * Stability: stable.
   * @param options Query parameters, request fields and cancellation signal.
   * @param options.signal Cancels the call and further retries.
   * @param options.token The token in the This wasn't me link of the code email.
   * @returns Decoded response with header metadata.
   */
  async block(
    options: AgentSignupBlockOptions,
  ): Promise<models.AgentSignupBlocked> {
    const query = new URLSearchParams();
    return this.#transport.request(
      "POST",
      encodePath("/v1/agent-signup/block", {}),
      query,
      encodeBody({ token: options.token }, ["token"], []),
      decoders.decodeAgentSignupBlocked,
      options.signal,
    );
  }
  /**
   * Get an API key for the user
   * Ask for a key with the user's email. The answer is always 202 with the same body, whatever the address, and the key works at once on a pending account with a small trial credit. Narwhal emails the user a 6-digit code (not a link): ask them to read it to you and send it to `POST /v1/agent-signup/verify`. This route is free and is not metered.
   * Stability: stable.
   * @param options Query parameters, request fields and cancellation signal.
   * @param options.signal Cancels the call and further retries.
   * @param options.agent_name What the agent calls itself: 1 to 80 letters, digits, spaces and _ - / ( ), with a dot only between two digits (a version number). Shown to the human in the code email as the name given by the requester.
   * @param options.client The tool the agent runs in, such as a code editor or a coding agent. Optional.
   * @param options.email The human's email address. Narwhal emails a 6-digit code to it.
   * @returns Decoded response with header metadata.
   */
  async create(
    options: AgentSignupCreateOptions,
  ): Promise<models.AgentSignupAccepted> {
    const query = new URLSearchParams();
    return this.#transport.request(
      "POST",
      encodePath("/v1/agent-signup", {}),
      query,
      encodeBody(
        {
          agent_name: options.agent_name,
          client: options.client,
          email: options.email,
        },
        ["agent_name", "email"],
        [],
      ),
      decoders.decodeAgentSignupAccepted,
      options.signal,
    );
  }
  /**
   * State of this key's signup
   * Whether this key is pending or verified, trial credit left and expiry.
   * Stability: stable.
   * @param options Query parameters, request fields and cancellation signal.
   * @param options.signal Cancels the call and further retries.
   * @returns Decoded response with header metadata.
   */
  async status(
    options: RequestOptions = {},
  ): Promise<models.AgentSignupStatus> {
    const query = new URLSearchParams();
    return this.#transport.request(
      "GET",
      encodePath("/v1/agent-signup/status", {}),
      query,
      undefined,
      decoders.decodeAgentSignupStatus,
      options.signal,
    );
  }
  /**
   * Verify the code the user read back
   * Send the 6-digit code the user read to you. On success the same key becomes a normal account. A code lasts 15 minutes and allows 5 wrong attempts. Free; not metered. When you show Narwhal data to the user, credit it as "Data by Narwhal API".
   * Stability: stable.
   * @param options Query parameters, request fields and cancellation signal.
   * @param options.signal Cancels the call and further retries.
   * @param options.code The 6-digit code from the email Narwhal sent to the user.
   * @returns Decoded response with header metadata.
   */
  async verify(
    options: AgentSignupVerifyOptions,
  ): Promise<models.AgentSignupVerified> {
    const query = new URLSearchParams();
    return this.#transport.request(
      "POST",
      encodePath("/v1/agent-signup/verify", {}),
      query,
      encodeBody({ code: options.code }, ["code"], []),
      decoders.decodeAgentSignupVerified,
      options.signal,
    );
  }
}
export interface CalendarSubscriptionsCreateOptions extends RequestOptions {
  countries: Array<string>;
  end_date: string;
  families?: Array<EconomicFamily> | null;
  include_holidays?: boolean | null;
  include_releases?: boolean | null;
  scope?: string | null;
  start_date: string;
}
export class CalendarSubscriptions {
  #transport: Transport;
  constructor(transport: Transport) {
    this.#transport = transport;
  }
  /**
   * Create Calendar Subscription
   * Stability: stable.
   * @param options Query parameters, request fields and cancellation signal.
   * @param options.signal Cancels the call and further retries.
   * @param options.countries Wire parameter.
   * @param options.end_date Wire parameter.
   * @param options.families Wire parameter.
   * @param options.include_holidays Wire parameter.
   * @param options.include_releases Wire parameter.
   * @param options.scope Wire parameter.
   * @param options.start_date Wire parameter.
   * @returns Decoded response with header metadata.
   */
  async create(
    options: CalendarSubscriptionsCreateOptions,
  ): Promise<models.CalendarSubscriptionCreated> {
    const query = new URLSearchParams();
    return this.#transport.request(
      "POST",
      encodePath("/v1/calendars/subscriptions", {}),
      query,
      encodeBody(
        {
          countries: options.countries,
          end_date: options.end_date,
          families: options.families,
          include_holidays: options.include_holidays,
          include_releases: options.include_releases,
          scope: options.scope,
          start_date: options.start_date,
        },
        ["countries", "end_date", "start_date"],
        [],
      ),
      decoders.decodeCalendarSubscriptionCreated,
      options.signal,
    );
  }
  /**
   * Revoke Calendar Subscription
   * Stability: stable.
   * @param subscription_id Calendar subscription ID (UUID).
   * @param options Query parameters, request fields and cancellation signal.
   * @param options.signal Cancels the call and further retries.
   * @returns Decoded response with header metadata.
   */
  async revoke(
    subscription_id: string,
    options: RequestOptions = {},
  ): Promise<models.NoContent> {
    const query = new URLSearchParams();
    return this.#transport.request(
      "DELETE",
      encodePath("/v1/calendars/subscriptions/{subscription_id}", {
        subscription_id: subscription_id,
      }),
      query,
      undefined,
      decoders.decodeNoContent,
      options.signal,
    );
  }
  /**
   * Read Calendar Subscription
   * Revocable calendar-only token URL returned once on subscription creation.
   * Stability: stable.
   * @param token Feed token: the 43-character secret in the subscription's feed URL, returned once when the subscription is created.
   * @returns Calendar feed URL; no request is made.
   */
  feedUrl(token: string): string {
    return (
      this.#transport.baseUrl +
      encodePath("/v1/calendars/subscriptions/{token}.ics", { token: token })
    );
  }
}
export interface CalendarsConvertDatesOptions extends RequestOptions {
  adjustment?: number;
  after_sunset?: boolean;
  ayanamsa?: string;
  calendars: string;
  country?: string;
  lat?: string | Decimal;
  lon?: string | Decimal;
  scheme?: HinduScheme;
  tz?: string;
}
export interface CalendarsFindDatesOptions extends RequestOptions {
  adhika?: boolean;
  adjustment?: number;
  ayanamsa?: string;
  country?: string;
  day?: number;
  era?: HinduEra;
  lat?: string | Decimal;
  leap_month?: boolean;
  lon?: string | Decimal;
  month?: number;
  month_key?: HinduMonthKey;
  paksha?: HinduPaksha;
  scheme?: HinduScheme;
  tz?: string;
  year?: number;
}
export interface CalendarsBusinessDaysOptions extends RequestOptions {
  add?: number;
  from: string;
  to?: string;
}
export interface CalendarsExchangeClosuresOptions extends RequestOptions {
  year?: number;
}
export interface CalendarsExchangeStatusOptions extends RequestOptions {
  at?: string;
  mic?: string;
}
export interface CalendarsHolidaysOnDateOptions extends RequestOptions {
  official_only?: boolean;
  scope?: HolidayScope;
}
export interface CalendarsNextHolidayOptions extends RequestOptions {
  from_date: string;
  official_only?: boolean;
  scope?: HolidayScope;
}
export interface CalendarsListHolidaysOptions extends RequestOptions {
  official_only?: boolean;
  scope?: HolidayScope;
  version_id?: string;
}
export interface CalendarsListRegistrationsOptions extends RequestOptions {
  cik?: string;
  class?: RegistrationClass;
  country?: string;
  cursor?: string;
  end?: string;
  form?: string;
  limit?: number;
  start?: string;
  ticker?: string;
}
export class Calendars {
  #transport: Transport;
  constructor(transport: Transport) {
    this.#transport = transport;
  }
  /**
   * One Gregorian date in other calendars
   * The date in each calendar listed in `calendars`: chinese, vietnamese, korean, japanese, hijri, persian, hindu, tamil, malayalam, bengali, odia, nepali, indian_national. Only the requested blocks come back. A date means the native day in force during that civil day's daytime; Hijri `after_sunset=true` gives the evening's day. Each calendar has its own range (422 `out_of_range` outside it) and names its `method`. Open to every account, with no history window.
   * Stability: stable.
   * @param date Required. YYYY-MM-DD, from 1900-01-01 to 2200-12-31. Each calendar then checks its own range.
   * @param options Query parameters, request fields and cancellation signal.
   * @param options.signal Cancels the call and further retries.
   * @param options.adjustment Only with `hijri`. Days added to the Umm al-Qura date; `official` is not.
   * @param options.after_sunset Only with `hijri`. True gives the evening's (next) Hijri day.
   * @param options.ayanamsa Only with `hindu`. Only `lahiri`.
   * @param options.calendars Comma-separated calendar keys (1 to 13, each once): chinese, vietnamese, korean, japanese, hijri, persian, hindu, tamil, malayalam, bengali, odia, nepali, indian_national.
   * @param options.country Only with `hijri`. Adds the country's official Hijri `official`.
   * @param options.lat Only with `hindu`. Send both `lat` and `lon`, or neither (New Delhi).
   * @param options.lon Wire parameter.
   * @param options.scheme Only with `hindu`. Default `amanta`.
   * @param options.tz IANA time zone of the place. Required with `lat` and `lon` (no zone is guessed from coordinates). Without a place: Asia/Kolkata (New Delhi); any other zone needs `lat` and `lon`.
   * @returns Decoded response with header metadata.
   */
  async convertDates(
    date: string,
    options: CalendarsConvertDatesOptions,
  ): Promise<models.ConvertDatesResponse> {
    const query = new URLSearchParams();
    addQuery(query, "adjustment", options.adjustment, "single", false, false);
    addQuery(
      query,
      "after_sunset",
      options.after_sunset,
      "single",
      false,
      false,
    );
    addQuery(query, "ayanamsa", options.ayanamsa, "single", false, false);
    addQuery(query, "calendars", options.calendars, "single", true, false);
    addQuery(query, "country", options.country, "single", false, false);
    addQuery(query, "lat", options.lat, "single", false, true);
    addQuery(query, "lon", options.lon, "single", false, true);
    addQuery(query, "scheme", options.scheme, "single", false, false);
    addQuery(query, "tz", options.tz, "single", false, false);
    return this.#transport.request(
      "GET",
      encodePath("/v1/calendars/dates/{date}", { date: date }),
      query,
      undefined,
      decoders.decodeConvertDatesResponse,
      options.signal,
    );
  }
  /**
   * Gregorian dates of a native calendar date
   * The Gregorian date(s) of a date written in another calendar. The native date goes in the query because YYYY-MM-DD cannot hold leap months, adhika, paksha or era. `dates` is always a list: a Hindu tithi can be skipped (none) or span two days (two). A day the calendar does not have, such as Hijri day 30 of a 29-day month, is 422 `non_existent_date`, never moved to another day. Open to every account, with no history window.
   * Stability: stable.
   * @param calendar Calendar key, one of chinese, vietnamese, korean, japanese, hijri, persian, hindu, tamil, malayalam, bengali, odia, nepali or indian_national, for example chinese.
   * @param options Query parameters, request fields and cancellation signal.
   * @param options.signal Cancels the call and further retries.
   * @param options.adhika Only `hindu`. Default false.
   * @param options.adjustment Only `hijri`.
   * @param options.ayanamsa Only `hindu`. Only `lahiri`.
   * @param options.country Only `hijri`. Adds the country's official dates.
   * @param options.day For `hindu` the tithi, 1-15 within `paksha`.
   * @param options.era Only `hindu`. Required.
   * @param options.lat Only with `hindu`. Send both `lat` and `lon`, or neither (New Delhi).
   * @param options.leap_month Lunisolar calendars. Default false.
   * @param options.lon Wire parameter.
   * @param options.month Not for `hindu`: use `month_key`.
   * @param options.month_key Only `hindu`.
   * @param options.paksha Only `hindu`. Required.
   * @param options.scheme Only `hindu`. Default `amanta`.
   * @param options.tz IANA time zone of the place. Required with `lat` and `lon` (no zone is guessed from coordinates). Without a place: Asia/Kolkata (New Delhi); any other zone needs `lat` and `lon`.
   * @param options.year Wire parameter.
   * @returns Decoded response with header metadata.
   */
  async findDates(
    calendar: CalendarSystem,
    options: CalendarsFindDatesOptions = {},
  ): Promise<models.FindDatesResponse> {
    const query = new URLSearchParams();
    addQuery(query, "adhika", options.adhika, "single", false, false);
    addQuery(query, "adjustment", options.adjustment, "single", false, false);
    addQuery(query, "ayanamsa", options.ayanamsa, "single", false, false);
    addQuery(query, "country", options.country, "single", false, false);
    addQuery(query, "day", options.day, "single", false, false);
    addQuery(query, "era", options.era, "single", false, false);
    addQuery(query, "lat", options.lat, "single", false, true);
    addQuery(query, "leap_month", options.leap_month, "single", false, false);
    addQuery(query, "lon", options.lon, "single", false, true);
    addQuery(query, "month", options.month, "single", false, false);
    addQuery(query, "month_key", options.month_key, "single", false, false);
    addQuery(query, "paksha", options.paksha, "single", false, false);
    addQuery(query, "scheme", options.scheme, "single", false, false);
    addQuery(query, "tz", options.tz, "single", false, false);
    addQuery(query, "year", options.year, "single", false, false);
    return this.#transport.request(
      "GET",
      encodePath("/v1/calendars/dates/from/{calendar}", { calendar: calendar }),
      query,
      undefined,
      decoders.decodeFindDatesResponse,
      options.signal,
    );
  }
  /**
   * Get Business Days
   * Add business days to a date, or count them between two dates. Weekends are the country's own, from Unicode CLDR; holidays are the country's nationwide public holidays. Send `add` or `to`, not both. Returns 404 when no calendar is published for the country or a year the dates reach.
   * Stability: stable.
   * @param country ISO 3166-1 alpha-3 country code, for example USA.
   * @param options Query parameters, request fields and cancellation signal.
   * @param options.signal Cancels the call and further retries.
   * @param options.add Business days to move from `from`, -1000 to 1000; negative moves back.
   * @param options.from Start date, YYYY-MM-DD. It is not itself counted.
   * @param options.to End date, YYYY-MM-DD; counts the business days after `from` up to it.
   * @returns Decoded response with header metadata.
   */
  async businessDays(
    country: string,
    options: CalendarsBusinessDaysOptions,
  ): Promise<models.BusinessDays> {
    const query = new URLSearchParams();
    addQuery(query, "add", options.add, "single", false, false);
    addQuery(query, "from", options.from, "single", true, false);
    addQuery(query, "to", options.to, "single", false, false);
    return this.#transport.request(
      "GET",
      encodePath("/v1/calendars/business-days/{country}", { country: country }),
      query,
      undefined,
      decoders.decodeBusinessDays,
      options.signal,
    );
  }
  /**
   * Get Exchange Closures
   * Days an exchange is closed, closes early or opens late, in local exchange time, and its normal trading sessions (pre-market, regular, after-hours, by weekday). A `provisional` day comes from a government list or a moon-dependent date and can still move. Returns 404 when no calendar is published for the MIC, and for a `year` the calendar does not hold (the years `calendar_years` lists on the exchange list).
   * Stability: stable.
   * @param mic Market Identifier Code of the exchange, for example XNYS.
   * @param options Query parameters, request fields and cancellation signal.
   * @param options.signal Cancels the call and further retries.
   * @param options.year Calendar year; left out, every day of the years the calendar holds.
   * @returns Decoded response with header metadata.
   */
  async exchangeClosures(
    mic: string,
    options: CalendarsExchangeClosuresOptions = {},
  ): Promise<models.ExchangeClosures> {
    const query = new URLSearchParams();
    addQuery(query, "year", options.year, "single", false, false);
    return this.#transport.request(
      "GET",
      encodePath("/v1/calendars/exchanges/{mic}/closures", { mic: mic }),
      query,
      undefined,
      decoders.decodeExchangeClosures,
      options.signal,
    );
  }
  /**
   * Get Exchange Status
   * Whether an exchange's regular session is open at an instant, for one MIC or every exchange we have a calendar for. `status` is `open` only in the regular session; `session` names pre-market and after-hours windows, `reason` says why a closed exchange is closed, `closes_at` is today's regular close and `next_open_at` the next regular open. `holiday_calendar` is `not_published` when the exchange's calendar for that year is not held, so a holiday can read as open. With `mic` the answer is one object; without it, `exchanges` lists them all. Returns 404 for an unknown MIC.
   * Stability: stable.
   * @param options Query parameters, request fields and cancellation signal.
   * @param options.signal Cancels the call and further retries.
   * @param options.at Instant to check, RFC 3339 with a UTC offset; left out, now.
   * @param options.mic Market Identifier Code, for example XNYS; left out, every exchange.
   * @returns Decoded response with header metadata.
   */
  async exchangeStatus(
    options: CalendarsExchangeStatusOptions = {},
  ): Promise<models.ExchangeStatusAnswer> {
    const query = new URLSearchParams();
    addQuery(query, "at", options.at, "single", false, false);
    addQuery(query, "mic", options.mic, "single", false, false);
    return this.#transport.request(
      "GET",
      encodePath("/v1/calendars/exchanges/status", {}),
      query,
      undefined,
      decoders.decodeExchangeStatusAnswer,
      options.signal,
    );
  }
  /**
   * Official Hijri months of a country and year
   * Twelve Hijri months of an AH year (1356 to 1500) with the calculated first day and, where the country's authority has decided, the official one. `status` is `calculated` (no official value), `published` (an official yearly table, which can still change) or `announced` (final isbat or sighting). Countries: IDN, SAU, MYS, TUR, EGY, PAK. Open to every account, with no history window.
   * Stability: stable.
   * @param country Required. One of IDN, SAU, MYS, TUR, EGY and PAK. Another ISO code returns 404 not_covered. A value that is not an ISO 3166-1 alpha-3 code in capital letters returns 400.
   * @param year Hijri year, AH 1356 to 1500.
   * @param options Query parameters, request fields and cancellation signal.
   * @param options.signal Cancels the call and further retries.
   * @returns Decoded response with header metadata.
   */
  async hijriYear(
    country: string,
    year: number,
    options: RequestOptions = {},
  ): Promise<models.HijriYearResponse> {
    const query = new URLSearchParams();
    return this.#transport.request(
      "GET",
      encodePath("/v1/calendars/hijri/{country}/{year}", {
        country: country,
        year: year,
      }),
      query,
      undefined,
      decoders.decodeHijriYearResponse,
      options.signal,
    );
  }
  /**
   * Get Calendar Holidays On Date
   * Public holidays on one date, each marked `official` or `calculated`. Returns 404 when no calendar is held for the country, year or scope.
   * Stability: stable.
   * @param country Uppercase three-letter country code, for example USA.
   * @param date Date, YYYY-MM-DD.
   * @param options Query parameters, request fields and cancellation signal.
   * @param options.signal Cancels the call and further retries.
   * @param options.official_only Only official dates; a year with calculated dates alone answers 404.
   * @param options.scope Only holidays and coverage of this scope, for example national_public.
   * @returns Decoded response with header metadata.
   */
  async holidaysOnDate(
    country: string,
    date: string,
    options: CalendarsHolidaysOnDateOptions = {},
  ): Promise<models.CalendarHolidaysOnDate> {
    const query = new URLSearchParams();
    addQuery(
      query,
      "official_only",
      options.official_only,
      "single",
      false,
      false,
    );
    addQuery(query, "scope", options.scope, "single", false, false);
    return this.#transport.request(
      "GET",
      encodePath("/v1/calendars/holidays/{country}/on/{date}", {
        country: country,
        date: date,
      }),
      query,
      undefined,
      decoders.decodeCalendarHolidaysOnDate,
      options.signal,
    );
  }
  /**
   * Get Calendar Next Holiday
   * Next public holiday on or after a date, marked `official` or `calculated`. Returns 404 when no calendar is held for the country, year or scope.
   * Stability: stable.
   * @param country Uppercase three-letter country code, for example USA.
   * @param options Query parameters, request fields and cancellation signal.
   * @param options.signal Cancels the call and further retries.
   * @param options.from_date Date to search from, YYYY-MM-DD.
   * @param options.official_only Only official dates; a year with calculated dates alone answers 404.
   * @param options.scope Only holidays and coverage of this scope, for example national_public.
   * @returns Decoded response with header metadata.
   */
  async nextHoliday(
    country: string,
    options: CalendarsNextHolidayOptions,
  ): Promise<models.CalendarNextHoliday> {
    const query = new URLSearchParams();
    addQuery(query, "from_date", options.from_date, "single", true, false);
    addQuery(
      query,
      "official_only",
      options.official_only,
      "single",
      false,
      false,
    );
    addQuery(query, "scope", options.scope, "single", false, false);
    return this.#transport.request(
      "GET",
      encodePath("/v1/calendars/holidays/{country}/next", { country: country }),
      query,
      undefined,
      decoders.decodeCalendarNextHoliday,
      options.signal,
    );
  }
  /**
   * List Exchanges
   * Every exchange we hold trading hours for: MIC, name, time zone, trading windows by weekday and the years its holiday calendar is held for.
   * Stability: stable.
   * @param options Query parameters, request fields and cancellation signal.
   * @param options.signal Cancels the call and further retries.
   * @returns Decoded response with header metadata.
   */
  async listExchanges(
    options: RequestOptions = {},
  ): Promise<models.ExchangeList> {
    const query = new URLSearchParams();
    return this.#transport.request(
      "GET",
      encodePath("/v1/calendars/exchanges", {}),
      query,
      undefined,
      decoders.decodeExchangeList,
      options.signal,
    );
  }
  /**
   * List Calendar Holidays
   * Public holidays for a country and year, with the calendar coverage. Each date says `date_status`: `official` or `calculated` (not yet published by the government; a moon-sighted date can move by a day). An empty `subdivision_codes` list means the holiday applies nationwide. Returns 404 when no calendar is held for the country, year or scope.
   * Stability: stable.
   * @param country Uppercase three-letter country code, for example USA.
   * @param year Calendar year.
   * @param options Query parameters, request fields and cancellation signal.
   * @param options.signal Cancels the call and further retries.
   * @param options.official_only Only official dates; a year with calculated dates alone answers 404.
   * @param options.scope Only holidays and coverage of this scope, for example national_public.
   * @param options.version_id Immutable calendar version from a holiday event.
   * @returns Decoded response with header metadata.
   */
  async listHolidays(
    country: string,
    year: number,
    options: CalendarsListHolidaysOptions = {},
  ): Promise<models.CalendarHolidays> {
    const query = new URLSearchParams();
    addQuery(
      query,
      "official_only",
      options.official_only,
      "single",
      false,
      false,
    );
    addQuery(query, "scope", options.scope, "single", false, false);
    addQuery(query, "version_id", options.version_id, "single", false, false);
    return this.#transport.request(
      "GET",
      encodePath("/v1/calendars/holidays/{country}/{year}", {
        country: country,
        year: year,
      }),
      query,
      undefined,
      decoders.decodeCalendarHolidays,
      options.signal,
    );
  }
  /**
   * List registrations
   * Registration statements (S-1, F-1 and their amendments), final prospectuses (424B4, 424B1) and withdrawals (RW) filed in a window of up to 12 months, oldest first. Each row is one filing, and most filings are not IPOs: `class` says which kind each one is. US IPO and SPAC rows carry `offering`, with its status and, once priced, its final terms.
   * Stability: stable.
   * @param options Query parameters, request fields and cancellation signal.
   * @param options.signal Cancels the call and further retries.
   * @param options.cik Only filings of this SEC Central Index Key (leading zeros are optional). US only: with another country use `ticker`.
   * @param options.class Only filings of this class: ipo, spac, shell, resale or other.
   * @param options.country Three-letter country code of the registry. Left out means USA. A country the route does not cover is 404 not_covered.
   * @param options.cursor Wire parameter.
   * @param options.end Last filing day, inclusive. Left out means today (UTC). `start` to `end` touches at most 12 calendar months (400 range_too_large).
   * @param options.form Only filings of this form, for example S-1 or 424B4.
   * @param options.limit Wire parameter.
   * @param options.start First filing day (YYYY-MM-DD), inclusive. Left out means 30 days before `end`.
   * @param options.ticker Only filings that name this symbol on the cover (the proposed symbol of a company going public), or whose filer the catalogue knows under this ticker.
   * @returns Decoded response with header metadata.
   */
  async listRegistrations(
    options: CalendarsListRegistrationsOptions = {},
  ): Promise<models.RegistrationsPage> {
    const query = new URLSearchParams();
    addQuery(query, "cik", options.cik, "single", false, false);
    addQuery(query, "class", options.class, "single", false, false);
    addQuery(query, "country", options.country, "single", false, false);
    addQuery(query, "cursor", options.cursor, "single", false, false);
    addQuery(query, "end", options.end, "single", false, false);
    addQuery(query, "form", options.form, "single", false, false);
    addQuery(query, "limit", options.limit, "single", false, false);
    addQuery(query, "start", options.start, "single", false, false);
    addQuery(query, "ticker", options.ticker, "single", false, false);
    return this.#transport.request(
      "GET",
      encodePath("/v1/calendars/registrations", {}),
      query,
      undefined,
      decoders.decodeRegistrationsPage,
      options.signal,
    );
  }
  /**
   * List registrations
   * Registration statements (S-1, F-1 and their amendments), final prospectuses (424B4, 424B1) and withdrawals (RW) filed in a window of up to 12 months, oldest first. Each row is one filing, and most filings are not IPOs: `class` says which kind each one is. US IPO and SPAC rows carry `offering`, with its status and, once priced, its final terms.
   * Stability: stable.
   * @param options Query parameters, request fields and cancellation signal.
   * @param options.signal Cancels the call and further retries.
   * @param options.cik Only filings of this SEC Central Index Key (leading zeros are optional). US only: with another country use `ticker`.
   * @param options.class Only filings of this class: ipo, spac, shell, resale or other.
   * @param options.country Three-letter country code of the registry. Left out means USA. A country the route does not cover is 404 not_covered.
   * @param options.cursor Wire parameter.
   * @param options.end Last filing day, inclusive. Left out means today (UTC). `start` to `end` touches at most 12 calendar months (400 range_too_large).
   * @param options.form Only filings of this form, for example S-1 or 424B4.
   * @param options.limit Wire parameter.
   * @param options.start First filing day (YYYY-MM-DD), inclusive. Left out means 30 days before `end`.
   * @param options.ticker Only filings that name this symbol on the cover (the proposed symbol of a company going public), or whose filer the catalogue knows under this ticker.
   * @returns Items yielded lazily across pages.
   */
  listRegistrationsIter(
    options: CalendarsListRegistrationsOptions = {},
  ): AsyncIterableIterator<models.Registration> {
    return iterate(
      async (cursor) => {
        const page = await this.listRegistrations({ ...options, cursor });
        return { items: page.registrations, cursor: page.next_cursor };
      },
      options.cursor,
      this.#transport.signal(options.signal),
    );
  }
}
export interface CommoditiesPalmoilPhysicalObservationsOptions
  extends RequestOptions {
  cursor?: string;
  end?: string;
  limit?: number;
  price_month?: string;
  start?: string;
}
export interface CommoditiesPalmoilPhysicalPriceOptions extends RequestOptions {
  price_month?: string;
}
export interface CommoditiesPhysicalObservationsOptions extends RequestOptions {
  cursor?: string;
  end?: string;
  limit?: number;
  start?: string;
}
export interface CommoditiesPriceHistoryOptions extends RequestOptions {
  cursor?: string;
  end: string;
  interval?: BarInterval;
  limit?: number;
  start: string;
  unit?: string;
}
export interface CommoditiesSpotPriceOptions extends RequestOptions {
  unit?: string;
}
export interface CommoditiesListPalmoilPhysicalSeriesOptions
  extends RequestOptions {
  area?: string;
  country?: string;
  currency?: string;
  cursor?: string;
  limit?: number;
  price_type?: PalmoilPriceType;
  producer_arrangement?: ProducerArrangement;
  producer_type?: string;
  product?: PalmoilProduct;
}
export interface CommoditiesListPhysicalSeriesOptions extends RequestOptions {
  category?: PhysicalCategory;
  commodity?: string;
  country?: string;
  currency?: string;
  cursor?: string;
  limit?: number;
  price_type?: PhysicalPriceType;
}
export class Commodities {
  #transport: Transport;
  constructor(transport: Transport) {
    this.#transport = transport;
  }
  /**
   * Get Palmoil Observations
   * Palm-oil prices of one series by native period. Supply start and end together.
   * Stability: stable.
   * @param series_id Palm-oil series ID.
   * @param options Query parameters, request fields and cancellation signal.
   * @param options.signal Cancels the call and further retries.
   * @param options.cursor The next_cursor from the previous page.
   * @param options.end First day to exclude from the range. Supply start and end together.
   * @param options.limit Maximum rows per page.
   * @param options.price_month Month to read, YYYY-MM. MPOB CPO series only.
   * @param options.start First date to include. Supply start and end together.
   * @returns Decoded response with header metadata.
   */
  async palmoilPhysicalObservations(
    series_id: string,
    options: CommoditiesPalmoilPhysicalObservationsOptions = {},
  ): Promise<models.PalmoilHistory> {
    const query = new URLSearchParams();
    addQuery(query, "cursor", options.cursor, "single", false, false);
    addQuery(query, "end", options.end, "single", false, false);
    addQuery(query, "limit", options.limit, "single", false, false);
    addQuery(query, "price_month", options.price_month, "single", false, false);
    addQuery(query, "start", options.start, "single", false, false);
    return this.#transport.request(
      "GET",
      encodePath("/v1/commodities/palmoil/physical/{series_id}/observations", {
        series_id: series_id,
      }),
      query,
      undefined,
      decoders.decodePalmoilHistory,
      options.signal,
    );
  }
  /**
   * Get Palmoil Observations
   * Palm-oil prices of one series by native period. Supply start and end together.
   * Stability: stable.
   * @param series_id Palm-oil series ID.
   * @param options Query parameters, request fields and cancellation signal.
   * @param options.signal Cancels the call and further retries.
   * @param options.cursor The next_cursor from the previous page.
   * @param options.end First day to exclude from the range. Supply start and end together.
   * @param options.limit Maximum rows per page.
   * @param options.price_month Month to read, YYYY-MM. MPOB CPO series only.
   * @param options.start First date to include. Supply start and end together.
   * @returns Items yielded lazily across pages.
   */
  palmoilPhysicalObservationsIter(
    series_id: string,
    options: CommoditiesPalmoilPhysicalObservationsOptions = {},
  ): AsyncIterableIterator<models.PalmoilObservation> {
    return iterate(
      async (cursor) => {
        const page = await this.palmoilPhysicalObservations(series_id, {
          ...options,
          cursor,
        });
        if (page.kind === "unknown")
          return unknownPage(page, "observations", (value, tags) =>
            decoders.decodePalmoilObservation(value, {}, page.raw_body, tags),
          );
        return { items: page.observations, cursor: page.next_cursor };
      },
      options.cursor,
      this.#transport.signal(options.signal),
    );
  }
  /**
   * Get Palmoil Physical
   * Latest approved palm-oil price of one series: a single CPO price or a full FFB age schedule.
   * Stability: stable.
   * @param series_id Palm-oil series ID.
   * @param options Query parameters, request fields and cancellation signal.
   * @param options.signal Cancels the call and further retries.
   * @param options.price_month Month to read, YYYY-MM. MPOB CPO series only.
   * @returns Decoded response with header metadata.
   */
  async palmoilPhysicalPrice(
    series_id: string,
    options: CommoditiesPalmoilPhysicalPriceOptions = {},
  ): Promise<models.PalmoilPrice> {
    const query = new URLSearchParams();
    addQuery(query, "price_month", options.price_month, "single", false, false);
    return this.#transport.request(
      "GET",
      encodePath("/v1/commodities/palmoil/physical/{series_id}", {
        series_id: series_id,
      }),
      query,
      undefined,
      decoders.decodePalmoilPrice,
      options.signal,
    );
  }
  /**
   * Get Physical Latest
   * Latest published price of one physical price series.
   * Stability: stable.
   * @param series_id Series ID. `latest` is not a series ID.
   * @param options Query parameters, request fields and cancellation signal.
   * @param options.signal Cancels the call and further retries.
   * @returns Decoded response with header metadata.
   */
  async physicalLatest(
    series_id: string,
    options: RequestOptions = {},
  ): Promise<models.PhysicalLatest> {
    const query = new URLSearchParams();
    return this.#transport.request(
      "GET",
      encodePath("/v1/commodities/physical/series/{series_id}/latest", {
        series_id: series_id,
      }),
      query,
      undefined,
      decoders.decodePhysicalLatest,
      options.signal,
    );
  }
  /**
   * Get Physical Observations
   * Published prices of one physical price series. `start` is inclusive and `end` is exclusive. Supply start and end together.
   * Stability: stable.
   * @param series_id Series ID. `latest` is not a series ID.
   * @param options Query parameters, request fields and cancellation signal.
   * @param options.signal Cancels the call and further retries.
   * @param options.cursor The next_cursor from the previous page.
   * @param options.end First day to exclude from the range. Supply start and end together.
   * @param options.limit Maximum rows per page.
   * @param options.start First day to include. Supply start and end together.
   * @returns Decoded response with header metadata.
   */
  async physicalObservations(
    series_id: string,
    options: CommoditiesPhysicalObservationsOptions = {},
  ): Promise<models.PhysicalObservations> {
    const query = new URLSearchParams();
    addQuery(query, "cursor", options.cursor, "single", false, false);
    addQuery(query, "end", options.end, "single", false, false);
    addQuery(query, "limit", options.limit, "single", false, false);
    addQuery(query, "start", options.start, "single", false, false);
    return this.#transport.request(
      "GET",
      encodePath("/v1/commodities/physical/series/{series_id}/observations", {
        series_id: series_id,
      }),
      query,
      undefined,
      decoders.decodePhysicalObservations,
      options.signal,
    );
  }
  /**
   * Get Physical Observations
   * Published prices of one physical price series. `start` is inclusive and `end` is exclusive. Supply start and end together.
   * Stability: stable.
   * @param series_id Series ID. `latest` is not a series ID.
   * @param options Query parameters, request fields and cancellation signal.
   * @param options.signal Cancels the call and further retries.
   * @param options.cursor The next_cursor from the previous page.
   * @param options.end First day to exclude from the range. Supply start and end together.
   * @param options.limit Maximum rows per page.
   * @param options.start First day to include. Supply start and end together.
   * @returns Items yielded lazily across pages.
   */
  physicalObservationsIter(
    series_id: string,
    options: CommoditiesPhysicalObservationsOptions = {},
  ): AsyncIterableIterator<models.PhysicalObservation> {
    return iterate(
      async (cursor) => {
        const page = await this.physicalObservations(series_id, {
          ...options,
          cursor,
        });
        return { items: page.observations, cursor: page.next_cursor };
      },
      options.cursor,
      this.#transport.signal(options.signal),
    );
  }
  /**
   * Get Physical Series
   * Definition of one physical price series: commodity, category, product, country, area, price type, basis, tax_included, currency, unit, unit_key, unit_quantity, frequency, description, attribution, coverage_start and coverage_end. Grade, delivery term and origin are in basis. The basis, unit, currency and market of a published series never change.
   * Stability: stable.
   * @param series_id Series ID. `latest` is not a series ID.
   * @param options Query parameters, request fields and cancellation signal.
   * @param options.signal Cancels the call and further retries.
   * @returns Decoded response with header metadata.
   */
  async getPhysicalSeries(
    series_id: string,
    options: RequestOptions = {},
  ): Promise<models.PhysicalSeries> {
    const query = new URLSearchParams();
    return this.#transport.request(
      "GET",
      encodePath("/v1/commodities/physical/series/{series_id}", {
        series_id: series_id,
      }),
      query,
      undefined,
      decoders.decodePhysicalSeries,
      options.signal,
    );
  }
  /**
   * Get Commodity Price History
   * Closed price bars for one commodity and quote currency, from one minute to one day. A request may span at most 3 days of 1m bars, 14 days of 5m bars, 60 days of 15m bars; a longer range returns 400. Wider intervals have no cap.
   * Stability: stable.
   * @param commodity Path parameter. XAU, XAG, XPT, XPD, WTI (WTI crude oil), BRENT (Brent crude oil), or XCU (copper).
   * @param currency Path parameter, uppercase. Gold: USD, AUD, BGN, BRL, CAD, CHF, CNY, CZK, DKK, EUR, GBP, HKD, HUF, IDR, ILS, INR, ISK, JPY, KRW, MXN, MYR, NOK, NZD, PHP, PLN, RON, SEK, SGD, THB, TRY, or ZAR. Silver, platinum, palladium, WTI, BRENT and XCU: USD only.
   * @param options Query parameters, request fields and cancellation signal.
   * @param options.signal Cancels the call and further retries.
   * @param options.cursor Wire parameter.
   * @param options.end Wire parameter.
   * @param options.interval Wire parameter.
   * @param options.limit Wire parameter.
   * @param options.start Wire parameter.
   * @param options.unit Optional. The unit the price is per: `troy_ounce`, `gram`, `kilogram`, `pound` or `metric_ton`. Without it the price is per the commodity's own unit, as before. Gold, silver, platinum, palladium and copper take all five. Oil is quoted per barrel and takes `barrel` only. Any other value returns 400 `unit_not_supported` with the allowed units. `unit` and `unit_key` in the answer name the unit asked for.
   * @returns Decoded response with header metadata.
   */
  async priceHistory(
    commodity: string,
    currency: string,
    options: CommoditiesPriceHistoryOptions,
  ): Promise<models.CommodityBars> {
    const query = new URLSearchParams();
    addQuery(query, "cursor", options.cursor, "single", false, false);
    addQuery(query, "end", options.end, "single", true, false);
    addQuery(query, "interval", options.interval, "single", false, false);
    addQuery(query, "limit", options.limit, "single", false, false);
    addQuery(query, "start", options.start, "single", true, false);
    addQuery(query, "unit", options.unit, "single", false, false);
    return this.#transport.request(
      "GET",
      encodePath("/v1/commodities/spot/{commodity}/{currency}/bars", {
        commodity: commodity,
        currency: currency,
      }),
      query,
      undefined,
      decoders.decodeCommodityBars,
      options.signal,
    );
  }
  /**
   * Get Commodity Price History
   * Closed price bars for one commodity and quote currency, from one minute to one day. A request may span at most 3 days of 1m bars, 14 days of 5m bars, 60 days of 15m bars; a longer range returns 400. Wider intervals have no cap.
   * Stability: stable.
   * @param commodity Path parameter. XAU, XAG, XPT, XPD, WTI (WTI crude oil), BRENT (Brent crude oil), or XCU (copper).
   * @param currency Path parameter, uppercase. Gold: USD, AUD, BGN, BRL, CAD, CHF, CNY, CZK, DKK, EUR, GBP, HKD, HUF, IDR, ILS, INR, ISK, JPY, KRW, MXN, MYR, NOK, NZD, PHP, PLN, RON, SEK, SGD, THB, TRY, or ZAR. Silver, platinum, palladium, WTI, BRENT and XCU: USD only.
   * @param options Query parameters, request fields and cancellation signal.
   * @param options.signal Cancels the call and further retries.
   * @param options.cursor Wire parameter.
   * @param options.end Wire parameter.
   * @param options.interval Wire parameter.
   * @param options.limit Wire parameter.
   * @param options.start Wire parameter.
   * @param options.unit Optional. The unit the price is per: `troy_ounce`, `gram`, `kilogram`, `pound` or `metric_ton`. Without it the price is per the commodity's own unit, as before. Gold, silver, platinum, palladium and copper take all five. Oil is quoted per barrel and takes `barrel` only. Any other value returns 400 `unit_not_supported` with the allowed units. `unit` and `unit_key` in the answer name the unit asked for.
   * @returns Items yielded lazily across pages.
   */
  priceHistoryIter(
    commodity: string,
    currency: string,
    options: CommoditiesPriceHistoryOptions,
  ): AsyncIterableIterator<models.CommodityBar> {
    return iterate(
      async (cursor) => {
        const page = await this.priceHistory(commodity, currency, {
          ...options,
          cursor,
        });
        return { items: page.bars, cursor: page.next_cursor };
      },
      options.cursor,
      this.#transport.signal(options.signal),
    );
  }
  /**
   * Get Commodity Spot
   * Stability: stable.
   * @param commodity Path parameter. XAU, XAG, XPT, XPD, WTI (WTI crude oil), BRENT (Brent crude oil), or XCU (copper).
   * @param currency Path parameter, uppercase. Gold: USD, AUD, BGN, BRL, CAD, CHF, CNY, CZK, DKK, EUR, GBP, HKD, HUF, IDR, ILS, INR, ISK, JPY, KRW, MXN, MYR, NOK, NZD, PHP, PLN, RON, SEK, SGD, THB, TRY, or ZAR. Silver, platinum, palladium, WTI, BRENT and XCU: USD only.
   * @param options Query parameters, request fields and cancellation signal.
   * @param options.signal Cancels the call and further retries.
   * @param options.unit Optional. The unit the price is per: `troy_ounce`, `gram`, `kilogram`, `pound` or `metric_ton`. Without it the price is per the commodity's own unit, as before. Gold, silver, platinum, palladium and copper take all five. Oil is quoted per barrel and takes `barrel` only. Any other value returns 400 `unit_not_supported` with the allowed units. `unit` and `unit_key` in the answer name the unit asked for.
   * @returns Decoded response with header metadata.
   */
  async spotPrice(
    commodity: string,
    currency: string,
    options: CommoditiesSpotPriceOptions = {},
  ): Promise<models.CommoditySpot> {
    const query = new URLSearchParams();
    addQuery(query, "unit", options.unit, "single", false, false);
    return this.#transport.request(
      "GET",
      encodePath("/v1/commodities/spot/{commodity}/{currency}", {
        commodity: commodity,
        currency: currency,
      }),
      query,
      undefined,
      decoders.decodeCommoditySpot,
      options.signal,
    );
  }
  /**
   * List Palmoil Physical
   * List approved palm-oil price series. Filters combine. A filter that matches nothing returns an empty list.
   * Stability: stable.
   * @param options Query parameters, request fields and cancellation signal.
   * @param options.signal Cancels the call and further retries.
   * @param options.area Area code inside the country.
   * @param options.country ISO 3166-1 alpha-3 country code.
   * @param options.currency Quote currency, ISO 4217 code.
   * @param options.cursor The next_cursor from the previous page.
   * @param options.limit Maximum rows per page.
   * @param options.price_type Price definition.
   * @param options.producer_arrangement Producer arrangement: purchase_agreement or supported_scheme.
   * @param options.producer_type Producer type; only smallholder is supported.
   * @param options.product ffb (fresh fruit bunches) or cpo (crude palm oil).
   * @returns Decoded response with header metadata.
   */
  async listPalmoilPhysicalSeries(
    options: CommoditiesListPalmoilPhysicalSeriesOptions = {},
  ): Promise<models.PalmoilSeriesDiscovery> {
    const query = new URLSearchParams();
    addQuery(query, "area", options.area, "single", false, false);
    addQuery(query, "country", options.country, "single", false, false);
    addQuery(query, "currency", options.currency, "single", false, false);
    addQuery(query, "cursor", options.cursor, "single", false, false);
    addQuery(query, "limit", options.limit, "single", false, false);
    addQuery(query, "price_type", options.price_type, "single", false, false);
    addQuery(
      query,
      "producer_arrangement",
      options.producer_arrangement,
      "single",
      false,
      false,
    );
    addQuery(
      query,
      "producer_type",
      options.producer_type,
      "single",
      false,
      false,
    );
    addQuery(query, "product", options.product, "single", false, false);
    return this.#transport.request(
      "GET",
      encodePath("/v1/commodities/palmoil/physical", {}),
      query,
      undefined,
      decoders.decodePalmoilSeriesDiscovery,
      options.signal,
    );
  }
  /**
   * List Palmoil Physical
   * List approved palm-oil price series. Filters combine. A filter that matches nothing returns an empty list.
   * Stability: stable.
   * @param options Query parameters, request fields and cancellation signal.
   * @param options.signal Cancels the call and further retries.
   * @param options.area Area code inside the country.
   * @param options.country ISO 3166-1 alpha-3 country code.
   * @param options.currency Quote currency, ISO 4217 code.
   * @param options.cursor The next_cursor from the previous page.
   * @param options.limit Maximum rows per page.
   * @param options.price_type Price definition.
   * @param options.producer_arrangement Producer arrangement: purchase_agreement or supported_scheme.
   * @param options.producer_type Producer type; only smallholder is supported.
   * @param options.product ffb (fresh fruit bunches) or cpo (crude palm oil).
   * @returns Items yielded lazily across pages.
   */
  listPalmoilPhysicalSeriesIter(
    options: CommoditiesListPalmoilPhysicalSeriesOptions = {},
  ): AsyncIterableIterator<models.PalmoilSeries> {
    return iterate(
      async (cursor) => {
        const page = await this.listPalmoilPhysicalSeries({
          ...options,
          cursor,
        });
        return { items: page.series, cursor: page.next_cursor };
      },
      options.cursor,
      this.#transport.signal(options.signal),
    );
  }
  /**
   * List Physical Series
   * List physical price series: about 120 commodities across metals, battery materials, energy, fertilizer and chemical inputs, and agricultural goods, plus US retail fuel (EIA) and World Bank monthly benchmarks. Filters combine. A filter that matches nothing returns an empty list.
   * Stability: stable.
   * @param options Query parameters, request fields and cancellation signal.
   * @param options.signal Cancels the call and further retries.
   * @param options.category Commodity category.
   * @param options.commodity Commodity slug, for example wheat.
   * @param options.country Market: ISO 3166-1 alpha-3 code, WLD (world) or EUU (European Union).
   * @param options.currency Quote currency, ISO 4217 code.
   * @param options.cursor The next_cursor from the previous page.
   * @param options.limit Maximum rows per page.
   * @param options.price_type Price type, for example retail_average.
   * @returns Decoded response with header metadata.
   */
  async listPhysicalSeries(
    options: CommoditiesListPhysicalSeriesOptions = {},
  ): Promise<models.PhysicalSeriesPage> {
    const query = new URLSearchParams();
    addQuery(query, "category", options.category, "single", false, false);
    addQuery(query, "commodity", options.commodity, "single", false, false);
    addQuery(query, "country", options.country, "single", false, false);
    addQuery(query, "currency", options.currency, "single", false, false);
    addQuery(query, "cursor", options.cursor, "single", false, false);
    addQuery(query, "limit", options.limit, "single", false, false);
    addQuery(query, "price_type", options.price_type, "single", false, false);
    return this.#transport.request(
      "GET",
      encodePath("/v1/commodities/physical/series", {}),
      query,
      undefined,
      decoders.decodePhysicalSeriesPage,
      options.signal,
    );
  }
  /**
   * List Physical Series
   * List physical price series: about 120 commodities across metals, battery materials, energy, fertilizer and chemical inputs, and agricultural goods, plus US retail fuel (EIA) and World Bank monthly benchmarks. Filters combine. A filter that matches nothing returns an empty list.
   * Stability: stable.
   * @param options Query parameters, request fields and cancellation signal.
   * @param options.signal Cancels the call and further retries.
   * @param options.category Commodity category.
   * @param options.commodity Commodity slug, for example wheat.
   * @param options.country Market: ISO 3166-1 alpha-3 code, WLD (world) or EUU (European Union).
   * @param options.currency Quote currency, ISO 4217 code.
   * @param options.cursor The next_cursor from the previous page.
   * @param options.limit Maximum rows per page.
   * @param options.price_type Price type, for example retail_average.
   * @returns Items yielded lazily across pages.
   */
  listPhysicalSeriesIter(
    options: CommoditiesListPhysicalSeriesOptions = {},
  ): AsyncIterableIterator<models.PhysicalSeries> {
    return iterate(
      async (cursor) => {
        const page = await this.listPhysicalSeries({ ...options, cursor });
        return { items: page.series, cursor: page.next_cursor };
      },
      options.cursor,
      this.#transport.signal(options.signal),
    );
  }
}
export interface CompanyCalendarsDividendsOptions extends RequestOptions {
  country?: string;
  end?: string;
  start?: string;
}
export interface CompanyCalendarsEarningsOptions extends RequestOptions {
  country?: string;
  end?: string;
  start?: string;
}
export interface CompanyCalendarsSplitsOptions extends RequestOptions {
  country?: string;
  end?: string;
  start?: string;
}
export class CompanyCalendars {
  #transport: Transport;
  constructor(transport: Transport) {
    this.#transport = transport;
  }
  /**
   * Company dividends calendar
   * Dividends going ex in the window: the ex-date, the amount per share and its currency, and for US common stocks the declaration date and type (regular or special) where the company's 8-K states them. `start` and `end` are inclusive days (YYYY-MM-DD); left out, `start` is today (UTC) and `end` is `start`. Dates run from 30 days back to 90 days ahead (400 invalid_query outside), and a request spans at most 7 days (400 range_too_large). `country` is USA or TWN (another country is 404 not_covered). Only companies in our symbol list appear, with our id and name; units and share classes of one issuer are one row. Open to every account and one call a request.
   * Stability: stable.
   * @param options Query parameters, request fields and cancellation signal.
   * @param options.signal Cancels the call and further retries.
   * @param options.country Three-letter country code of the listing. Left out means USA. Dividends also cover TWN; splits and earnings cover USA only. Another country is 404 not_covered.
   * @param options.end Last day, inclusive. Left out means `start`. At most 7 days from `start` (400 range_too_large).
   * @param options.start First day (YYYY-MM-DD), inclusive. Left out means today (UTC). Between 30 days back and 90 days ahead.
   * @returns Decoded response with header metadata.
   */
  async dividends(
    options: CompanyCalendarsDividendsOptions = {},
  ): Promise<models.DividendsCalendar> {
    const query = new URLSearchParams();
    addQuery(query, "country", options.country, "single", false, false);
    addQuery(query, "end", options.end, "single", false, false);
    addQuery(query, "start", options.start, "single", false, false);
    return this.#transport.request(
      "GET",
      encodePath("/v1/calendars/dividends", {}),
      query,
      undefined,
      decoders.decodeDividendsCalendar,
      options.signal,
    );
  }
  /**
   * Company earnings calendar
   * Who reports earnings in the window, with the analysts' EPS and revenue estimates and the revenue once reported. A report date can be an estimate until the company announces it. `start` and `end` are inclusive days (YYYY-MM-DD); left out, `start` is today (UTC) and `end` is `start`. Dates run from 30 days back to 90 days ahead (400 invalid_query outside), and a request spans at most 7 days (400 range_too_large). `country` is USA, the only country for now (404 not_covered). Only companies in our symbol list appear, with our id and name; units and share classes of one issuer are one row. Open to every account and one call a request.
   * Stability: stable.
   * @param options Query parameters, request fields and cancellation signal.
   * @param options.signal Cancels the call and further retries.
   * @param options.country Three-letter country code of the listing. Left out means USA. Dividends also cover TWN; splits and earnings cover USA only. Another country is 404 not_covered.
   * @param options.end Last day, inclusive. Left out means `start`. At most 7 days from `start` (400 range_too_large).
   * @param options.start First day (YYYY-MM-DD), inclusive. Left out means today (UTC). Between 30 days back and 90 days ahead.
   * @returns Decoded response with header metadata.
   */
  async earnings(
    options: CompanyCalendarsEarningsOptions = {},
  ): Promise<models.EarningsCalendar> {
    const query = new URLSearchParams();
    addQuery(query, "country", options.country, "single", false, false);
    addQuery(query, "end", options.end, "single", false, false);
    addQuery(query, "start", options.start, "single", false, false);
    return this.#transport.request(
      "GET",
      encodePath("/v1/calendars/earnings", {}),
      query,
      undefined,
      decoders.decodeEarningsCalendar,
      options.signal,
    );
  }
  /**
   * Company splits calendar
   * Stock splits taking effect in the window, with the ratio as new shares for old (4:1 gives four for one; 1:10 is a reverse split). `start` and `end` are inclusive days (YYYY-MM-DD); left out, `start` is today (UTC) and `end` is `start`. Dates run from 30 days back to 90 days ahead (400 invalid_query outside), and a request spans at most 7 days (400 range_too_large). `country` is USA, the only country for now (404 not_covered). Only companies in our symbol list appear, with our id and name; units and share classes of one issuer are one row. Open to every account and one call a request.
   * Stability: stable.
   * @param options Query parameters, request fields and cancellation signal.
   * @param options.signal Cancels the call and further retries.
   * @param options.country Three-letter country code of the listing. Left out means USA. Dividends also cover TWN; splits and earnings cover USA only. Another country is 404 not_covered.
   * @param options.end Last day, inclusive. Left out means `start`. At most 7 days from `start` (400 range_too_large).
   * @param options.start First day (YYYY-MM-DD), inclusive. Left out means today (UTC). Between 30 days back and 90 days ahead.
   * @returns Decoded response with header metadata.
   */
  async splits(
    options: CompanyCalendarsSplitsOptions = {},
  ): Promise<models.SplitsCalendar> {
    const query = new URLSearchParams();
    addQuery(query, "country", options.country, "single", false, false);
    addQuery(query, "end", options.end, "single", false, false);
    addQuery(query, "start", options.start, "single", false, false);
    return this.#transport.request(
      "GET",
      encodePath("/v1/calendars/splits", {}),
      query,
      undefined,
      decoders.decodeSplitsCalendar,
      options.signal,
    );
  }
}
export interface EconomicsAverageWagesOptions extends RequestOptions {
  period?: string;
  series_id?: string;
}
export interface EconomicsAverageWagesHistoryOptions extends RequestOptions {
  cursor?: string;
  end?: string;
  limit?: number;
  series_id?: string;
  start?: string;
}
export interface EconomicsBusinessConfidenceOptions extends RequestOptions {
  period?: string;
  series_id?: string;
}
export interface EconomicsBusinessConfidenceHistoryOptions
  extends RequestOptions {
  cursor?: string;
  end?: string;
  limit?: number;
  series_id?: string;
  start?: string;
}
export interface EconomicsCentralBankBalanceSheetOptions
  extends RequestOptions {
  period?: string;
}
export interface EconomicsCentralBankProjectionsHistoryOptions
  extends RequestOptions {
  end?: string;
  start?: string;
  variable?: FedProjectionVariable;
}
export interface EconomicsCentralBankReservesOptions extends RequestOptions {
  period?: string;
}
export interface EconomicsConsumerConfidenceOptions extends RequestOptions {
  period?: string;
  series_id?: string;
}
export interface EconomicsConsumerConfidenceHistoryOptions
  extends RequestOptions {
  cursor?: string;
  end?: string;
  limit?: number;
  series_id?: string;
  start?: string;
}
export interface EconomicsCoreInflationHistoryOptions extends RequestOptions {
  cursor?: string;
  end?: string;
  limit?: number;
  start?: string;
}
export interface EconomicsCpiOptions extends RequestOptions {
  period?: string;
  version_id?: string;
}
export interface EconomicsCpiCategoriesHistoryOptions extends RequestOptions {
  cursor?: string;
  end?: string;
  limit?: number;
  start?: string;
}
export interface EconomicsCpiHistoryOptions extends RequestOptions {
  as_of?: string;
  cursor?: string;
  end?: string;
  limit?: number;
  start?: string;
  version?: string;
}
export interface EconomicsCurrentAccountOptions extends RequestOptions {
  period?: string;
  series_id?: string;
}
export interface EconomicsCurrentAccountHistoryOptions extends RequestOptions {
  cursor?: string;
  end?: string;
  limit?: number;
  series_id?: string;
  start?: string;
}
export interface EconomicsEffectiveExchangeRateOptions extends RequestOptions {
  basket?: EffectiveRateBasket;
  frequency?: EffectiveRateFrequency;
  type?: EffectiveRateType;
}
export interface EconomicsEffectiveExchangeRateHistoryOptions
  extends RequestOptions {
  basket?: EffectiveRateBasket;
  cursor?: string;
  end?: string;
  frequency?: EffectiveRateFrequency;
  limit?: number;
  start?: string;
  type?: EffectiveRateType;
}
export interface EconomicsEmploymentHistoryOptions extends RequestOptions {
  cursor?: string;
  end?: string;
  limit?: number;
  start?: string;
}
export interface EconomicsGetEquityRiskPremiumOptions extends RequestOptions {
  date?: string;
}
export interface EconomicsEquityRiskPremiumHistoryOptions
  extends RequestOptions {
  cursor?: string;
  end?: string;
  limit?: number;
  start?: string;
}
export interface EconomicsForecastsOptions extends RequestOptions {
  edition?: string;
  indicator: ForecastIndicator;
}
export interface EconomicsForeignDirectInvestmentHistoryOptions
  extends RequestOptions {
  end?: string;
  start?: string;
}
export interface EconomicsGdpOptions extends RequestOptions {
  period?: string;
  version_id?: string;
}
export interface EconomicsGdpDeflatorOptions extends RequestOptions {
  period?: string;
  series_id?: string;
}
export interface EconomicsGdpDeflatorHistoryOptions extends RequestOptions {
  cursor?: string;
  end?: string;
  limit?: number;
  series_id?: string;
  start?: string;
}
export interface EconomicsGdpGrowthOptions extends RequestOptions {
  period?: string;
  version_id?: string;
}
export interface EconomicsGdpGrowthHistoryOptions extends RequestOptions {
  as_of?: string;
  cursor?: string;
  end?: string;
  limit?: number;
  start?: string;
  version?: string;
}
export interface EconomicsGdpHistoryOptions extends RequestOptions {
  as_of?: string;
  cursor?: string;
  end?: string;
  limit?: number;
  start?: string;
  version?: string;
}
export interface EconomicsGovernmentBalanceHistoryOptions
  extends RequestOptions {
  end?: string;
  start?: string;
}
export interface EconomicsGovernmentConsumptionOptions extends RequestOptions {
  period?: string;
  series_id?: string;
}
export interface EconomicsGovernmentConsumptionHistoryOptions
  extends RequestOptions {
  cursor?: string;
  end?: string;
  limit?: number;
  series_id?: string;
  start?: string;
}
export interface EconomicsGovernmentDebtHistoryOptions extends RequestOptions {
  end?: string;
  start?: string;
}
export interface EconomicsGrossFixedCapitalFormationOptions
  extends RequestOptions {
  period?: string;
  series_id?: string;
}
export interface EconomicsGrossFixedCapitalFormationHistoryOptions
  extends RequestOptions {
  cursor?: string;
  end?: string;
  limit?: number;
  series_id?: string;
  start?: string;
}
export interface EconomicsHarmonisedInflationOptions extends RequestOptions {
  period?: string;
  series_id?: string;
}
export interface EconomicsHarmonisedInflationHistoryOptions
  extends RequestOptions {
  cursor?: string;
  end?: string;
  limit?: number;
  series_id?: string;
  start?: string;
}
export interface EconomicsHouseholdConsumptionOptions extends RequestOptions {
  period?: string;
  series_id?: string;
}
export interface EconomicsHouseholdConsumptionHistoryOptions
  extends RequestOptions {
  cursor?: string;
  end?: string;
  limit?: number;
  series_id?: string;
  start?: string;
}
export interface EconomicsIndustrialProductionOptions extends RequestOptions {
  period?: string;
  series_id?: string;
}
export interface EconomicsIndustrialProductionHistoryOptions
  extends RequestOptions {
  cursor?: string;
  end?: string;
  limit?: number;
  series_id?: string;
  start?: string;
}
export interface EconomicsInflationOptions extends RequestOptions {
  period?: string;
  version_id?: string;
}
export interface EconomicsInflationCalculatorOptions extends RequestOptions {
  amount: string | Decimal;
  from: string;
  to?: string;
}
export interface EconomicsInflationExpectationsOptions extends RequestOptions {
  measure: InflationExpectationMeasure;
}
export interface EconomicsInflationExpectationsHistoryOptions
  extends RequestOptions {
  cursor?: string;
  end?: string;
  limit?: number;
  measure: InflationExpectationMeasure;
  start?: string;
}
export interface EconomicsInflationHistoryOptions extends RequestOptions {
  as_of?: string;
  cursor?: string;
  end?: string;
  limit?: number;
  start?: string;
  version?: string;
}
export interface EconomicsJobVacanciesHistoryOptions extends RequestOptions {
  cursor?: string;
  end?: string;
  limit?: number;
  start?: string;
}
export interface EconomicsLabourCostsHistoryOptions extends RequestOptions {
  cursor?: string;
  end?: string;
  limit?: number;
  start?: string;
}
export interface EconomicsLabourForceParticipationOptions
  extends RequestOptions {
  period?: string;
  version_id?: string;
}
export interface EconomicsLabourForceParticipationHistoryOptions
  extends RequestOptions {
  as_of?: string;
  cursor?: string;
  end?: string;
  limit?: number;
  start?: string;
  version?: string;
}
export interface EconomicsMoneySupplyOptions extends RequestOptions {
  period?: string;
  series_id?: string;
}
export interface EconomicsMoneySupplyHistoryOptions extends RequestOptions {
  cursor?: string;
  end?: string;
  limit?: number;
  series_id?: string;
  start?: string;
}
export interface EconomicsPolicyRateOptions extends RequestOptions {
  date?: string;
}
export interface EconomicsPolicyRateHistoryOptions extends RequestOptions {
  cursor?: string;
  end?: string;
  limit?: number;
  start?: string;
}
export interface EconomicsPopulationHistoryOptions extends RequestOptions {
  as_of?: string;
  cursor?: string;
  end?: string;
  limit?: number;
  start?: string;
  version?: string;
}
export interface EconomicsProducerPricesOptions extends RequestOptions {
  period?: string;
  series_id?: string;
}
export interface EconomicsProducerPricesHistoryOptions extends RequestOptions {
  cursor?: string;
  end?: string;
  limit?: number;
  series_id?: string;
  start?: string;
}
export interface EconomicsPropertyPricesOptions extends RequestOptions {
  period?: string;
  series_id?: string;
}
export interface EconomicsPropertyPricesHistoryOptions extends RequestOptions {
  cursor?: string;
  end?: string;
  limit?: number;
  series_id?: string;
  start?: string;
}
export interface EconomicsRateDecisionsOptions extends RequestOptions {
  end?: string;
  limit?: number;
  start?: string;
}
export interface EconomicsRealGdpOptions extends RequestOptions {
  period?: string;
  series_id?: string;
}
export interface EconomicsRealGdpHistoryOptions extends RequestOptions {
  cursor?: string;
  end?: string;
  limit?: number;
  series_id?: string;
  start?: string;
}
export interface EconomicsRegionalCpiOptions extends RequestOptions {
  period?: string;
}
export interface EconomicsRegionalGdpOptions extends RequestOptions {
  period?: string;
}
export interface EconomicsGetReleaseOptions extends RequestOptions {
  version_id?: string;
}
export interface EconomicsRemittancesHistoryOptions extends RequestOptions {
  end?: string;
  start?: string;
}
export interface EconomicsRetailSalesOptions extends RequestOptions {
  period?: string;
  series_id?: string;
}
export interface EconomicsRetailSalesHistoryOptions extends RequestOptions {
  cursor?: string;
  end?: string;
  limit?: number;
  series_id?: string;
  start?: string;
}
export interface EconomicsTradeOptions extends RequestOptions {
  period?: string;
  version_id?: string;
}
export interface EconomicsTradeHistoryOptions extends RequestOptions {
  as_of?: string;
  cursor?: string;
  end?: string;
  limit?: number;
  start?: string;
  version?: string;
}
export interface EconomicsTradePricesHistoryOptions extends RequestOptions {
  cursor?: string;
  end?: string;
  limit?: number;
  start?: string;
}
export interface EconomicsUnemploymentOptions extends RequestOptions {
  period?: string;
  version_id?: string;
}
export interface EconomicsUnemploymentHistoryOptions extends RequestOptions {
  as_of?: string;
  cursor?: string;
  end?: string;
  limit?: number;
  start?: string;
  version?: string;
}
export interface EconomicsWagesHistoryOptions extends RequestOptions {
  cursor?: string;
  end?: string;
  limit?: number;
  start?: string;
}
export interface EconomicsYieldCurveOptions extends RequestOptions {
  curve_type?: YieldCurveType;
  date?: string;
  maturity?: Array<string>;
  spreads?: boolean;
  version_id?: string;
}
export interface EconomicsYieldCurveHistoryOptions extends RequestOptions {
  as_of?: string;
  cursor?: string;
  curve_type?: YieldCurveType;
  end?: string;
  limit?: number;
  maturity?: Array<string>;
  start?: string;
}
export interface EconomicsYouthUnemploymentHistoryOptions
  extends RequestOptions {
  cursor?: string;
  end?: string;
  limit?: number;
  start?: string;
}
export interface EconomicsListReleasesOptions extends RequestOptions {
  countries?: Array<string>;
  cursor?: string;
  end_date?: string;
  importance?: Array<EconomicReleaseDetailImportance>;
  indicator?: Array<string>;
  limit?: number;
  start_date?: string;
}
export interface EconomicsListSeriesOptions extends RequestOptions {
  cursor?: string;
  family?: EconomicsListSeriesFamily;
  limit?: number;
}
export interface EconomicsListTreasuryAuctionsOptions extends RequestOptions {
  cursor?: string;
  end?: string;
  limit?: number;
  start?: string;
  type?: TreasuryAuctionType;
}
export interface EconomicsListUpcomingTreasuryAuctionsOptions
  extends RequestOptions {
  type?: TreasuryAuctionType;
}
export interface EconomicsReadCatalogueLatestBatchOptions
  extends RequestOptions {
  ids: string;
}
export interface EconomicsReadCatalogueObservationsOptions
  extends RequestOptions {
  cursor?: string;
  end?: string;
  id: string;
  limit?: number;
  start?: string;
}
export interface EconomicsReadCatalogueSeriesOptions extends RequestOptions {
  id: string;
}
export interface EconomicsReadSeriesObservationsOptions extends RequestOptions {
  as_of?: string;
  cursor?: string;
  end?: string;
  limit?: number;
  start?: string;
  version?: string;
}
export interface EconomicsSearchCatalogueOptions extends RequestOptions {
  country?: string;
  cursor?: string;
  frequency?: CatalogueLatestFrequency;
  limit?: number;
  q?: string;
  source?: string;
}
export class Economics {
  #transport: Transport;
  constructor(transport: Transport) {
    this.#transport = transport;
  }
  /**
   * Get Depth Latest
   * Stability: stable.
   * @param country Path parameter.
   * @param options Query parameters, request fields and cancellation signal.
   * @param options.signal Cancels the call and further retries.
   * @param options.period Wire parameter.
   * @param options.series_id Wire parameter.
   * @returns Decoded response with header metadata.
   */
  async averageWages(
    country: string,
    options: EconomicsAverageWagesOptions = {},
  ): Promise<models.AverageWagesLatest> {
    const query = new URLSearchParams();
    addQuery(query, "period", options.period, "single", false, false);
    addQuery(query, "series_id", options.series_id, "single", false, false);
    return this.#transport.request(
      "GET",
      encodePath("/v1/economics/{country}/average-wages", { country: country }),
      query,
      undefined,
      decoders.decodeAverageWagesLatest,
      options.signal,
    );
  }
  /**
   * Get Depth History
   * Stability: stable.
   * @param country Path parameter.
   * @param options Query parameters, request fields and cancellation signal.
   * @param options.signal Cancels the call and further retries.
   * @param options.cursor Wire parameter.
   * @param options.end Wire parameter.
   * @param options.limit Wire parameter.
   * @param options.series_id Wire parameter.
   * @param options.start Wire parameter.
   * @returns Decoded response with header metadata.
   */
  async averageWagesHistory(
    country: string,
    options: EconomicsAverageWagesHistoryOptions = {},
  ): Promise<models.AverageWagesHistory> {
    const query = new URLSearchParams();
    addQuery(query, "cursor", options.cursor, "single", false, false);
    addQuery(query, "end", options.end, "single", false, false);
    addQuery(query, "limit", options.limit, "single", false, false);
    addQuery(query, "series_id", options.series_id, "single", false, false);
    addQuery(query, "start", options.start, "single", false, false);
    return this.#transport.request(
      "GET",
      encodePath("/v1/economics/{country}/average-wages/observations", {
        country: country,
      }),
      query,
      undefined,
      decoders.decodeAverageWagesHistory,
      options.signal,
    );
  }
  /**
   * Get Depth History
   * Stability: stable.
   * @param country Path parameter.
   * @param options Query parameters, request fields and cancellation signal.
   * @param options.signal Cancels the call and further retries.
   * @param options.cursor Wire parameter.
   * @param options.end Wire parameter.
   * @param options.limit Wire parameter.
   * @param options.series_id Wire parameter.
   * @param options.start Wire parameter.
   * @returns Items yielded lazily across pages.
   */
  averageWagesHistoryIter(
    country: string,
    options: EconomicsAverageWagesHistoryOptions = {},
  ): AsyncIterableIterator<models.AverageWagesObservation> {
    return iterate(
      async (cursor) => {
        const page = await this.averageWagesHistory(country, {
          ...options,
          cursor,
        });
        return { items: page.observations, cursor: page.next_cursor };
      },
      options.cursor,
      this.#transport.signal(options.signal),
    );
  }
  /**
   * Get Depth Latest
   * Stability: stable.
   * @param country Path parameter.
   * @param options Query parameters, request fields and cancellation signal.
   * @param options.signal Cancels the call and further retries.
   * @param options.period Wire parameter.
   * @param options.series_id Wire parameter.
   * @returns Decoded response with header metadata.
   */
  async businessConfidence(
    country: string,
    options: EconomicsBusinessConfidenceOptions = {},
  ): Promise<models.BusinessConfidenceLatest> {
    const query = new URLSearchParams();
    addQuery(query, "period", options.period, "single", false, false);
    addQuery(query, "series_id", options.series_id, "single", false, false);
    return this.#transport.request(
      "GET",
      encodePath("/v1/economics/{country}/business-confidence", {
        country: country,
      }),
      query,
      undefined,
      decoders.decodeBusinessConfidenceLatest,
      options.signal,
    );
  }
  /**
   * Get Depth History
   * Stability: stable.
   * @param country Path parameter.
   * @param options Query parameters, request fields and cancellation signal.
   * @param options.signal Cancels the call and further retries.
   * @param options.cursor Wire parameter.
   * @param options.end Wire parameter.
   * @param options.limit Wire parameter.
   * @param options.series_id Wire parameter.
   * @param options.start Wire parameter.
   * @returns Decoded response with header metadata.
   */
  async businessConfidenceHistory(
    country: string,
    options: EconomicsBusinessConfidenceHistoryOptions = {},
  ): Promise<models.BusinessConfidenceHistory> {
    const query = new URLSearchParams();
    addQuery(query, "cursor", options.cursor, "single", false, false);
    addQuery(query, "end", options.end, "single", false, false);
    addQuery(query, "limit", options.limit, "single", false, false);
    addQuery(query, "series_id", options.series_id, "single", false, false);
    addQuery(query, "start", options.start, "single", false, false);
    return this.#transport.request(
      "GET",
      encodePath("/v1/economics/{country}/business-confidence/observations", {
        country: country,
      }),
      query,
      undefined,
      decoders.decodeBusinessConfidenceHistory,
      options.signal,
    );
  }
  /**
   * Get Depth History
   * Stability: stable.
   * @param country Path parameter.
   * @param options Query parameters, request fields and cancellation signal.
   * @param options.signal Cancels the call and further retries.
   * @param options.cursor Wire parameter.
   * @param options.end Wire parameter.
   * @param options.limit Wire parameter.
   * @param options.series_id Wire parameter.
   * @param options.start Wire parameter.
   * @returns Items yielded lazily across pages.
   */
  businessConfidenceHistoryIter(
    country: string,
    options: EconomicsBusinessConfidenceHistoryOptions = {},
  ): AsyncIterableIterator<models.SignedDepthObservation> {
    return iterate(
      async (cursor) => {
        const page = await this.businessConfidenceHistory(country, {
          ...options,
          cursor,
        });
        return { items: page.observations, cursor: page.next_cursor };
      },
      options.cursor,
      this.#transport.signal(options.signal),
    );
  }
  /**
   * Get Central Bank Balance Sheet
   * Stability: stable.
   * @param country Use an uppercase ISO alpha-3 code for `country`.
   * @param options Query parameters, request fields and cancellation signal.
   * @param options.signal Cancels the call and further retries.
   * @param options.period Wire parameter.
   * @returns Decoded response with header metadata.
   */
  async centralBankBalanceSheet(
    country: string,
    options: EconomicsCentralBankBalanceSheetOptions = {},
  ): Promise<models.CentralBankBalanceSheet> {
    const query = new URLSearchParams();
    addQuery(query, "period", options.period, "single", false, false);
    return this.#transport.request(
      "GET",
      encodePath("/v1/economics/{country}/central-bank/balance-sheet", {
        country: country,
      }),
      query,
      undefined,
      decoders.decodeCentralBankBalanceSheet,
      options.signal,
    );
  }
  /**
   * Get Central Bank Projections
   * Stability: stable.
   * @param country ISO 3166 alpha-3 country code, for example DEU.
   * @param options Query parameters, request fields and cancellation signal.
   * @param options.signal Cancels the call and further retries.
   * @returns Decoded response with header metadata.
   */
  async centralBankProjections(
    country: string,
    options: RequestOptions = {},
  ): Promise<models.FedProjections> {
    const query = new URLSearchParams();
    return this.#transport.request(
      "GET",
      encodePath("/v1/economics/{country}/central-bank/projections", {
        country: country,
      }),
      query,
      undefined,
      decoders.decodeFedProjections,
      options.signal,
    );
  }
  /**
   * Get Central Bank Projections History
   * Stability: stable.
   * @param country ISO 3166 alpha-3 country code, for example DEU.
   * @param options Query parameters, request fields and cancellation signal.
   * @param options.signal Cancels the call and further retries.
   * @param options.end Wire parameter.
   * @param options.start Wire parameter.
   * @param options.variable Wire parameter.
   * @returns Decoded response with header metadata.
   */
  async centralBankProjectionsHistory(
    country: string,
    options: EconomicsCentralBankProjectionsHistoryOptions = {},
  ): Promise<models.FedProjectionsHistory> {
    const query = new URLSearchParams();
    addQuery(query, "end", options.end, "single", false, false);
    addQuery(query, "start", options.start, "single", false, false);
    addQuery(query, "variable", options.variable, "single", false, false);
    return this.#transport.request(
      "GET",
      encodePath("/v1/economics/{country}/central-bank/projections/history", {
        country: country,
      }),
      query,
      undefined,
      decoders.decodeFedProjectionsHistory,
      options.signal,
    );
  }
  /**
   * Get Central Bank Reserves
   * Stability: stable.
   * @param country Use an uppercase ISO alpha-3 code for `country`.
   * @param options Query parameters, request fields and cancellation signal.
   * @param options.signal Cancels the call and further retries.
   * @param options.period Wire parameter.
   * @returns Decoded response with header metadata.
   */
  async centralBankReserves(
    country: string,
    options: EconomicsCentralBankReservesOptions = {},
  ): Promise<models.CentralBankReserves> {
    const query = new URLSearchParams();
    addQuery(query, "period", options.period, "single", false, false);
    return this.#transport.request(
      "GET",
      encodePath("/v1/economics/{country}/central-bank/reserves", {
        country: country,
      }),
      query,
      undefined,
      decoders.decodeCentralBankReserves,
      options.signal,
    );
  }
  /**
   * Get Depth Latest
   * Stability: stable.
   * @param country Path parameter.
   * @param options Query parameters, request fields and cancellation signal.
   * @param options.signal Cancels the call and further retries.
   * @param options.period Wire parameter.
   * @param options.series_id Wire parameter.
   * @returns Decoded response with header metadata.
   */
  async consumerConfidence(
    country: string,
    options: EconomicsConsumerConfidenceOptions = {},
  ): Promise<models.ConsumerConfidenceLatest> {
    const query = new URLSearchParams();
    addQuery(query, "period", options.period, "single", false, false);
    addQuery(query, "series_id", options.series_id, "single", false, false);
    return this.#transport.request(
      "GET",
      encodePath("/v1/economics/{country}/consumer-confidence", {
        country: country,
      }),
      query,
      undefined,
      decoders.decodeConsumerConfidenceLatest,
      options.signal,
    );
  }
  /**
   * Get Depth History
   * Stability: stable.
   * @param country Path parameter.
   * @param options Query parameters, request fields and cancellation signal.
   * @param options.signal Cancels the call and further retries.
   * @param options.cursor Wire parameter.
   * @param options.end Wire parameter.
   * @param options.limit Wire parameter.
   * @param options.series_id Wire parameter.
   * @param options.start Wire parameter.
   * @returns Decoded response with header metadata.
   */
  async consumerConfidenceHistory(
    country: string,
    options: EconomicsConsumerConfidenceHistoryOptions = {},
  ): Promise<models.ConsumerConfidenceHistory> {
    const query = new URLSearchParams();
    addQuery(query, "cursor", options.cursor, "single", false, false);
    addQuery(query, "end", options.end, "single", false, false);
    addQuery(query, "limit", options.limit, "single", false, false);
    addQuery(query, "series_id", options.series_id, "single", false, false);
    addQuery(query, "start", options.start, "single", false, false);
    return this.#transport.request(
      "GET",
      encodePath("/v1/economics/{country}/consumer-confidence/observations", {
        country: country,
      }),
      query,
      undefined,
      decoders.decodeConsumerConfidenceHistory,
      options.signal,
    );
  }
  /**
   * Get Depth History
   * Stability: stable.
   * @param country Path parameter.
   * @param options Query parameters, request fields and cancellation signal.
   * @param options.signal Cancels the call and further retries.
   * @param options.cursor Wire parameter.
   * @param options.end Wire parameter.
   * @param options.limit Wire parameter.
   * @param options.series_id Wire parameter.
   * @param options.start Wire parameter.
   * @returns Items yielded lazily across pages.
   */
  consumerConfidenceHistoryIter(
    country: string,
    options: EconomicsConsumerConfidenceHistoryOptions = {},
  ): AsyncIterableIterator<models.SignedDepthObservation> {
    return iterate(
      async (cursor) => {
        const page = await this.consumerConfidenceHistory(country, {
          ...options,
          cursor,
        });
        return { items: page.observations, cursor: page.next_cursor };
      },
      options.cursor,
      this.#transport.signal(options.signal),
    );
  }
  /**
   * Get Core Inflation
   * Stability: stable.
   * @param country ISO 3166 alpha-3 country code, for example DEU.
   * @param options Query parameters, request fields and cancellation signal.
   * @param options.signal Cancels the call and further retries.
   * @returns Decoded response with header metadata.
   */
  async coreInflation(
    country: string,
    options: RequestOptions = {},
  ): Promise<models.CoreInflation> {
    const query = new URLSearchParams();
    return this.#transport.request(
      "GET",
      encodePath("/v1/economics/{country}/core-inflation", {
        country: country,
      }),
      query,
      undefined,
      decoders.decodeCoreInflation,
      options.signal,
    );
  }
  /**
   * Get Core Inflation History
   * Stability: stable.
   * @param country ISO 3166 alpha-3 country code, for example DEU.
   * @param options Query parameters, request fields and cancellation signal.
   * @param options.signal Cancels the call and further retries.
   * @param options.cursor Wire parameter.
   * @param options.end Wire parameter.
   * @param options.limit Wire parameter.
   * @param options.start Wire parameter.
   * @returns Decoded response with header metadata.
   */
  async coreInflationHistory(
    country: string,
    options: EconomicsCoreInflationHistoryOptions = {},
  ): Promise<models.CoreInflationHistory> {
    const query = new URLSearchParams();
    addQuery(query, "cursor", options.cursor, "single", false, false);
    addQuery(query, "end", options.end, "single", false, false);
    addQuery(query, "limit", options.limit, "single", false, false);
    addQuery(query, "start", options.start, "single", false, false);
    return this.#transport.request(
      "GET",
      encodePath("/v1/economics/{country}/core-inflation/observations", {
        country: country,
      }),
      query,
      undefined,
      decoders.decodeCoreInflationHistory,
      options.signal,
    );
  }
  /**
   * Get Core Inflation History
   * Stability: stable.
   * @param country ISO 3166 alpha-3 country code, for example DEU.
   * @param options Query parameters, request fields and cancellation signal.
   * @param options.signal Cancels the call and further retries.
   * @param options.cursor Wire parameter.
   * @param options.end Wire parameter.
   * @param options.limit Wire parameter.
   * @param options.start Wire parameter.
   * @returns Items yielded lazily across pages.
   */
  coreInflationHistoryIter(
    country: string,
    options: EconomicsCoreInflationHistoryOptions = {},
  ): AsyncIterableIterator<models.CoreInflationObservation> {
    return iterate(
      async (cursor) => {
        const page = await this.coreInflationHistory(country, {
          ...options,
          cursor,
        });
        return { items: page.observations, cursor: page.next_cursor };
      },
      options.cursor,
      this.#transport.signal(options.signal),
    );
  }
  /**
   * Get Country Profile
   * Stability: stable.
   * @param country ISO 3166 alpha-3 country code, for example DEU.
   * @param options Query parameters, request fields and cancellation signal.
   * @param options.signal Cancels the call and further retries.
   * @returns Decoded response with header metadata.
   */
  async countryProfile(
    country: string,
    options: RequestOptions = {},
  ): Promise<models.CountryProfile> {
    const query = new URLSearchParams();
    return this.#transport.request(
      "GET",
      encodePath("/v1/economics/{country}/profile", { country: country }),
      query,
      undefined,
      decoders.decodeCountryProfile,
      options.signal,
    );
  }
  /**
   * Get Cpi
   * Latest headline consumer price index for a country, or one period with `period`. The euro area (EMU) has no national index: its figure is Eurostat's harmonised index of consumer prices, all items (HICP), base 2025=100, and `classification` says so. Its newest month can be Eurostat's flash estimate; the status shows on the harmonised inflation route, not here.
   * Stability: stable.
   * @param country Uppercase three-letter country code, for example USA, or EMU for the euro area.
   * @param options Query parameters, request fields and cancellation signal.
   * @param options.signal Cancels the call and further retries.
   * @param options.period Period to read: YYYY-MM, or YYYY-QN for a country that publishes the series quarterly. Omit it for the latest period.
   * @param options.version_id Immutable publication version to read. Omit it for the current version.
   * @returns Decoded response with header metadata.
   */
  async cpi(
    country: string,
    options: EconomicsCpiOptions = {},
  ): Promise<models.Cpi> {
    const query = new URLSearchParams();
    addQuery(query, "period", options.period, "single", false, false);
    addQuery(query, "version_id", options.version_id, "single", false, false);
    return this.#transport.request(
      "GET",
      encodePath("/v1/economics/{country}/cpi", { country: country }),
      query,
      undefined,
      decoders.decodeCpi,
      options.signal,
    );
  }
  /**
   * Get Cpi Categories
   * Stability: stable.
   * @param country ISO 3166 alpha-3 country code, for example DEU.
   * @param options Query parameters, request fields and cancellation signal.
   * @param options.signal Cancels the call and further retries.
   * @returns Decoded response with header metadata.
   */
  async cpiCategories(
    country: string,
    options: RequestOptions = {},
  ): Promise<models.CpiCategories> {
    const query = new URLSearchParams();
    return this.#transport.request(
      "GET",
      encodePath("/v1/economics/{country}/cpi/categories", {
        country: country,
      }),
      query,
      undefined,
      decoders.decodeCpiCategories,
      options.signal,
    );
  }
  /**
   * Get Cpi Categories History
   * Stability: stable.
   * @param country ISO 3166 alpha-3 country code, for example DEU.
   * @param options Query parameters, request fields and cancellation signal.
   * @param options.signal Cancels the call and further retries.
   * @param options.cursor Wire parameter.
   * @param options.end Wire parameter.
   * @param options.limit Wire parameter.
   * @param options.start Wire parameter.
   * @returns Decoded response with header metadata.
   */
  async cpiCategoriesHistory(
    country: string,
    options: EconomicsCpiCategoriesHistoryOptions = {},
  ): Promise<models.CpiCategoriesHistory> {
    const query = new URLSearchParams();
    addQuery(query, "cursor", options.cursor, "single", false, false);
    addQuery(query, "end", options.end, "single", false, false);
    addQuery(query, "limit", options.limit, "single", false, false);
    addQuery(query, "start", options.start, "single", false, false);
    return this.#transport.request(
      "GET",
      encodePath("/v1/economics/{country}/cpi/categories/observations", {
        country: country,
      }),
      query,
      undefined,
      decoders.decodeCpiCategoriesHistory,
      options.signal,
    );
  }
  /**
   * Get Cpi Categories History
   * Stability: stable.
   * @param country ISO 3166 alpha-3 country code, for example DEU.
   * @param options Query parameters, request fields and cancellation signal.
   * @param options.signal Cancels the call and further retries.
   * @param options.cursor Wire parameter.
   * @param options.end Wire parameter.
   * @param options.limit Wire parameter.
   * @param options.start Wire parameter.
   * @returns Items yielded lazily across pages.
   */
  cpiCategoriesHistoryIter(
    country: string,
    options: EconomicsCpiCategoriesHistoryOptions = {},
  ): AsyncIterableIterator<models.CpiCategoriesMonth> {
    return iterate(
      async (cursor) => {
        const page = await this.cpiCategoriesHistory(country, {
          ...options,
          cursor,
        });
        return { items: page.observations, cursor: page.next_cursor };
      },
      options.cursor,
      this.#transport.signal(options.signal),
    );
  }
  /**
   * Get Cpi History
   * The headline consumer price index by period, oldest first. The euro area (EMU) has no national index: its figure is Eurostat's harmonised index of consumer prices, all items (HICP), base 2025=100, and `classification` says so.
   * Stability: stable.
   * @param country Uppercase three-letter country code, for example USA, or EMU for the euro area.
   * @param options Query parameters, request fields and cancellation signal.
   * @param options.signal Cancels the call and further retries.
   * @param options.as_of The series as published up to the end of this UTC day.
   * @param options.cursor The next_cursor from the previous page.
   * @param options.end Last period to include: YYYY, YYYY-MM or YYYY-QN.
   * @param options.limit Maximum periods per page.
   * @param options.start First period to include: YYYY, YYYY-MM or YYYY-QN.
   * @param options.version first_reported: the first value stored per period.
   * @returns Decoded response with header metadata.
   */
  async cpiHistory(
    country: string,
    options: EconomicsCpiHistoryOptions = {},
  ): Promise<models.CpiHistory> {
    const query = new URLSearchParams();
    addQuery(query, "as_of", options.as_of, "single", false, false);
    addQuery(query, "cursor", options.cursor, "single", false, false);
    addQuery(query, "end", options.end, "single", false, false);
    addQuery(query, "limit", options.limit, "single", false, false);
    addQuery(query, "start", options.start, "single", false, false);
    addQuery(query, "version", options.version, "single", false, false);
    return this.#transport.request(
      "GET",
      encodePath("/v1/economics/{country}/cpi/observations", {
        country: country,
      }),
      query,
      undefined,
      decoders.decodeCpiHistory,
      options.signal,
    );
  }
  /**
   * Get Cpi History
   * The headline consumer price index by period, oldest first. The euro area (EMU) has no national index: its figure is Eurostat's harmonised index of consumer prices, all items (HICP), base 2025=100, and `classification` says so.
   * Stability: stable.
   * @param country Uppercase three-letter country code, for example USA, or EMU for the euro area.
   * @param options Query parameters, request fields and cancellation signal.
   * @param options.signal Cancels the call and further retries.
   * @param options.as_of The series as published up to the end of this UTC day.
   * @param options.cursor The next_cursor from the previous page.
   * @param options.end Last period to include: YYYY, YYYY-MM or YYYY-QN.
   * @param options.limit Maximum periods per page.
   * @param options.start First period to include: YYYY, YYYY-MM or YYYY-QN.
   * @param options.version first_reported: the first value stored per period.
   * @returns Items yielded lazily across pages.
   */
  cpiHistoryIter(
    country: string,
    options: EconomicsCpiHistoryOptions = {},
  ): AsyncIterableIterator<models.CpiHistoryObservation> {
    return iterate(
      async (cursor) => {
        const page = await this.cpiHistory(country, { ...options, cursor });
        return { items: page.observations, cursor: page.next_cursor };
      },
      options.cursor,
      this.#transport.signal(options.signal),
    );
  }
  /**
   * Get a country's credit rating
   * The long-term sovereign credit rating of one country on Moody's scale, with its default spread in percent, from Aswath Damodaran's country risk table. `table_update` names the month the table was last updated.
   * Stability: stable.
   * @param country ISO 3166 alpha-3 country code, for example DEU.
   * @param options Query parameters, request fields and cancellation signal.
   * @param options.signal Cancels the call and further retries.
   * @returns Decoded response with header metadata.
   */
  async getCreditRating(
    country: string,
    options: RequestOptions = {},
  ): Promise<models.CreditRating> {
    const query = new URLSearchParams();
    return this.#transport.request(
      "GET",
      encodePath("/v1/economics/{country}/credit-rating", { country: country }),
      query,
      undefined,
      decoders.decodeCreditRating,
      options.signal,
    );
  }
  /**
   * Get Current Account
   * Latest quarterly current account balance for a country, or one quarter with `period`: the net balance of goods, services, income and transfers, in whole US dollars. Negative means a deficit. The International Monetary Fund distributes the series and `source` names the original publisher. The data is free from the IMF. Source: International Monetary Fund, Balance of Payments and International Investment Position Statistics (BOP/IIP).
   * Stability: stable.
   * @param country Uppercase three-letter country code from the coverage list.
   * @param options Query parameters, request fields and cancellation signal.
   * @param options.signal Cancels the call and further retries.
   * @param options.period Quarter to read, YYYY-Qn, for example 2026-Q2. Omit it for the latest quarter.
   * @param options.series_id Leave out. Each country has one series.
   * @returns Decoded response with header metadata.
   */
  async currentAccount(
    country: string,
    options: EconomicsCurrentAccountOptions = {},
  ): Promise<models.CurrentAccountLatest> {
    const query = new URLSearchParams();
    addQuery(query, "period", options.period, "single", false, false);
    addQuery(query, "series_id", options.series_id, "single", false, false);
    return this.#transport.request(
      "GET",
      encodePath("/v1/economics/{country}/current-account", {
        country: country,
      }),
      query,
      undefined,
      decoders.decodeCurrentAccountLatest,
      options.signal,
    );
  }
  /**
   * Get Current Account History
   * Quarterly current account balance, oldest first: the net balance of goods, services, income and transfers, in whole US dollars. Negative means a deficit. The International Monetary Fund distributes the series and `source` names the original publisher. The data is free from the IMF. Source: International Monetary Fund, Balance of Payments and International Investment Position Statistics (BOP/IIP).
   * Stability: stable.
   * @param country Uppercase three-letter country code from the coverage list.
   * @param options Query parameters, request fields and cancellation signal.
   * @param options.signal Cancels the call and further retries.
   * @param options.cursor The next_cursor from the previous page.
   * @param options.end Last quarter to include, YYYY-Qn.
   * @param options.limit Maximum periods per page.
   * @param options.series_id Leave out. Each country has one series.
   * @param options.start First quarter to include, YYYY-Qn.
   * @returns Decoded response with header metadata.
   */
  async currentAccountHistory(
    country: string,
    options: EconomicsCurrentAccountHistoryOptions = {},
  ): Promise<models.CurrentAccountHistory> {
    const query = new URLSearchParams();
    addQuery(query, "cursor", options.cursor, "single", false, false);
    addQuery(query, "end", options.end, "single", false, false);
    addQuery(query, "limit", options.limit, "single", false, false);
    addQuery(query, "series_id", options.series_id, "single", false, false);
    addQuery(query, "start", options.start, "single", false, false);
    return this.#transport.request(
      "GET",
      encodePath("/v1/economics/{country}/current-account/observations", {
        country: country,
      }),
      query,
      undefined,
      decoders.decodeCurrentAccountHistory,
      options.signal,
    );
  }
  /**
   * Get Current Account History
   * Quarterly current account balance, oldest first: the net balance of goods, services, income and transfers, in whole US dollars. Negative means a deficit. The International Monetary Fund distributes the series and `source` names the original publisher. The data is free from the IMF. Source: International Monetary Fund, Balance of Payments and International Investment Position Statistics (BOP/IIP).
   * Stability: stable.
   * @param country Uppercase three-letter country code from the coverage list.
   * @param options Query parameters, request fields and cancellation signal.
   * @param options.signal Cancels the call and further retries.
   * @param options.cursor The next_cursor from the previous page.
   * @param options.end Last quarter to include, YYYY-Qn.
   * @param options.limit Maximum periods per page.
   * @param options.series_id Leave out. Each country has one series.
   * @param options.start First quarter to include, YYYY-Qn.
   * @returns Items yielded lazily across pages.
   */
  currentAccountHistoryIter(
    country: string,
    options: EconomicsCurrentAccountHistoryOptions = {},
  ): AsyncIterableIterator<models.SignedDepthObservation> {
    return iterate(
      async (cursor) => {
        const page = await this.currentAccountHistory(country, {
          ...options,
          cursor,
        });
        return { items: page.observations, cursor: page.next_cursor };
      },
      options.cursor,
      this.#transport.signal(options.signal),
    );
  }
  /**
   * Latest trade-weighted currency index
   * The newest BIS effective exchange rate of a country's currency against its trading partners, with the period before: nominal or real, broad or narrow basket, monthly or (nominal only) daily. A higher value is a stronger currency. Source: Bank for International Settlements (BIS).
   * Stability: stable.
   * @param country ISO 3166 alpha-3 code, or EMU for the euro area.
   * @param options Query parameters, request fields and cancellation signal.
   * @param options.signal Cancels the call and further retries.
   * @param options.basket broad (64 trading partners) or narrow (the long-standing smaller basket, for fewer economies).
   * @param options.frequency monthly, or daily (nominal index only).
   * @param options.type nominal, or real (adjusted for relative consumer prices).
   * @returns Decoded response with header metadata.
   */
  async effectiveExchangeRate(
    country: string,
    options: EconomicsEffectiveExchangeRateOptions = {},
  ): Promise<models.EffectiveRate> {
    const query = new URLSearchParams();
    addQuery(query, "basket", options.basket, "single", false, false);
    addQuery(query, "frequency", options.frequency, "single", false, false);
    addQuery(query, "type", options.type, "single", false, false);
    return this.#transport.request(
      "GET",
      encodePath("/v1/economics/{country}/effective-exchange-rate", {
        country: country,
      }),
      query,
      undefined,
      decoders.decodeEffectiveRate,
      options.signal,
    );
  }
  /**
   * History of a trade-weighted currency index
   * One BIS effective exchange rate series, oldest first: monthly from 1964 at the earliest, nominal daily too. Up to 5,000 periods a page, with `next_cursor`. One call a page; a page with no period is free. Source: Bank for International Settlements (BIS).
   * Stability: stable.
   * @param country ISO 3166 alpha-3 code, or EMU for the euro area.
   * @param options Query parameters, request fields and cancellation signal.
   * @param options.signal Cancels the call and further retries.
   * @param options.basket broad (64 trading partners) or narrow (the long-standing smaller basket, for fewer economies).
   * @param options.cursor `next_cursor` of the page before. Send the same filters with it.
   * @param options.end Last period, YYYY-MM or a day.
   * @param options.frequency monthly, or daily (nominal index only).
   * @param options.limit Periods in a page, 1 to 5000.
   * @param options.start First period, YYYY-MM or a day.
   * @param options.type nominal, or real (adjusted for relative consumer prices).
   * @returns Decoded response with header metadata.
   */
  async effectiveExchangeRateHistory(
    country: string,
    options: EconomicsEffectiveExchangeRateHistoryOptions = {},
  ): Promise<models.EffectiveRateHistory> {
    const query = new URLSearchParams();
    addQuery(query, "basket", options.basket, "single", false, false);
    addQuery(query, "cursor", options.cursor, "single", false, false);
    addQuery(query, "end", options.end, "single", false, false);
    addQuery(query, "frequency", options.frequency, "single", false, false);
    addQuery(query, "limit", options.limit, "single", false, false);
    addQuery(query, "start", options.start, "single", false, false);
    addQuery(query, "type", options.type, "single", false, false);
    return this.#transport.request(
      "GET",
      encodePath(
        "/v1/economics/{country}/effective-exchange-rate/observations",
        { country: country },
      ),
      query,
      undefined,
      decoders.decodeEffectiveRateHistory,
      options.signal,
    );
  }
  /**
   * History of a trade-weighted currency index
   * One BIS effective exchange rate series, oldest first: monthly from 1964 at the earliest, nominal daily too. Up to 5,000 periods a page, with `next_cursor`. One call a page; a page with no period is free. Source: Bank for International Settlements (BIS).
   * Stability: stable.
   * @param country ISO 3166 alpha-3 code, or EMU for the euro area.
   * @param options Query parameters, request fields and cancellation signal.
   * @param options.signal Cancels the call and further retries.
   * @param options.basket broad (64 trading partners) or narrow (the long-standing smaller basket, for fewer economies).
   * @param options.cursor `next_cursor` of the page before. Send the same filters with it.
   * @param options.end Last period, YYYY-MM or a day.
   * @param options.frequency monthly, or daily (nominal index only).
   * @param options.limit Periods in a page, 1 to 5000.
   * @param options.start First period, YYYY-MM or a day.
   * @param options.type nominal, or real (adjusted for relative consumer prices).
   * @returns Items yielded lazily across pages.
   */
  effectiveExchangeRateHistoryIter(
    country: string,
    options: EconomicsEffectiveExchangeRateHistoryOptions = {},
  ): AsyncIterableIterator<models.EffectiveRatePoint> {
    return iterate(
      async (cursor) => {
        const page = await this.effectiveExchangeRateHistory(country, {
          ...options,
          cursor,
        });
        return { items: page.observations, cursor: page.next_cursor };
      },
      options.cursor,
      this.#transport.signal(options.signal),
    );
  }
  /**
   * Get Employment
   * Stability: stable.
   * @param country ISO 3166 alpha-3 country code, for example DEU.
   * @param options Query parameters, request fields and cancellation signal.
   * @param options.signal Cancels the call and further retries.
   * @returns Decoded response with header metadata.
   */
  async employment(
    country: string,
    options: RequestOptions = {},
  ): Promise<models.Employment> {
    const query = new URLSearchParams();
    return this.#transport.request(
      "GET",
      encodePath("/v1/economics/{country}/employment", { country: country }),
      query,
      undefined,
      decoders.decodeEmployment,
      options.signal,
    );
  }
  /**
   * Get Employment History
   * Stability: stable.
   * @param country ISO 3166 alpha-3 country code, for example DEU.
   * @param options Query parameters, request fields and cancellation signal.
   * @param options.signal Cancels the call and further retries.
   * @param options.cursor Wire parameter.
   * @param options.end Wire parameter.
   * @param options.limit Wire parameter.
   * @param options.start Wire parameter.
   * @returns Decoded response with header metadata.
   */
  async employmentHistory(
    country: string,
    options: EconomicsEmploymentHistoryOptions = {},
  ): Promise<models.EmploymentHistory> {
    const query = new URLSearchParams();
    addQuery(query, "cursor", options.cursor, "single", false, false);
    addQuery(query, "end", options.end, "single", false, false);
    addQuery(query, "limit", options.limit, "single", false, false);
    addQuery(query, "start", options.start, "single", false, false);
    return this.#transport.request(
      "GET",
      encodePath("/v1/economics/{country}/employment/observations", {
        country: country,
      }),
      query,
      undefined,
      decoders.decodeEmploymentHistory,
      options.signal,
    );
  }
  /**
   * Get Employment History
   * Stability: stable.
   * @param country ISO 3166 alpha-3 country code, for example DEU.
   * @param options Query parameters, request fields and cancellation signal.
   * @param options.signal Cancels the call and further retries.
   * @param options.cursor Wire parameter.
   * @param options.end Wire parameter.
   * @param options.limit Wire parameter.
   * @param options.start Wire parameter.
   * @returns Items yielded lazily across pages.
   */
  employmentHistoryIter(
    country: string,
    options: EconomicsEmploymentHistoryOptions = {},
  ): AsyncIterableIterator<models.EmploymentObservation> {
    return iterate(
      async (cursor) => {
        const page = await this.employmentHistory(country, {
          ...options,
          cursor,
        });
        return { items: page.observations, cursor: page.next_cursor };
      },
      options.cursor,
      this.#transport.signal(options.signal),
    );
  }
  /**
   * Get a country's equity risk premium
   * The latest equity risk premium of one country, or the latest on or before `date`: the mature market premium, the country default spread, the volatility ratio, the country risk premium and the total, each with its basis.
   * Stability: stable.
   * @param country ISO 3166 alpha-3 country code, for example DEU.
   * @param options Query parameters, request fields and cancellation signal.
   * @param options.signal Cancels the call and further retries.
   * @param options.date Wire parameter.
   * @returns Decoded response with header metadata.
   */
  async getEquityRiskPremium(
    country: string,
    options: EconomicsGetEquityRiskPremiumOptions = {},
  ): Promise<models.EquityRiskPremium> {
    const query = new URLSearchParams();
    addQuery(query, "date", options.date, "single", false, false);
    return this.#transport.request(
      "GET",
      encodePath("/v1/economics/{country}/equity-risk-premium", {
        country: country,
      }),
      query,
      undefined,
      decoders.decodeEquityRiskPremium,
      options.signal,
    );
  }
  /**
   * Get equity risk premium history
   * The equity risk premium of one country by date, oldest first, paged with `next_cursor`.
   * Stability: stable.
   * @param country ISO 3166 alpha-3 country code, for example DEU.
   * @param options Query parameters, request fields and cancellation signal.
   * @param options.signal Cancels the call and further retries.
   * @param options.cursor Wire parameter.
   * @param options.end Wire parameter.
   * @param options.limit Wire parameter.
   * @param options.start Wire parameter.
   * @returns Decoded response with header metadata.
   */
  async equityRiskPremiumHistory(
    country: string,
    options: EconomicsEquityRiskPremiumHistoryOptions = {},
  ): Promise<models.EquityRiskPremiumHistoryResponse> {
    const query = new URLSearchParams();
    addQuery(query, "cursor", options.cursor, "single", false, false);
    addQuery(query, "end", options.end, "single", false, false);
    addQuery(query, "limit", options.limit, "single", false, false);
    addQuery(query, "start", options.start, "single", false, false);
    return this.#transport.request(
      "GET",
      encodePath("/v1/economics/{country}/equity-risk-premium/history", {
        country: country,
      }),
      query,
      undefined,
      decoders.decodeEquityRiskPremiumHistoryResponse,
      options.signal,
    );
  }
  /**
   * Get equity risk premium history
   * The equity risk premium of one country by date, oldest first, paged with `next_cursor`.
   * Stability: stable.
   * @param country ISO 3166 alpha-3 country code, for example DEU.
   * @param options Query parameters, request fields and cancellation signal.
   * @param options.signal Cancels the call and further retries.
   * @param options.cursor Wire parameter.
   * @param options.end Wire parameter.
   * @param options.limit Wire parameter.
   * @param options.start Wire parameter.
   * @returns Items yielded lazily across pages.
   */
  equityRiskPremiumHistoryIter(
    country: string,
    options: EconomicsEquityRiskPremiumHistoryOptions = {},
  ): AsyncIterableIterator<models.EquityRiskPremium> {
    return iterate(
      async (cursor) => {
        const page = await this.equityRiskPremiumHistory(country, {
          ...options,
          cursor,
        });
        return { items: page.observations, cursor: page.next_cursor };
      },
      options.cursor,
      this.#transport.signal(options.signal),
    );
  }
  /**
   * Get an official forecast for a country
   * The IMF World Economic Outlook's forecast of one indicator for one country, year by year from the edition's own year. `edition` names the WEO round; omit it for the latest.
   * Stability: stable.
   * @param country ISO 3166 alpha-3 country code, for example DEU.
   * @param options Query parameters, request fields and cancellation signal.
   * @param options.signal Cancels the call and further retries.
   * @param options.edition Wire parameter.
   * @param options.indicator gdp_growth, inflation (average), inflation_end_of_period, unemployment, current_account_gdp, government_debt_gdp, government_balance_gdp or gdp_usd.
   * @returns Decoded response with header metadata.
   */
  async forecasts(
    country: string,
    options: EconomicsForecastsOptions,
  ): Promise<models.Forecasts> {
    const query = new URLSearchParams();
    addQuery(query, "edition", options.edition, "single", false, false);
    addQuery(query, "indicator", options.indicator, "single", true, false);
    return this.#transport.request(
      "GET",
      encodePath("/v1/economics/{country}/forecasts", { country: country }),
      query,
      undefined,
      decoders.decodeForecasts,
      options.signal,
    );
  }
  /**
   * Get Foreign Direct Investment
   * Stability: stable.
   * @param country ISO 3166 alpha-3 country code, for example DEU.
   * @param options Query parameters, request fields and cancellation signal.
   * @param options.signal Cancels the call and further retries.
   * @returns Decoded response with header metadata.
   */
  async foreignDirectInvestment(
    country: string,
    options: RequestOptions = {},
  ): Promise<models.CapitalFlow> {
    const query = new URLSearchParams();
    return this.#transport.request(
      "GET",
      encodePath("/v1/economics/{country}/foreign-direct-investment", {
        country: country,
      }),
      query,
      undefined,
      decoders.decodeCapitalFlow,
      options.signal,
    );
  }
  /**
   * Get Foreign Direct Investment History
   * Stability: stable.
   * @param country ISO 3166 alpha-3 country code, for example DEU.
   * @param options Query parameters, request fields and cancellation signal.
   * @param options.signal Cancels the call and further retries.
   * @param options.end Wire parameter.
   * @param options.start Wire parameter.
   * @returns Decoded response with header metadata.
   */
  async foreignDirectInvestmentHistory(
    country: string,
    options: EconomicsForeignDirectInvestmentHistoryOptions = {},
  ): Promise<models.CapitalFlowHistory> {
    const query = new URLSearchParams();
    addQuery(query, "end", options.end, "single", false, false);
    addQuery(query, "start", options.start, "single", false, false);
    return this.#transport.request(
      "GET",
      encodePath(
        "/v1/economics/{country}/foreign-direct-investment/observations",
        { country: country },
      ),
      query,
      undefined,
      decoders.decodeCapitalFlowHistory,
      options.signal,
    );
  }
  /**
   * Get Gdp
   * Latest GDP at current prices for a country, or one period with `period`.
   * Stability: stable.
   * @param country Uppercase three-letter country code, for example USA.
   * @param options Query parameters, request fields and cancellation signal.
   * @param options.signal Cancels the call and further retries.
   * @param options.period Period to read: YYYY-QN. Omit it for the latest period.
   * @param options.version_id Immutable publication version to read. Omit it for the current version.
   * @returns Decoded response with header metadata.
   */
  async gdp(
    country: string,
    options: EconomicsGdpOptions = {},
  ): Promise<models.Gdp> {
    const query = new URLSearchParams();
    addQuery(query, "period", options.period, "single", false, false);
    addQuery(query, "version_id", options.version_id, "single", false, false);
    return this.#transport.request(
      "GET",
      encodePath("/v1/economics/{country}/gdp", { country: country }),
      query,
      undefined,
      decoders.decodeGdp,
      options.signal,
    );
  }
  /**
   * Get Depth Latest
   * Stability: stable.
   * @param country Path parameter.
   * @param options Query parameters, request fields and cancellation signal.
   * @param options.signal Cancels the call and further retries.
   * @param options.period Wire parameter.
   * @param options.series_id Wire parameter.
   * @returns Decoded response with header metadata.
   */
  async gdpDeflator(
    country: string,
    options: EconomicsGdpDeflatorOptions = {},
  ): Promise<models.GdpDeflatorLatest> {
    const query = new URLSearchParams();
    addQuery(query, "period", options.period, "single", false, false);
    addQuery(query, "series_id", options.series_id, "single", false, false);
    return this.#transport.request(
      "GET",
      encodePath("/v1/economics/{country}/gdp-deflator", { country: country }),
      query,
      undefined,
      decoders.decodeGdpDeflatorLatest,
      options.signal,
    );
  }
  /**
   * Get Depth History
   * Stability: stable.
   * @param country Path parameter.
   * @param options Query parameters, request fields and cancellation signal.
   * @param options.signal Cancels the call and further retries.
   * @param options.cursor Wire parameter.
   * @param options.end Wire parameter.
   * @param options.limit Wire parameter.
   * @param options.series_id Wire parameter.
   * @param options.start Wire parameter.
   * @returns Decoded response with header metadata.
   */
  async gdpDeflatorHistory(
    country: string,
    options: EconomicsGdpDeflatorHistoryOptions = {},
  ): Promise<models.GdpDeflatorHistory> {
    const query = new URLSearchParams();
    addQuery(query, "cursor", options.cursor, "single", false, false);
    addQuery(query, "end", options.end, "single", false, false);
    addQuery(query, "limit", options.limit, "single", false, false);
    addQuery(query, "series_id", options.series_id, "single", false, false);
    addQuery(query, "start", options.start, "single", false, false);
    return this.#transport.request(
      "GET",
      encodePath("/v1/economics/{country}/gdp-deflator/observations", {
        country: country,
      }),
      query,
      undefined,
      decoders.decodeGdpDeflatorHistory,
      options.signal,
    );
  }
  /**
   * Get Depth History
   * Stability: stable.
   * @param country Path parameter.
   * @param options Query parameters, request fields and cancellation signal.
   * @param options.signal Cancels the call and further retries.
   * @param options.cursor Wire parameter.
   * @param options.end Wire parameter.
   * @param options.limit Wire parameter.
   * @param options.series_id Wire parameter.
   * @param options.start Wire parameter.
   * @returns Items yielded lazily across pages.
   */
  gdpDeflatorHistoryIter(
    country: string,
    options: EconomicsGdpDeflatorHistoryOptions = {},
  ): AsyncIterableIterator<models.DepthObservation> {
    return iterate(
      async (cursor) => {
        const page = await this.gdpDeflatorHistory(country, {
          ...options,
          cursor,
        });
        return { items: page.observations, cursor: page.next_cursor };
      },
      options.cursor,
      this.#transport.signal(options.signal),
    );
  }
  /**
   * Get Gdp Growth
   * Latest real GDP growth for a country, or one period with `period`.
   * Stability: stable.
   * @param country Uppercase three-letter country code, for example USA.
   * @param options Query parameters, request fields and cancellation signal.
   * @param options.signal Cancels the call and further retries.
   * @param options.period Period to read: YYYY-QN. Omit it for the latest period.
   * @param options.version_id Immutable publication version to read. Omit it for the current version.
   * @returns Decoded response with header metadata.
   */
  async gdpGrowth(
    country: string,
    options: EconomicsGdpGrowthOptions = {},
  ): Promise<models.GdpGrowth> {
    const query = new URLSearchParams();
    addQuery(query, "period", options.period, "single", false, false);
    addQuery(query, "version_id", options.version_id, "single", false, false);
    return this.#transport.request(
      "GET",
      encodePath("/v1/economics/{country}/gdp-growth", { country: country }),
      query,
      undefined,
      decoders.decodeGdpGrowth,
      options.signal,
    );
  }
  /**
   * Get Gdp Growth History
   * The real GDP growth by period, oldest first.
   * Stability: stable.
   * @param country Uppercase three-letter country code, for example USA.
   * @param options Query parameters, request fields and cancellation signal.
   * @param options.signal Cancels the call and further retries.
   * @param options.as_of The series as published up to the end of this UTC day.
   * @param options.cursor The next_cursor from the previous page.
   * @param options.end Last period to include: YYYY, YYYY-MM or YYYY-QN.
   * @param options.limit Maximum periods per page.
   * @param options.start First period to include: YYYY, YYYY-MM or YYYY-QN.
   * @param options.version first_reported: the first value stored per period.
   * @returns Decoded response with header metadata.
   */
  async gdpGrowthHistory(
    country: string,
    options: EconomicsGdpGrowthHistoryOptions = {},
  ): Promise<models.GdpGrowthHistory> {
    const query = new URLSearchParams();
    addQuery(query, "as_of", options.as_of, "single", false, false);
    addQuery(query, "cursor", options.cursor, "single", false, false);
    addQuery(query, "end", options.end, "single", false, false);
    addQuery(query, "limit", options.limit, "single", false, false);
    addQuery(query, "start", options.start, "single", false, false);
    addQuery(query, "version", options.version, "single", false, false);
    return this.#transport.request(
      "GET",
      encodePath("/v1/economics/{country}/gdp-growth/observations", {
        country: country,
      }),
      query,
      undefined,
      decoders.decodeGdpGrowthHistory,
      options.signal,
    );
  }
  /**
   * Get Gdp Growth History
   * The real GDP growth by period, oldest first.
   * Stability: stable.
   * @param country Uppercase three-letter country code, for example USA.
   * @param options Query parameters, request fields and cancellation signal.
   * @param options.signal Cancels the call and further retries.
   * @param options.as_of The series as published up to the end of this UTC day.
   * @param options.cursor The next_cursor from the previous page.
   * @param options.end Last period to include: YYYY, YYYY-MM or YYYY-QN.
   * @param options.limit Maximum periods per page.
   * @param options.start First period to include: YYYY, YYYY-MM or YYYY-QN.
   * @param options.version first_reported: the first value stored per period.
   * @returns Items yielded lazily across pages.
   */
  gdpGrowthHistoryIter(
    country: string,
    options: EconomicsGdpGrowthHistoryOptions = {},
  ): AsyncIterableIterator<models.GdpGrowthHistoryObservation> {
    return iterate(
      async (cursor) => {
        const page = await this.gdpGrowthHistory(country, {
          ...options,
          cursor,
        });
        return { items: page.observations, cursor: page.next_cursor };
      },
      options.cursor,
      this.#transport.signal(options.signal),
    );
  }
  /**
   * Get Gdp History
   * The GDP at current prices by period, oldest first.
   * Stability: stable.
   * @param country Uppercase three-letter country code, for example USA.
   * @param options Query parameters, request fields and cancellation signal.
   * @param options.signal Cancels the call and further retries.
   * @param options.as_of The series as published up to the end of this UTC day.
   * @param options.cursor The next_cursor from the previous page.
   * @param options.end Last period to include: YYYY, YYYY-MM or YYYY-QN.
   * @param options.limit Maximum periods per page.
   * @param options.start First period to include: YYYY, YYYY-MM or YYYY-QN.
   * @param options.version first_reported: the first value stored per period.
   * @returns Decoded response with header metadata.
   */
  async gdpHistory(
    country: string,
    options: EconomicsGdpHistoryOptions = {},
  ): Promise<models.GdpHistory> {
    const query = new URLSearchParams();
    addQuery(query, "as_of", options.as_of, "single", false, false);
    addQuery(query, "cursor", options.cursor, "single", false, false);
    addQuery(query, "end", options.end, "single", false, false);
    addQuery(query, "limit", options.limit, "single", false, false);
    addQuery(query, "start", options.start, "single", false, false);
    addQuery(query, "version", options.version, "single", false, false);
    return this.#transport.request(
      "GET",
      encodePath("/v1/economics/{country}/gdp/observations", {
        country: country,
      }),
      query,
      undefined,
      decoders.decodeGdpHistory,
      options.signal,
    );
  }
  /**
   * Get Gdp History
   * The GDP at current prices by period, oldest first.
   * Stability: stable.
   * @param country Uppercase three-letter country code, for example USA.
   * @param options Query parameters, request fields and cancellation signal.
   * @param options.signal Cancels the call and further retries.
   * @param options.as_of The series as published up to the end of this UTC day.
   * @param options.cursor The next_cursor from the previous page.
   * @param options.end Last period to include: YYYY, YYYY-MM or YYYY-QN.
   * @param options.limit Maximum periods per page.
   * @param options.start First period to include: YYYY, YYYY-MM or YYYY-QN.
   * @param options.version first_reported: the first value stored per period.
   * @returns Items yielded lazily across pages.
   */
  gdpHistoryIter(
    country: string,
    options: EconomicsGdpHistoryOptions = {},
  ): AsyncIterableIterator<models.GdpHistoryObservation> {
    return iterate(
      async (cursor) => {
        const page = await this.gdpHistory(country, { ...options, cursor });
        return { items: page.observations, cursor: page.next_cursor };
      },
      options.cursor,
      this.#transport.signal(options.signal),
    );
  }
  /**
   * Get Government Balance
   * Stability: stable.
   * @param country ISO 3166 alpha-3 country code, for example DEU.
   * @param options Query parameters, request fields and cancellation signal.
   * @param options.signal Cancels the call and further retries.
   * @returns Decoded response with header metadata.
   */
  async governmentBalance(
    country: string,
    options: RequestOptions = {},
  ): Promise<models.GovernmentFinance> {
    const query = new URLSearchParams();
    return this.#transport.request(
      "GET",
      encodePath("/v1/economics/{country}/government/balance", {
        country: country,
      }),
      query,
      undefined,
      decoders.decodeGovernmentFinance,
      options.signal,
    );
  }
  /**
   * Get Government Balance History
   * Stability: stable.
   * @param country ISO 3166 alpha-3 country code, for example DEU.
   * @param options Query parameters, request fields and cancellation signal.
   * @param options.signal Cancels the call and further retries.
   * @param options.end Wire parameter.
   * @param options.start Wire parameter.
   * @returns Decoded response with header metadata.
   */
  async governmentBalanceHistory(
    country: string,
    options: EconomicsGovernmentBalanceHistoryOptions = {},
  ): Promise<models.GovernmentFinanceHistory> {
    const query = new URLSearchParams();
    addQuery(query, "end", options.end, "single", false, false);
    addQuery(query, "start", options.start, "single", false, false);
    return this.#transport.request(
      "GET",
      encodePath("/v1/economics/{country}/government/balance/observations", {
        country: country,
      }),
      query,
      undefined,
      decoders.decodeGovernmentFinanceHistory,
      options.signal,
    );
  }
  /**
   * Get Depth Latest
   * Stability: stable.
   * @param country Path parameter.
   * @param options Query parameters, request fields and cancellation signal.
   * @param options.signal Cancels the call and further retries.
   * @param options.period Wire parameter.
   * @param options.series_id Wire parameter.
   * @returns Decoded response with header metadata.
   */
  async governmentConsumption(
    country: string,
    options: EconomicsGovernmentConsumptionOptions = {},
  ): Promise<models.GovernmentConsumptionLatest> {
    const query = new URLSearchParams();
    addQuery(query, "period", options.period, "single", false, false);
    addQuery(query, "series_id", options.series_id, "single", false, false);
    return this.#transport.request(
      "GET",
      encodePath("/v1/economics/{country}/government-consumption", {
        country: country,
      }),
      query,
      undefined,
      decoders.decodeGovernmentConsumptionLatest,
      options.signal,
    );
  }
  /**
   * Get Depth History
   * Stability: stable.
   * @param country Path parameter.
   * @param options Query parameters, request fields and cancellation signal.
   * @param options.signal Cancels the call and further retries.
   * @param options.cursor Wire parameter.
   * @param options.end Wire parameter.
   * @param options.limit Wire parameter.
   * @param options.series_id Wire parameter.
   * @param options.start Wire parameter.
   * @returns Decoded response with header metadata.
   */
  async governmentConsumptionHistory(
    country: string,
    options: EconomicsGovernmentConsumptionHistoryOptions = {},
  ): Promise<models.GovernmentConsumptionHistory> {
    const query = new URLSearchParams();
    addQuery(query, "cursor", options.cursor, "single", false, false);
    addQuery(query, "end", options.end, "single", false, false);
    addQuery(query, "limit", options.limit, "single", false, false);
    addQuery(query, "series_id", options.series_id, "single", false, false);
    addQuery(query, "start", options.start, "single", false, false);
    return this.#transport.request(
      "GET",
      encodePath(
        "/v1/economics/{country}/government-consumption/observations",
        { country: country },
      ),
      query,
      undefined,
      decoders.decodeGovernmentConsumptionHistory,
      options.signal,
    );
  }
  /**
   * Get Depth History
   * Stability: stable.
   * @param country Path parameter.
   * @param options Query parameters, request fields and cancellation signal.
   * @param options.signal Cancels the call and further retries.
   * @param options.cursor Wire parameter.
   * @param options.end Wire parameter.
   * @param options.limit Wire parameter.
   * @param options.series_id Wire parameter.
   * @param options.start Wire parameter.
   * @returns Items yielded lazily across pages.
   */
  governmentConsumptionHistoryIter(
    country: string,
    options: EconomicsGovernmentConsumptionHistoryOptions = {},
  ): AsyncIterableIterator<models.DepthObservation> {
    return iterate(
      async (cursor) => {
        const page = await this.governmentConsumptionHistory(country, {
          ...options,
          cursor,
        });
        return { items: page.observations, cursor: page.next_cursor };
      },
      options.cursor,
      this.#transport.signal(options.signal),
    );
  }
  /**
   * Get Government Debt
   * Stability: stable.
   * @param country ISO 3166 alpha-3 country code, for example DEU.
   * @param options Query parameters, request fields and cancellation signal.
   * @param options.signal Cancels the call and further retries.
   * @returns Decoded response with header metadata.
   */
  async governmentDebt(
    country: string,
    options: RequestOptions = {},
  ): Promise<models.GovernmentFinance> {
    const query = new URLSearchParams();
    return this.#transport.request(
      "GET",
      encodePath("/v1/economics/{country}/government/debt", {
        country: country,
      }),
      query,
      undefined,
      decoders.decodeGovernmentFinance,
      options.signal,
    );
  }
  /**
   * Get Government Debt History
   * Stability: stable.
   * @param country ISO 3166 alpha-3 country code, for example DEU.
   * @param options Query parameters, request fields and cancellation signal.
   * @param options.signal Cancels the call and further retries.
   * @param options.end Wire parameter.
   * @param options.start Wire parameter.
   * @returns Decoded response with header metadata.
   */
  async governmentDebtHistory(
    country: string,
    options: EconomicsGovernmentDebtHistoryOptions = {},
  ): Promise<models.GovernmentFinanceHistory> {
    const query = new URLSearchParams();
    addQuery(query, "end", options.end, "single", false, false);
    addQuery(query, "start", options.start, "single", false, false);
    return this.#transport.request(
      "GET",
      encodePath("/v1/economics/{country}/government/debt/observations", {
        country: country,
      }),
      query,
      undefined,
      decoders.decodeGovernmentFinanceHistory,
      options.signal,
    );
  }
  /**
   * Get Depth Latest
   * Stability: stable.
   * @param country Path parameter.
   * @param options Query parameters, request fields and cancellation signal.
   * @param options.signal Cancels the call and further retries.
   * @param options.period Wire parameter.
   * @param options.series_id Wire parameter.
   * @returns Decoded response with header metadata.
   */
  async grossFixedCapitalFormation(
    country: string,
    options: EconomicsGrossFixedCapitalFormationOptions = {},
  ): Promise<models.InvestmentLatest> {
    const query = new URLSearchParams();
    addQuery(query, "period", options.period, "single", false, false);
    addQuery(query, "series_id", options.series_id, "single", false, false);
    return this.#transport.request(
      "GET",
      encodePath("/v1/economics/{country}/gross-fixed-capital-formation", {
        country: country,
      }),
      query,
      undefined,
      decoders.decodeInvestmentLatest,
      options.signal,
    );
  }
  /**
   * Get Depth History
   * Stability: stable.
   * @param country Path parameter.
   * @param options Query parameters, request fields and cancellation signal.
   * @param options.signal Cancels the call and further retries.
   * @param options.cursor Wire parameter.
   * @param options.end Wire parameter.
   * @param options.limit Wire parameter.
   * @param options.series_id Wire parameter.
   * @param options.start Wire parameter.
   * @returns Decoded response with header metadata.
   */
  async grossFixedCapitalFormationHistory(
    country: string,
    options: EconomicsGrossFixedCapitalFormationHistoryOptions = {},
  ): Promise<models.InvestmentHistory> {
    const query = new URLSearchParams();
    addQuery(query, "cursor", options.cursor, "single", false, false);
    addQuery(query, "end", options.end, "single", false, false);
    addQuery(query, "limit", options.limit, "single", false, false);
    addQuery(query, "series_id", options.series_id, "single", false, false);
    addQuery(query, "start", options.start, "single", false, false);
    return this.#transport.request(
      "GET",
      encodePath(
        "/v1/economics/{country}/gross-fixed-capital-formation/observations",
        { country: country },
      ),
      query,
      undefined,
      decoders.decodeInvestmentHistory,
      options.signal,
    );
  }
  /**
   * Get Depth History
   * Stability: stable.
   * @param country Path parameter.
   * @param options Query parameters, request fields and cancellation signal.
   * @param options.signal Cancels the call and further retries.
   * @param options.cursor Wire parameter.
   * @param options.end Wire parameter.
   * @param options.limit Wire parameter.
   * @param options.series_id Wire parameter.
   * @param options.start Wire parameter.
   * @returns Items yielded lazily across pages.
   */
  grossFixedCapitalFormationHistoryIter(
    country: string,
    options: EconomicsGrossFixedCapitalFormationHistoryOptions = {},
  ): AsyncIterableIterator<models.DepthObservation> {
    return iterate(
      async (cursor) => {
        const page = await this.grossFixedCapitalFormationHistory(country, {
          ...options,
          cursor,
        });
        return { items: page.observations, cursor: page.next_cursor };
      },
      options.cursor,
      this.#transport.signal(options.signal),
    );
  }
  /**
   * Get Harmonised Inflation
   * Latest monthly harmonised inflation (HICP) for a country, or one month with `period`. The annual rate by default; the index level with `series_id`. Not the national inflation route.
   * Stability: stable.
   * @param country Uppercase three-letter country code from the coverage list.
   * @param options Query parameters, request fields and cancellation signal.
   * @param options.signal Cancels the call and further retries.
   * @param options.period Month to read, YYYY-MM. Omit it for the latest month.
   * @param options.series_id Leave out for the annual rate. Pass the index level series id to read that. Find it with GET /v1/economics/{country}/series?family=harmonised-inflation: the series with unit index.
   * @returns Decoded response with header metadata.
   */
  async harmonisedInflation(
    country: string,
    options: EconomicsHarmonisedInflationOptions = {},
  ): Promise<models.HarmonisedInflationLatest> {
    const query = new URLSearchParams();
    addQuery(query, "period", options.period, "single", false, false);
    addQuery(query, "series_id", options.series_id, "single", false, false);
    return this.#transport.request(
      "GET",
      encodePath("/v1/economics/{country}/harmonised-inflation", {
        country: country,
      }),
      query,
      undefined,
      decoders.decodeHarmonisedInflationLatest,
      options.signal,
    );
  }
  /**
   * Get Harmonised Inflation History
   * Monthly harmonised inflation (HICP), oldest first. The annual rate by default; the index level with `series_id`. Not the national inflation route.
   * Stability: stable.
   * @param country Uppercase three-letter country code from the coverage list.
   * @param options Query parameters, request fields and cancellation signal.
   * @param options.signal Cancels the call and further retries.
   * @param options.cursor The next_cursor from the previous page.
   * @param options.end Last month to include, YYYY-MM.
   * @param options.limit Maximum months per page.
   * @param options.series_id Leave out for the annual rate. Pass the index level series id to read that. Find it with GET /v1/economics/{country}/series?family=harmonised-inflation: the series with unit index.
   * @param options.start First month to include, YYYY-MM.
   * @returns Decoded response with header metadata.
   */
  async harmonisedInflationHistory(
    country: string,
    options: EconomicsHarmonisedInflationHistoryOptions = {},
  ): Promise<models.HarmonisedInflationHistory> {
    const query = new URLSearchParams();
    addQuery(query, "cursor", options.cursor, "single", false, false);
    addQuery(query, "end", options.end, "single", false, false);
    addQuery(query, "limit", options.limit, "single", false, false);
    addQuery(query, "series_id", options.series_id, "single", false, false);
    addQuery(query, "start", options.start, "single", false, false);
    return this.#transport.request(
      "GET",
      encodePath("/v1/economics/{country}/harmonised-inflation/observations", {
        country: country,
      }),
      query,
      undefined,
      decoders.decodeHarmonisedInflationHistory,
      options.signal,
    );
  }
  /**
   * Get Harmonised Inflation History
   * Monthly harmonised inflation (HICP), oldest first. The annual rate by default; the index level with `series_id`. Not the national inflation route.
   * Stability: stable.
   * @param country Uppercase three-letter country code from the coverage list.
   * @param options Query parameters, request fields and cancellation signal.
   * @param options.signal Cancels the call and further retries.
   * @param options.cursor The next_cursor from the previous page.
   * @param options.end Last month to include, YYYY-MM.
   * @param options.limit Maximum months per page.
   * @param options.series_id Leave out for the annual rate. Pass the index level series id to read that. Find it with GET /v1/economics/{country}/series?family=harmonised-inflation: the series with unit index.
   * @param options.start First month to include, YYYY-MM.
   * @returns Items yielded lazily across pages.
   */
  harmonisedInflationHistoryIter(
    country: string,
    options: EconomicsHarmonisedInflationHistoryOptions = {},
  ): AsyncIterableIterator<models.SignedDepthObservation> {
    return iterate(
      async (cursor) => {
        const page = await this.harmonisedInflationHistory(country, {
          ...options,
          cursor,
        });
        return { items: page.observations, cursor: page.next_cursor };
      },
      options.cursor,
      this.#transport.signal(options.signal),
    );
  }
  /**
   * Get Depth Latest
   * Stability: stable.
   * @param country Path parameter.
   * @param options Query parameters, request fields and cancellation signal.
   * @param options.signal Cancels the call and further retries.
   * @param options.period Wire parameter.
   * @param options.series_id Wire parameter.
   * @returns Decoded response with header metadata.
   */
  async householdConsumption(
    country: string,
    options: EconomicsHouseholdConsumptionOptions = {},
  ): Promise<models.HouseholdConsumptionLatest> {
    const query = new URLSearchParams();
    addQuery(query, "period", options.period, "single", false, false);
    addQuery(query, "series_id", options.series_id, "single", false, false);
    return this.#transport.request(
      "GET",
      encodePath("/v1/economics/{country}/household-consumption", {
        country: country,
      }),
      query,
      undefined,
      decoders.decodeHouseholdConsumptionLatest,
      options.signal,
    );
  }
  /**
   * Get Depth History
   * Stability: stable.
   * @param country Path parameter.
   * @param options Query parameters, request fields and cancellation signal.
   * @param options.signal Cancels the call and further retries.
   * @param options.cursor Wire parameter.
   * @param options.end Wire parameter.
   * @param options.limit Wire parameter.
   * @param options.series_id Wire parameter.
   * @param options.start Wire parameter.
   * @returns Decoded response with header metadata.
   */
  async householdConsumptionHistory(
    country: string,
    options: EconomicsHouseholdConsumptionHistoryOptions = {},
  ): Promise<models.HouseholdConsumptionHistory> {
    const query = new URLSearchParams();
    addQuery(query, "cursor", options.cursor, "single", false, false);
    addQuery(query, "end", options.end, "single", false, false);
    addQuery(query, "limit", options.limit, "single", false, false);
    addQuery(query, "series_id", options.series_id, "single", false, false);
    addQuery(query, "start", options.start, "single", false, false);
    return this.#transport.request(
      "GET",
      encodePath("/v1/economics/{country}/household-consumption/observations", {
        country: country,
      }),
      query,
      undefined,
      decoders.decodeHouseholdConsumptionHistory,
      options.signal,
    );
  }
  /**
   * Get Depth History
   * Stability: stable.
   * @param country Path parameter.
   * @param options Query parameters, request fields and cancellation signal.
   * @param options.signal Cancels the call and further retries.
   * @param options.cursor Wire parameter.
   * @param options.end Wire parameter.
   * @param options.limit Wire parameter.
   * @param options.series_id Wire parameter.
   * @param options.start Wire parameter.
   * @returns Items yielded lazily across pages.
   */
  householdConsumptionHistoryIter(
    country: string,
    options: EconomicsHouseholdConsumptionHistoryOptions = {},
  ): AsyncIterableIterator<models.DepthObservation> {
    return iterate(
      async (cursor) => {
        const page = await this.householdConsumptionHistory(country, {
          ...options,
          cursor,
        });
        return { items: page.observations, cursor: page.next_cursor };
      },
      options.cursor,
      this.#transport.signal(options.signal),
    );
  }
  /**
   * Get Industrial Production
   * Latest monthly industrial production index for a country, or one month with `period`.
   * Stability: stable.
   * @param country Uppercase three-letter country code from the coverage list.
   * @param options Query parameters, request fields and cancellation signal.
   * @param options.signal Cancels the call and further retries.
   * @param options.period Month to read, YYYY-MM. Omit it for the latest month.
   * @param options.series_id Leave out. Each country has one series.
   * @returns Decoded response with header metadata.
   */
  async industrialProduction(
    country: string,
    options: EconomicsIndustrialProductionOptions = {},
  ): Promise<models.IndustrialProductionLatest> {
    const query = new URLSearchParams();
    addQuery(query, "period", options.period, "single", false, false);
    addQuery(query, "series_id", options.series_id, "single", false, false);
    return this.#transport.request(
      "GET",
      encodePath("/v1/economics/{country}/industrial-production", {
        country: country,
      }),
      query,
      undefined,
      decoders.decodeIndustrialProductionLatest,
      options.signal,
    );
  }
  /**
   * Get Industrial Production History
   * Monthly industrial production index, oldest first, from 2000-01.
   * Stability: stable.
   * @param country Uppercase three-letter country code from the coverage list.
   * @param options Query parameters, request fields and cancellation signal.
   * @param options.signal Cancels the call and further retries.
   * @param options.cursor The next_cursor from the previous page.
   * @param options.end Last month to include, YYYY-MM.
   * @param options.limit Maximum months per page.
   * @param options.series_id Leave out. Each country has one series.
   * @param options.start First month to include, YYYY-MM.
   * @returns Decoded response with header metadata.
   */
  async industrialProductionHistory(
    country: string,
    options: EconomicsIndustrialProductionHistoryOptions = {},
  ): Promise<models.IndustrialProductionHistory> {
    const query = new URLSearchParams();
    addQuery(query, "cursor", options.cursor, "single", false, false);
    addQuery(query, "end", options.end, "single", false, false);
    addQuery(query, "limit", options.limit, "single", false, false);
    addQuery(query, "series_id", options.series_id, "single", false, false);
    addQuery(query, "start", options.start, "single", false, false);
    return this.#transport.request(
      "GET",
      encodePath("/v1/economics/{country}/industrial-production/observations", {
        country: country,
      }),
      query,
      undefined,
      decoders.decodeIndustrialProductionHistory,
      options.signal,
    );
  }
  /**
   * Get Industrial Production History
   * Monthly industrial production index, oldest first, from 2000-01.
   * Stability: stable.
   * @param country Uppercase three-letter country code from the coverage list.
   * @param options Query parameters, request fields and cancellation signal.
   * @param options.signal Cancels the call and further retries.
   * @param options.cursor The next_cursor from the previous page.
   * @param options.end Last month to include, YYYY-MM.
   * @param options.limit Maximum months per page.
   * @param options.series_id Leave out. Each country has one series.
   * @param options.start First month to include, YYYY-MM.
   * @returns Items yielded lazily across pages.
   */
  industrialProductionHistoryIter(
    country: string,
    options: EconomicsIndustrialProductionHistoryOptions = {},
  ): AsyncIterableIterator<models.IndustrialObservation> {
    return iterate(
      async (cursor) => {
        const page = await this.industrialProductionHistory(country, {
          ...options,
          cursor,
        });
        return { items: page.observations, cursor: page.next_cursor };
      },
      options.cursor,
      this.#transport.signal(options.signal),
    );
  }
  /**
   * Get Inflation
   * Latest headline inflation for a country, or one period with `period`.
   * Stability: stable.
   * @param country Uppercase three-letter country code, for example USA.
   * @param options Query parameters, request fields and cancellation signal.
   * @param options.signal Cancels the call and further retries.
   * @param options.period Period to read: YYYY-MM, or YYYY-QN for a country that publishes the series quarterly. Omit it for the latest period.
   * @param options.version_id Immutable publication version to read. Omit it for the current version.
   * @returns Decoded response with header metadata.
   */
  async inflation(
    country: string,
    options: EconomicsInflationOptions = {},
  ): Promise<models.Inflation> {
    const query = new URLSearchParams();
    addQuery(query, "period", options.period, "single", false, false);
    addQuery(query, "version_id", options.version_id, "single", false, false);
    return this.#transport.request(
      "GET",
      encodePath("/v1/economics/{country}/inflation", { country: country }),
      query,
      undefined,
      decoders.decodeInflation,
      options.signal,
    );
  }
  /**
   * Get Inflation Calculator
   * Stability: stable.
   * @param country ISO 3166 alpha-3 country code, for example DEU.
   * @param options Query parameters, request fields and cancellation signal.
   * @param options.signal Cancels the call and further retries.
   * @param options.amount Wire parameter.
   * @param options.from Wire parameter.
   * @param options.to Wire parameter.
   * @returns Decoded response with header metadata.
   */
  async inflationCalculator(
    country: string,
    options: EconomicsInflationCalculatorOptions,
  ): Promise<models.InflationCalculator> {
    const query = new URLSearchParams();
    addQuery(query, "amount", options.amount, "single", true, true);
    addQuery(query, "from", options.from, "single", true, false);
    addQuery(query, "to", options.to, "single", false, false);
    return this.#transport.request(
      "GET",
      encodePath("/v1/economics/{country}/inflation/calculator", {
        country: country,
      }),
      query,
      undefined,
      decoders.decodeInflationCalculator,
      options.signal,
    );
  }
  /**
   * Latest expected inflation
   * The newest figure of one measure of expected inflation in the United States: a breakeven rate between two Treasury yields or the five year, five year forward rate, both computed by Narwhal, or the median of the New York Fed's household survey. The answer names its source.
   * Stability: stable.
   * @param country USA; any other country is not covered.
   * @param options Query parameters, request fields and cancellation signal.
   * @param options.signal Cancels the call and further retries.
   * @param options.measure `breakeven_5y` or `breakeven_10y`: the Treasury nominal par yield minus the Treasury par real yield, by day. `forward_5y5y`: expected inflation over the five years that start five years ahead, computed from the 5 and 10 year breakevens, by day. `survey_1y`, `survey_3y` or `survey_5y`: the median expected inflation rate one, three or five years ahead in the New York Fed survey, by month.
   * @returns Decoded response with header metadata.
   */
  async inflationExpectations(
    country: string,
    options: EconomicsInflationExpectationsOptions,
  ): Promise<models.InflationExpectation> {
    const query = new URLSearchParams();
    addQuery(query, "measure", options.measure, "single", true, false);
    return this.#transport.request(
      "GET",
      encodePath("/v1/economics/{country}/inflation-expectations", {
        country: country,
      }),
      query,
      undefined,
      decoders.decodeInflationExpectation,
      options.signal,
    );
  }
  /**
   * Expected inflation history
   * The history of one measure of expected inflation in the United States, oldest first: breakeven and forward rates by day, survey medians by month. An empty page costs nothing.
   * Stability: stable.
   * @param country USA; any other country is not covered.
   * @param options Query parameters, request fields and cancellation signal.
   * @param options.signal Cancels the call and further retries.
   * @param options.cursor The next_cursor from the previous page.
   * @param options.end Last day to return, YYYY-MM-DD.
   * @param options.limit Most observations in one page.
   * @param options.measure `breakeven_5y` or `breakeven_10y`: the Treasury nominal par yield minus the Treasury par real yield, by day. `forward_5y5y`: expected inflation over the five years that start five years ahead, computed from the 5 and 10 year breakevens, by day. `survey_1y`, `survey_3y` or `survey_5y`: the median expected inflation rate one, three or five years ahead in the New York Fed survey, by month.
   * @param options.start First day to return, YYYY-MM-DD. A survey month is returned when it is the month of this day or later.
   * @returns Decoded response with header metadata.
   */
  async inflationExpectationsHistory(
    country: string,
    options: EconomicsInflationExpectationsHistoryOptions,
  ): Promise<models.InflationExpectationHistory> {
    const query = new URLSearchParams();
    addQuery(query, "cursor", options.cursor, "single", false, false);
    addQuery(query, "end", options.end, "single", false, false);
    addQuery(query, "limit", options.limit, "single", false, false);
    addQuery(query, "measure", options.measure, "single", true, false);
    addQuery(query, "start", options.start, "single", false, false);
    return this.#transport.request(
      "GET",
      encodePath(
        "/v1/economics/{country}/inflation-expectations/observations",
        { country: country },
      ),
      query,
      undefined,
      decoders.decodeInflationExpectationHistory,
      options.signal,
    );
  }
  /**
   * Expected inflation history
   * The history of one measure of expected inflation in the United States, oldest first: breakeven and forward rates by day, survey medians by month. An empty page costs nothing.
   * Stability: stable.
   * @param country USA; any other country is not covered.
   * @param options Query parameters, request fields and cancellation signal.
   * @param options.signal Cancels the call and further retries.
   * @param options.cursor The next_cursor from the previous page.
   * @param options.end Last day to return, YYYY-MM-DD.
   * @param options.limit Most observations in one page.
   * @param options.measure `breakeven_5y` or `breakeven_10y`: the Treasury nominal par yield minus the Treasury par real yield, by day. `forward_5y5y`: expected inflation over the five years that start five years ahead, computed from the 5 and 10 year breakevens, by day. `survey_1y`, `survey_3y` or `survey_5y`: the median expected inflation rate one, three or five years ahead in the New York Fed survey, by month.
   * @param options.start First day to return, YYYY-MM-DD. A survey month is returned when it is the month of this day or later.
   * @returns Items yielded lazily across pages.
   */
  inflationExpectationsHistoryIter(
    country: string,
    options: EconomicsInflationExpectationsHistoryOptions,
  ): AsyncIterableIterator<models.InflationExpectationPoint> {
    return iterate(
      async (cursor) => {
        const page = await this.inflationExpectationsHistory(country, {
          ...options,
          cursor,
        });
        return { items: page.observations, cursor: page.next_cursor };
      },
      options.cursor,
      this.#transport.signal(options.signal),
    );
  }
  /**
   * Get Inflation History
   * The headline inflation by period, oldest first.
   * Stability: stable.
   * @param country Uppercase three-letter country code, for example USA.
   * @param options Query parameters, request fields and cancellation signal.
   * @param options.signal Cancels the call and further retries.
   * @param options.as_of The series as published up to the end of this UTC day.
   * @param options.cursor The next_cursor from the previous page.
   * @param options.end Last period to include: YYYY, YYYY-MM or YYYY-QN.
   * @param options.limit Maximum periods per page.
   * @param options.start First period to include: YYYY, YYYY-MM or YYYY-QN.
   * @param options.version first_reported: the first value stored per period.
   * @returns Decoded response with header metadata.
   */
  async inflationHistory(
    country: string,
    options: EconomicsInflationHistoryOptions = {},
  ): Promise<models.InflationHistory> {
    const query = new URLSearchParams();
    addQuery(query, "as_of", options.as_of, "single", false, false);
    addQuery(query, "cursor", options.cursor, "single", false, false);
    addQuery(query, "end", options.end, "single", false, false);
    addQuery(query, "limit", options.limit, "single", false, false);
    addQuery(query, "start", options.start, "single", false, false);
    addQuery(query, "version", options.version, "single", false, false);
    return this.#transport.request(
      "GET",
      encodePath("/v1/economics/{country}/inflation/observations", {
        country: country,
      }),
      query,
      undefined,
      decoders.decodeInflationHistory,
      options.signal,
    );
  }
  /**
   * Get Inflation History
   * The headline inflation by period, oldest first.
   * Stability: stable.
   * @param country Uppercase three-letter country code, for example USA.
   * @param options Query parameters, request fields and cancellation signal.
   * @param options.signal Cancels the call and further retries.
   * @param options.as_of The series as published up to the end of this UTC day.
   * @param options.cursor The next_cursor from the previous page.
   * @param options.end Last period to include: YYYY, YYYY-MM or YYYY-QN.
   * @param options.limit Maximum periods per page.
   * @param options.start First period to include: YYYY, YYYY-MM or YYYY-QN.
   * @param options.version first_reported: the first value stored per period.
   * @returns Items yielded lazily across pages.
   */
  inflationHistoryIter(
    country: string,
    options: EconomicsInflationHistoryOptions = {},
  ): AsyncIterableIterator<models.InflationHistoryObservation> {
    return iterate(
      async (cursor) => {
        const page = await this.inflationHistory(country, {
          ...options,
          cursor,
        });
        return { items: page.observations, cursor: page.next_cursor };
      },
      options.cursor,
      this.#transport.signal(options.signal),
    );
  }
  /**
   * Get Job Vacancies
   * Stability: stable.
   * @param country ISO 3166 alpha-3 country code, for example DEU.
   * @param options Query parameters, request fields and cancellation signal.
   * @param options.signal Cancels the call and further retries.
   * @returns Decoded response with header metadata.
   */
  async jobVacancies(
    country: string,
    options: RequestOptions = {},
  ): Promise<models.JobVacancies> {
    const query = new URLSearchParams();
    return this.#transport.request(
      "GET",
      encodePath("/v1/economics/{country}/job-vacancies", { country: country }),
      query,
      undefined,
      decoders.decodeJobVacancies,
      options.signal,
    );
  }
  /**
   * Get Job Vacancies History
   * Stability: stable.
   * @param country ISO 3166 alpha-3 country code, for example DEU.
   * @param options Query parameters, request fields and cancellation signal.
   * @param options.signal Cancels the call and further retries.
   * @param options.cursor Wire parameter.
   * @param options.end Wire parameter.
   * @param options.limit Wire parameter.
   * @param options.start Wire parameter.
   * @returns Decoded response with header metadata.
   */
  async jobVacanciesHistory(
    country: string,
    options: EconomicsJobVacanciesHistoryOptions = {},
  ): Promise<models.JobVacanciesHistory> {
    const query = new URLSearchParams();
    addQuery(query, "cursor", options.cursor, "single", false, false);
    addQuery(query, "end", options.end, "single", false, false);
    addQuery(query, "limit", options.limit, "single", false, false);
    addQuery(query, "start", options.start, "single", false, false);
    return this.#transport.request(
      "GET",
      encodePath("/v1/economics/{country}/job-vacancies/observations", {
        country: country,
      }),
      query,
      undefined,
      decoders.decodeJobVacanciesHistory,
      options.signal,
    );
  }
  /**
   * Get Job Vacancies History
   * Stability: stable.
   * @param country ISO 3166 alpha-3 country code, for example DEU.
   * @param options Query parameters, request fields and cancellation signal.
   * @param options.signal Cancels the call and further retries.
   * @param options.cursor Wire parameter.
   * @param options.end Wire parameter.
   * @param options.limit Wire parameter.
   * @param options.start Wire parameter.
   * @returns Items yielded lazily across pages.
   */
  jobVacanciesHistoryIter(
    country: string,
    options: EconomicsJobVacanciesHistoryOptions = {},
  ): AsyncIterableIterator<models.JobVacanciesObservation> {
    return iterate(
      async (cursor) => {
        const page = await this.jobVacanciesHistory(country, {
          ...options,
          cursor,
        });
        return { items: page.observations, cursor: page.next_cursor };
      },
      options.cursor,
      this.#transport.signal(options.signal),
    );
  }
  /**
   * Get Labour Costs
   * Stability: stable.
   * @param country ISO 3166 alpha-3 country code, for example DEU.
   * @param options Query parameters, request fields and cancellation signal.
   * @param options.signal Cancels the call and further retries.
   * @returns Decoded response with header metadata.
   */
  async labourCosts(
    country: string,
    options: RequestOptions = {},
  ): Promise<models.LabourCosts> {
    const query = new URLSearchParams();
    return this.#transport.request(
      "GET",
      encodePath("/v1/economics/{country}/labour-costs", { country: country }),
      query,
      undefined,
      decoders.decodeLabourCosts,
      options.signal,
    );
  }
  /**
   * Get Labour Costs History
   * Stability: stable.
   * @param country ISO 3166 alpha-3 country code, for example DEU.
   * @param options Query parameters, request fields and cancellation signal.
   * @param options.signal Cancels the call and further retries.
   * @param options.cursor Wire parameter.
   * @param options.end Wire parameter.
   * @param options.limit Wire parameter.
   * @param options.start Wire parameter.
   * @returns Decoded response with header metadata.
   */
  async labourCostsHistory(
    country: string,
    options: EconomicsLabourCostsHistoryOptions = {},
  ): Promise<models.LabourCostsHistory> {
    const query = new URLSearchParams();
    addQuery(query, "cursor", options.cursor, "single", false, false);
    addQuery(query, "end", options.end, "single", false, false);
    addQuery(query, "limit", options.limit, "single", false, false);
    addQuery(query, "start", options.start, "single", false, false);
    return this.#transport.request(
      "GET",
      encodePath("/v1/economics/{country}/labour-costs/observations", {
        country: country,
      }),
      query,
      undefined,
      decoders.decodeLabourCostsHistory,
      options.signal,
    );
  }
  /**
   * Get Labour Costs History
   * Stability: stable.
   * @param country ISO 3166 alpha-3 country code, for example DEU.
   * @param options Query parameters, request fields and cancellation signal.
   * @param options.signal Cancels the call and further retries.
   * @param options.cursor Wire parameter.
   * @param options.end Wire parameter.
   * @param options.limit Wire parameter.
   * @param options.start Wire parameter.
   * @returns Items yielded lazily across pages.
   */
  labourCostsHistoryIter(
    country: string,
    options: EconomicsLabourCostsHistoryOptions = {},
  ): AsyncIterableIterator<models.LabourCostsObservation> {
    return iterate(
      async (cursor) => {
        const page = await this.labourCostsHistory(country, {
          ...options,
          cursor,
        });
        return { items: page.observations, cursor: page.next_cursor };
      },
      options.cursor,
      this.#transport.signal(options.signal),
    );
  }
  /**
   * Get Labour Force Participation
   * Latest labour-force participation rate for a country, or one period with `period`.
   * Stability: stable.
   * @param country Uppercase three-letter country code, for example USA.
   * @param options Query parameters, request fields and cancellation signal.
   * @param options.signal Cancels the call and further retries.
   * @param options.period Period to read: YYYY-MM, or YYYY-QN for a country that publishes the series quarterly. Omit it for the latest period.
   * @param options.version_id Immutable publication version to read. Omit it for the current version.
   * @returns Decoded response with header metadata.
   */
  async labourForceParticipation(
    country: string,
    options: EconomicsLabourForceParticipationOptions = {},
  ): Promise<models.LabourForceParticipation> {
    const query = new URLSearchParams();
    addQuery(query, "period", options.period, "single", false, false);
    addQuery(query, "version_id", options.version_id, "single", false, false);
    return this.#transport.request(
      "GET",
      encodePath("/v1/economics/{country}/labour-force-participation", {
        country: country,
      }),
      query,
      undefined,
      decoders.decodeLabourForceParticipation,
      options.signal,
    );
  }
  /**
   * Get Labour Force Participation History
   * The labour-force participation rate by period, oldest first.
   * Stability: stable.
   * @param country Uppercase three-letter country code, for example USA.
   * @param options Query parameters, request fields and cancellation signal.
   * @param options.signal Cancels the call and further retries.
   * @param options.as_of The series as published up to the end of this UTC day.
   * @param options.cursor The next_cursor from the previous page.
   * @param options.end Last period to include: YYYY, YYYY-MM or YYYY-QN.
   * @param options.limit Maximum periods per page.
   * @param options.start First period to include: YYYY, YYYY-MM or YYYY-QN.
   * @param options.version first_reported: the first value stored per period.
   * @returns Decoded response with header metadata.
   */
  async labourForceParticipationHistory(
    country: string,
    options: EconomicsLabourForceParticipationHistoryOptions = {},
  ): Promise<models.RateHistory> {
    const query = new URLSearchParams();
    addQuery(query, "as_of", options.as_of, "single", false, false);
    addQuery(query, "cursor", options.cursor, "single", false, false);
    addQuery(query, "end", options.end, "single", false, false);
    addQuery(query, "limit", options.limit, "single", false, false);
    addQuery(query, "start", options.start, "single", false, false);
    addQuery(query, "version", options.version, "single", false, false);
    return this.#transport.request(
      "GET",
      encodePath(
        "/v1/economics/{country}/labour-force-participation/observations",
        { country: country },
      ),
      query,
      undefined,
      decoders.decodeRateHistory,
      options.signal,
    );
  }
  /**
   * Get Labour Force Participation History
   * The labour-force participation rate by period, oldest first.
   * Stability: stable.
   * @param country Uppercase three-letter country code, for example USA.
   * @param options Query parameters, request fields and cancellation signal.
   * @param options.signal Cancels the call and further retries.
   * @param options.as_of The series as published up to the end of this UTC day.
   * @param options.cursor The next_cursor from the previous page.
   * @param options.end Last period to include: YYYY, YYYY-MM or YYYY-QN.
   * @param options.limit Maximum periods per page.
   * @param options.start First period to include: YYYY, YYYY-MM or YYYY-QN.
   * @param options.version first_reported: the first value stored per period.
   * @returns Items yielded lazily across pages.
   */
  labourForceParticipationHistoryIter(
    country: string,
    options: EconomicsLabourForceParticipationHistoryOptions = {},
  ): AsyncIterableIterator<models.RateHistoryObservation> {
    return iterate(
      async (cursor) => {
        const page = await this.labourForceParticipationHistory(country, {
          ...options,
          cursor,
        });
        return { items: page.observations, cursor: page.next_cursor };
      },
      options.cursor,
      this.#transport.signal(options.signal),
    );
  }
  /**
   * Get Money Supply
   * Latest monthly money supply for a country, or one month with `period`: broad money, the stock at month end, in whole units of the national currency, not seasonally adjusted. The International Monetary Fund distributes the series and `source` names the original publisher. The data is free from the IMF. Source: International Monetary Fund, Monetary and Financial Statistics (MFS), Monetary Aggregates.
   * Stability: stable.
   * @param country Uppercase three-letter country code from the coverage list.
   * @param options Query parameters, request fields and cancellation signal.
   * @param options.signal Cancels the call and further retries.
   * @param options.period Month to read, YYYY-MM. Omit it for the latest month.
   * @param options.series_id Leave out. Each country has one series.
   * @returns Decoded response with header metadata.
   */
  async moneySupply(
    country: string,
    options: EconomicsMoneySupplyOptions = {},
  ): Promise<models.MoneySupplyLatest> {
    const query = new URLSearchParams();
    addQuery(query, "period", options.period, "single", false, false);
    addQuery(query, "series_id", options.series_id, "single", false, false);
    return this.#transport.request(
      "GET",
      encodePath("/v1/economics/{country}/money-supply", { country: country }),
      query,
      undefined,
      decoders.decodeMoneySupplyLatest,
      options.signal,
    );
  }
  /**
   * Get Money Supply History
   * Monthly money supply, oldest first: broad money, the stock at month end, in whole units of the national currency, not seasonally adjusted. The International Monetary Fund distributes the series and `source` names the original publisher. The data is free from the IMF. Source: International Monetary Fund, Monetary and Financial Statistics (MFS), Monetary Aggregates.
   * Stability: stable.
   * @param country Uppercase three-letter country code from the coverage list.
   * @param options Query parameters, request fields and cancellation signal.
   * @param options.signal Cancels the call and further retries.
   * @param options.cursor The next_cursor from the previous page.
   * @param options.end Last month to include, YYYY-MM.
   * @param options.limit Maximum periods per page.
   * @param options.series_id Leave out. Each country has one series.
   * @param options.start First month to include, YYYY-MM.
   * @returns Decoded response with header metadata.
   */
  async moneySupplyHistory(
    country: string,
    options: EconomicsMoneySupplyHistoryOptions = {},
  ): Promise<models.MoneySupplyHistory> {
    const query = new URLSearchParams();
    addQuery(query, "cursor", options.cursor, "single", false, false);
    addQuery(query, "end", options.end, "single", false, false);
    addQuery(query, "limit", options.limit, "single", false, false);
    addQuery(query, "series_id", options.series_id, "single", false, false);
    addQuery(query, "start", options.start, "single", false, false);
    return this.#transport.request(
      "GET",
      encodePath("/v1/economics/{country}/money-supply/observations", {
        country: country,
      }),
      query,
      undefined,
      decoders.decodeMoneySupplyHistory,
      options.signal,
    );
  }
  /**
   * Get Money Supply History
   * Monthly money supply, oldest first: broad money, the stock at month end, in whole units of the national currency, not seasonally adjusted. The International Monetary Fund distributes the series and `source` names the original publisher. The data is free from the IMF. Source: International Monetary Fund, Monetary and Financial Statistics (MFS), Monetary Aggregates.
   * Stability: stable.
   * @param country Uppercase three-letter country code from the coverage list.
   * @param options Query parameters, request fields and cancellation signal.
   * @param options.signal Cancels the call and further retries.
   * @param options.cursor The next_cursor from the previous page.
   * @param options.end Last month to include, YYYY-MM.
   * @param options.limit Maximum periods per page.
   * @param options.series_id Leave out. Each country has one series.
   * @param options.start First month to include, YYYY-MM.
   * @returns Items yielded lazily across pages.
   */
  moneySupplyHistoryIter(
    country: string,
    options: EconomicsMoneySupplyHistoryOptions = {},
  ): AsyncIterableIterator<models.DepthObservation> {
    return iterate(
      async (cursor) => {
        const page = await this.moneySupplyHistory(country, {
          ...options,
          cursor,
        });
        return { items: page.observations, cursor: page.next_cursor };
      },
      options.cursor,
      this.#transport.signal(options.signal),
    );
  }
  /**
   * Get Policy Rate
   * Stability: stable.
   * @param country Use an uppercase ISO alpha-3 code for `country`.
   * @param options Query parameters, request fields and cancellation signal.
   * @param options.signal Cancels the call and further retries.
   * @param options.date Wire parameter.
   * @returns Decoded response with header metadata.
   */
  async policyRate(
    country: string,
    options: EconomicsPolicyRateOptions = {},
  ): Promise<models.PolicyRate> {
    const query = new URLSearchParams();
    addQuery(query, "date", options.date, "single", false, false);
    return this.#transport.request(
      "GET",
      encodePath("/v1/economics/{country}/central-bank/policy-rate", {
        country: country,
      }),
      query,
      undefined,
      decoders.decodePolicyRate,
      options.signal,
    );
  }
  /**
   * Get Policy Rate History
   * Stability: stable.
   * @param country Use an uppercase ISO alpha-3 code for `country`.
   * @param options Query parameters, request fields and cancellation signal.
   * @param options.signal Cancels the call and further retries.
   * @param options.cursor Wire parameter.
   * @param options.end Wire parameter.
   * @param options.limit Wire parameter.
   * @param options.start Wire parameter.
   * @returns Decoded response with header metadata.
   */
  async policyRateHistory(
    country: string,
    options: EconomicsPolicyRateHistoryOptions = {},
  ): Promise<models.PolicyRateHistoryResponse> {
    const query = new URLSearchParams();
    addQuery(query, "cursor", options.cursor, "single", false, false);
    addQuery(query, "end", options.end, "single", false, false);
    addQuery(query, "limit", options.limit, "single", false, false);
    addQuery(query, "start", options.start, "single", false, false);
    return this.#transport.request(
      "GET",
      encodePath("/v1/economics/{country}/central-bank/policy-rate/history", {
        country: country,
      }),
      query,
      undefined,
      decoders.decodePolicyRateHistoryResponse,
      options.signal,
    );
  }
  /**
   * Get Policy Rate History
   * Stability: stable.
   * @param country Use an uppercase ISO alpha-3 code for `country`.
   * @param options Query parameters, request fields and cancellation signal.
   * @param options.signal Cancels the call and further retries.
   * @param options.cursor Wire parameter.
   * @param options.end Wire parameter.
   * @param options.limit Wire parameter.
   * @param options.start Wire parameter.
   * @returns Items yielded lazily across pages.
   */
  policyRateHistoryIter(
    country: string,
    options: EconomicsPolicyRateHistoryOptions = {},
  ): AsyncIterableIterator<models.PolicyRateObservation> {
    return iterate(
      async (cursor) => {
        const page = await this.policyRateHistory(country, {
          ...options,
          cursor,
        });
        return { items: page.observations, cursor: page.next_cursor };
      },
      options.cursor,
      this.#transport.signal(options.signal),
    );
  }
  /**
   * Get Population History
   * Total population by year, oldest first: mid-year estimates in persons, from 1960.
   * Stability: stable.
   * @param country Uppercase three-letter country code, for example USA.
   * @param options Query parameters, request fields and cancellation signal.
   * @param options.signal Cancels the call and further retries.
   * @param options.as_of The series as published up to the end of this UTC day.
   * @param options.cursor The next_cursor from the previous page.
   * @param options.end Last period to include: YYYY, YYYY-MM or YYYY-QN.
   * @param options.limit Maximum periods per page.
   * @param options.start First period to include: YYYY, YYYY-MM or YYYY-QN.
   * @param options.version first_reported: the first value stored per period.
   * @returns Decoded response with header metadata.
   */
  async populationHistory(
    country: string,
    options: EconomicsPopulationHistoryOptions = {},
  ): Promise<models.PopulationHistory> {
    const query = new URLSearchParams();
    addQuery(query, "as_of", options.as_of, "single", false, false);
    addQuery(query, "cursor", options.cursor, "single", false, false);
    addQuery(query, "end", options.end, "single", false, false);
    addQuery(query, "limit", options.limit, "single", false, false);
    addQuery(query, "start", options.start, "single", false, false);
    addQuery(query, "version", options.version, "single", false, false);
    return this.#transport.request(
      "GET",
      encodePath("/v1/economics/{country}/population/observations", {
        country: country,
      }),
      query,
      undefined,
      decoders.decodePopulationHistory,
      options.signal,
    );
  }
  /**
   * Get Population History
   * Total population by year, oldest first: mid-year estimates in persons, from 1960.
   * Stability: stable.
   * @param country Uppercase three-letter country code, for example USA.
   * @param options Query parameters, request fields and cancellation signal.
   * @param options.signal Cancels the call and further retries.
   * @param options.as_of The series as published up to the end of this UTC day.
   * @param options.cursor The next_cursor from the previous page.
   * @param options.end Last period to include: YYYY, YYYY-MM or YYYY-QN.
   * @param options.limit Maximum periods per page.
   * @param options.start First period to include: YYYY, YYYY-MM or YYYY-QN.
   * @param options.version first_reported: the first value stored per period.
   * @returns Items yielded lazily across pages.
   */
  populationHistoryIter(
    country: string,
    options: EconomicsPopulationHistoryOptions = {},
  ): AsyncIterableIterator<models.PopulationHistoryObservation> {
    return iterate(
      async (cursor) => {
        const page = await this.populationHistory(country, {
          ...options,
          cursor,
        });
        return { items: page.observations, cursor: page.next_cursor };
      },
      options.cursor,
      this.#transport.signal(options.signal),
    );
  }
  /**
   * Get Producer Prices
   * Latest monthly producer price index for a country, or one month with `period`.
   * Stability: stable.
   * @param country Uppercase three-letter country code from the coverage list.
   * @param options Query parameters, request fields and cancellation signal.
   * @param options.signal Cancels the call and further retries.
   * @param options.period Month to read, YYYY-MM. Omit it for the latest month.
   * @param options.series_id Leave out. Each country has one series.
   * @returns Decoded response with header metadata.
   */
  async producerPrices(
    country: string,
    options: EconomicsProducerPricesOptions = {},
  ): Promise<models.ProducerPricesLatest> {
    const query = new URLSearchParams();
    addQuery(query, "period", options.period, "single", false, false);
    addQuery(query, "series_id", options.series_id, "single", false, false);
    return this.#transport.request(
      "GET",
      encodePath("/v1/economics/{country}/producer-prices", {
        country: country,
      }),
      query,
      undefined,
      decoders.decodeProducerPricesLatest,
      options.signal,
    );
  }
  /**
   * Get Producer Prices History
   * Monthly producer price index, oldest first.
   * Stability: stable.
   * @param country Uppercase three-letter country code from the coverage list.
   * @param options Query parameters, request fields and cancellation signal.
   * @param options.signal Cancels the call and further retries.
   * @param options.cursor The next_cursor from the previous page.
   * @param options.end Last month to include, YYYY-MM.
   * @param options.limit Maximum months per page.
   * @param options.series_id Leave out. Each country has one series.
   * @param options.start First month to include, YYYY-MM.
   * @returns Decoded response with header metadata.
   */
  async producerPricesHistory(
    country: string,
    options: EconomicsProducerPricesHistoryOptions = {},
  ): Promise<models.ProducerPricesHistory> {
    const query = new URLSearchParams();
    addQuery(query, "cursor", options.cursor, "single", false, false);
    addQuery(query, "end", options.end, "single", false, false);
    addQuery(query, "limit", options.limit, "single", false, false);
    addQuery(query, "series_id", options.series_id, "single", false, false);
    addQuery(query, "start", options.start, "single", false, false);
    return this.#transport.request(
      "GET",
      encodePath("/v1/economics/{country}/producer-prices/observations", {
        country: country,
      }),
      query,
      undefined,
      decoders.decodeProducerPricesHistory,
      options.signal,
    );
  }
  /**
   * Get Producer Prices History
   * Monthly producer price index, oldest first.
   * Stability: stable.
   * @param country Uppercase three-letter country code from the coverage list.
   * @param options Query parameters, request fields and cancellation signal.
   * @param options.signal Cancels the call and further retries.
   * @param options.cursor The next_cursor from the previous page.
   * @param options.end Last month to include, YYYY-MM.
   * @param options.limit Maximum months per page.
   * @param options.series_id Leave out. Each country has one series.
   * @param options.start First month to include, YYYY-MM.
   * @returns Items yielded lazily across pages.
   */
  producerPricesHistoryIter(
    country: string,
    options: EconomicsProducerPricesHistoryOptions = {},
  ): AsyncIterableIterator<models.IndustrialObservation> {
    return iterate(
      async (cursor) => {
        const page = await this.producerPricesHistory(country, {
          ...options,
          cursor,
        });
        return { items: page.observations, cursor: page.next_cursor };
      },
      options.cursor,
      this.#transport.signal(options.signal),
    );
  }
  /**
   * Get Property Prices
   * Latest quarterly house price index for a country, or one quarter with `period`. The index level by default; the quarter on quarter or year on year change, calculated by Narwhal from the index, with `series_id`.
   * Stability: stable.
   * @param country Uppercase three-letter country code from the coverage list.
   * @param options Query parameters, request fields and cancellation signal.
   * @param options.signal Cancels the call and further retries.
   * @param options.period Quarter to read, YYYY-Qn, for example 2026-Q2. Omit it for the latest quarter.
   * @param options.series_id Leave out for the index level. Pass a rate series id to read the quarter on quarter or year on year change. Find it with GET /v1/economics/{country}/series?family=property-prices: the series with unit percent.
   * @returns Decoded response with header metadata.
   */
  async propertyPrices(
    country: string,
    options: EconomicsPropertyPricesOptions = {},
  ): Promise<models.PropertyPricesLatest> {
    const query = new URLSearchParams();
    addQuery(query, "period", options.period, "single", false, false);
    addQuery(query, "series_id", options.series_id, "single", false, false);
    return this.#transport.request(
      "GET",
      encodePath("/v1/economics/{country}/property-prices", {
        country: country,
      }),
      query,
      undefined,
      decoders.decodePropertyPricesLatest,
      options.signal,
    );
  }
  /**
   * Get Property Prices History
   * Quarterly house price index, oldest first. The index level by default; the quarter on quarter or year on year change, calculated by Narwhal from the index, with `series_id`.
   * Stability: stable.
   * @param country Uppercase three-letter country code from the coverage list.
   * @param options Query parameters, request fields and cancellation signal.
   * @param options.signal Cancels the call and further retries.
   * @param options.cursor The next_cursor from the previous page.
   * @param options.end Last quarter to include, YYYY-Qn.
   * @param options.limit Maximum quarters per page.
   * @param options.series_id Leave out for the index level. Pass a rate series id to read the quarter on quarter or year on year change. Find it with GET /v1/economics/{country}/series?family=property-prices: the series with unit percent.
   * @param options.start First quarter to include, YYYY-Qn.
   * @returns Decoded response with header metadata.
   */
  async propertyPricesHistory(
    country: string,
    options: EconomicsPropertyPricesHistoryOptions = {},
  ): Promise<models.PropertyPricesHistory> {
    const query = new URLSearchParams();
    addQuery(query, "cursor", options.cursor, "single", false, false);
    addQuery(query, "end", options.end, "single", false, false);
    addQuery(query, "limit", options.limit, "single", false, false);
    addQuery(query, "series_id", options.series_id, "single", false, false);
    addQuery(query, "start", options.start, "single", false, false);
    return this.#transport.request(
      "GET",
      encodePath("/v1/economics/{country}/property-prices/observations", {
        country: country,
      }),
      query,
      undefined,
      decoders.decodePropertyPricesHistory,
      options.signal,
    );
  }
  /**
   * Get Property Prices History
   * Quarterly house price index, oldest first. The index level by default; the quarter on quarter or year on year change, calculated by Narwhal from the index, with `series_id`.
   * Stability: stable.
   * @param country Uppercase three-letter country code from the coverage list.
   * @param options Query parameters, request fields and cancellation signal.
   * @param options.signal Cancels the call and further retries.
   * @param options.cursor The next_cursor from the previous page.
   * @param options.end Last quarter to include, YYYY-Qn.
   * @param options.limit Maximum quarters per page.
   * @param options.series_id Leave out for the index level. Pass a rate series id to read the quarter on quarter or year on year change. Find it with GET /v1/economics/{country}/series?family=property-prices: the series with unit percent.
   * @param options.start First quarter to include, YYYY-Qn.
   * @returns Items yielded lazily across pages.
   */
  propertyPricesHistoryIter(
    country: string,
    options: EconomicsPropertyPricesHistoryOptions = {},
  ): AsyncIterableIterator<models.SignedDepthObservation> {
    return iterate(
      async (cursor) => {
        const page = await this.propertyPricesHistory(country, {
          ...options,
          cursor,
        });
        return { items: page.observations, cursor: page.next_cursor };
      },
      options.cursor,
      this.#transport.signal(options.signal),
    );
  }
  /**
   * Central bank rate decisions
   * What the country's central bank decided at each meeting, newest first, holds included. This is not the rate in force: for that, use policy-rate. `action` is null when the bank's page did not state the move; null is not a hold. A member of a union (euro area, WAEMU, CEMAC, ECCU, CBCS, IEOM) gets the union's decision with `from_union` set. `coverage` says why a country has no decisions: it follows another country, its bank sets no policy rate, or we have no trusted source yet. Every economy we track gets a 200 with an empty `decisions` list in those cases; a country we do not track is not found.
   * Stability: stable.
   * @param country An uppercase ISO 3166-1 alpha-3 country code, or the id of a union: `EMU`, `WAEMU`, `CEMAC`, `ECCU`, `CBCS` or `IEOM`. `EA20` is another name for `EMU`, and the response then shows `EMU`. A member of a union gets the union's decisions, see Union members.
   * @param options Query parameters, request fields and cancellation signal.
   * @param options.signal Cancels the call and further retries.
   * @param options.end Wire parameter.
   * @param options.limit Wire parameter.
   * @param options.start Wire parameter.
   * @returns Decoded response with header metadata.
   */
  async rateDecisions(
    country: string,
    options: EconomicsRateDecisionsOptions = {},
  ): Promise<models.RateDecisions> {
    const query = new URLSearchParams();
    addQuery(query, "end", options.end, "single", false, false);
    addQuery(query, "limit", options.limit, "single", false, false);
    addQuery(query, "start", options.start, "single", false, false);
    return this.#transport.request(
      "GET",
      encodePath("/v1/economics/{country}/central-bank/decisions", {
        country: country,
      }),
      query,
      undefined,
      decoders.decodeRateDecisions,
      options.signal,
    );
  }
  /**
   * Get Depth Latest
   * Stability: stable.
   * @param country Path parameter.
   * @param options Query parameters, request fields and cancellation signal.
   * @param options.signal Cancels the call and further retries.
   * @param options.period Wire parameter.
   * @param options.series_id Wire parameter.
   * @returns Decoded response with header metadata.
   */
  async realGdp(
    country: string,
    options: EconomicsRealGdpOptions = {},
  ): Promise<models.RealGdpLatest> {
    const query = new URLSearchParams();
    addQuery(query, "period", options.period, "single", false, false);
    addQuery(query, "series_id", options.series_id, "single", false, false);
    return this.#transport.request(
      "GET",
      encodePath("/v1/economics/{country}/real-gdp", { country: country }),
      query,
      undefined,
      decoders.decodeRealGdpLatest,
      options.signal,
    );
  }
  /**
   * Get Depth History
   * Stability: stable.
   * @param country Path parameter.
   * @param options Query parameters, request fields and cancellation signal.
   * @param options.signal Cancels the call and further retries.
   * @param options.cursor Wire parameter.
   * @param options.end Wire parameter.
   * @param options.limit Wire parameter.
   * @param options.series_id Wire parameter.
   * @param options.start Wire parameter.
   * @returns Decoded response with header metadata.
   */
  async realGdpHistory(
    country: string,
    options: EconomicsRealGdpHistoryOptions = {},
  ): Promise<models.RealGdpHistory> {
    const query = new URLSearchParams();
    addQuery(query, "cursor", options.cursor, "single", false, false);
    addQuery(query, "end", options.end, "single", false, false);
    addQuery(query, "limit", options.limit, "single", false, false);
    addQuery(query, "series_id", options.series_id, "single", false, false);
    addQuery(query, "start", options.start, "single", false, false);
    return this.#transport.request(
      "GET",
      encodePath("/v1/economics/{country}/real-gdp/observations", {
        country: country,
      }),
      query,
      undefined,
      decoders.decodeRealGdpHistory,
      options.signal,
    );
  }
  /**
   * Get Depth History
   * Stability: stable.
   * @param country Path parameter.
   * @param options Query parameters, request fields and cancellation signal.
   * @param options.signal Cancels the call and further retries.
   * @param options.cursor Wire parameter.
   * @param options.end Wire parameter.
   * @param options.limit Wire parameter.
   * @param options.series_id Wire parameter.
   * @param options.start Wire parameter.
   * @returns Items yielded lazily across pages.
   */
  realGdpHistoryIter(
    country: string,
    options: EconomicsRealGdpHistoryOptions = {},
  ): AsyncIterableIterator<models.DepthObservation> {
    return iterate(
      async (cursor) => {
        const page = await this.realGdpHistory(country, { ...options, cursor });
        return { items: page.observations, cursor: page.next_cursor };
      },
      options.cursor,
      this.#transport.signal(options.signal),
    );
  }
  /**
   * Get Reference Rates
   * Stability: stable.
   * @param country ISO 3166 alpha-3 country code, or EMU for the euro area, for example USA.
   * @param options Query parameters, request fields and cancellation signal.
   * @param options.signal Cancels the call and further retries.
   * @returns Decoded response with header metadata.
   */
  async referenceRates(
    country: string,
    options: RequestOptions = {},
  ): Promise<models.ReferenceRates> {
    const query = new URLSearchParams();
    return this.#transport.request(
      "GET",
      encodePath("/v1/economics/{country}/reference-rates", {
        country: country,
      }),
      query,
      undefined,
      decoders.decodeReferenceRates,
      options.signal,
    );
  }
  /**
   * Get Regional CPI
   * Latest headline consumer price index of one Malaysian state or federal territory. The United States has no regional CPI (404). `index_base` names the base, for example 2010=100. Only the latest period is available for now: omit `period` or send exactly the latest, an earlier one is 404.
   * Stability: stable.
   * @param country Uppercase three-letter country code. MYS is the only country with a regional CPI.
   * @param region Uppercase ISO 3166-2 region code that belongs to `country`, for example MY-10 (Selangor) or US-CA (California).
   * @param options Query parameters, request fields and cancellation signal.
   * @param options.signal Cancels the call and further retries.
   * @param options.period Period to read: YYYY-MM. Omit it for the latest period.
   * @returns Decoded response with header metadata.
   */
  async regionalCpi(
    country: string,
    region: string,
    options: EconomicsRegionalCpiOptions = {},
  ): Promise<models.RegionalCpi> {
    const query = new URLSearchParams();
    addQuery(query, "period", options.period, "single", false, false);
    return this.#transport.request(
      "GET",
      encodePath("/v1/economics/{country}/regions/{region}/cpi", {
        country: country,
        region: region,
      }),
      query,
      undefined,
      decoders.decodeRegionalCpi,
      options.signal,
    );
  }
  /**
   * Get Regional GDP
   * Latest GDP of one Malaysian state or federal territory (annual, constant 2015 prices, MYR) or one US state or DC (quarterly, current prices, seasonally adjusted at annual rates, USD). Putrajaya (MY-16) has no GDP of its own: DOSM counts it inside Kuala Lumpur (MY-14), so it is 404. Only the latest period is available for now: omit `period` or send exactly the latest, an earlier one is 404.
   * Stability: stable.
   * @param country Uppercase three-letter country code: MYS or USA.
   * @param region Uppercase ISO 3166-2 region code that belongs to `country`, for example MY-10 (Selangor) or US-CA (California).
   * @param options Query parameters, request fields and cancellation signal.
   * @param options.signal Cancels the call and further retries.
   * @param options.period Period to read: YYYY for Malaysia, YYYY-QN for the United States. Omit it for the latest period.
   * @returns Decoded response with header metadata.
   */
  async regionalGdp(
    country: string,
    region: string,
    options: EconomicsRegionalGdpOptions = {},
  ): Promise<models.RegionalGdp> {
    const query = new URLSearchParams();
    addQuery(query, "period", options.period, "single", false, false);
    return this.#transport.request(
      "GET",
      encodePath("/v1/economics/{country}/regions/{region}/gdp", {
        country: country,
        region: region,
      }),
      query,
      undefined,
      decoders.decodeRegionalGdp,
      options.signal,
    );
  }
  /**
   * Get Economic Release
   * One release calendar entry by release ID.
   * Stability: stable.
   * @param release_id Release ID (UUID).
   * @param options Query parameters, request fields and cancellation signal.
   * @param options.signal Cancels the call and further retries.
   * @param options.version_id Immutable release version to read. Omit it for the current one.
   * @returns Decoded response with header metadata.
   */
  async getRelease(
    release_id: string,
    options: EconomicsGetReleaseOptions = {},
  ): Promise<models.EconomicReleaseDetail> {
    const query = new URLSearchParams();
    addQuery(query, "version_id", options.version_id, "single", false, false);
    return this.#transport.request(
      "GET",
      encodePath("/v1/economics/calendar/{release_id}", {
        release_id: release_id,
      }),
      query,
      undefined,
      decoders.decodeEconomicReleaseDetail,
      options.signal,
    );
  }
  /**
   * Get Remittances
   * Stability: stable.
   * @param country ISO 3166 alpha-3 country code, for example DEU.
   * @param options Query parameters, request fields and cancellation signal.
   * @param options.signal Cancels the call and further retries.
   * @returns Decoded response with header metadata.
   */
  async remittances(
    country: string,
    options: RequestOptions = {},
  ): Promise<models.CapitalFlow> {
    const query = new URLSearchParams();
    return this.#transport.request(
      "GET",
      encodePath("/v1/economics/{country}/remittances", { country: country }),
      query,
      undefined,
      decoders.decodeCapitalFlow,
      options.signal,
    );
  }
  /**
   * Get Remittances History
   * Stability: stable.
   * @param country ISO 3166 alpha-3 country code, for example DEU.
   * @param options Query parameters, request fields and cancellation signal.
   * @param options.signal Cancels the call and further retries.
   * @param options.end Wire parameter.
   * @param options.start Wire parameter.
   * @returns Decoded response with header metadata.
   */
  async remittancesHistory(
    country: string,
    options: EconomicsRemittancesHistoryOptions = {},
  ): Promise<models.CapitalFlowHistory> {
    const query = new URLSearchParams();
    addQuery(query, "end", options.end, "single", false, false);
    addQuery(query, "start", options.start, "single", false, false);
    return this.#transport.request(
      "GET",
      encodePath("/v1/economics/{country}/remittances/observations", {
        country: country,
      }),
      query,
      undefined,
      decoders.decodeCapitalFlowHistory,
      options.signal,
    );
  }
  /**
   * Get Retail Sales
   * Latest monthly retail sales volume index for a country, or one month with `period`.
   * Stability: stable.
   * @param country Uppercase three-letter country code from the coverage list.
   * @param options Query parameters, request fields and cancellation signal.
   * @param options.signal Cancels the call and further retries.
   * @param options.period Month to read, YYYY-MM. Omit it for the latest month.
   * @param options.series_id Leave out. Each country has one series.
   * @returns Decoded response with header metadata.
   */
  async retailSales(
    country: string,
    options: EconomicsRetailSalesOptions = {},
  ): Promise<models.RetailSalesLatest> {
    const query = new URLSearchParams();
    addQuery(query, "period", options.period, "single", false, false);
    addQuery(query, "series_id", options.series_id, "single", false, false);
    return this.#transport.request(
      "GET",
      encodePath("/v1/economics/{country}/retail-sales", { country: country }),
      query,
      undefined,
      decoders.decodeRetailSalesLatest,
      options.signal,
    );
  }
  /**
   * Get Retail Sales History
   * Monthly retail sales volume index, oldest first.
   * Stability: stable.
   * @param country Uppercase three-letter country code from the coverage list.
   * @param options Query parameters, request fields and cancellation signal.
   * @param options.signal Cancels the call and further retries.
   * @param options.cursor The next_cursor from the previous page.
   * @param options.end Last month to include, YYYY-MM.
   * @param options.limit Maximum months per page.
   * @param options.series_id Leave out. Each country has one series.
   * @param options.start First month to include, YYYY-MM.
   * @returns Decoded response with header metadata.
   */
  async retailSalesHistory(
    country: string,
    options: EconomicsRetailSalesHistoryOptions = {},
  ): Promise<models.RetailSalesHistory> {
    const query = new URLSearchParams();
    addQuery(query, "cursor", options.cursor, "single", false, false);
    addQuery(query, "end", options.end, "single", false, false);
    addQuery(query, "limit", options.limit, "single", false, false);
    addQuery(query, "series_id", options.series_id, "single", false, false);
    addQuery(query, "start", options.start, "single", false, false);
    return this.#transport.request(
      "GET",
      encodePath("/v1/economics/{country}/retail-sales/observations", {
        country: country,
      }),
      query,
      undefined,
      decoders.decodeRetailSalesHistory,
      options.signal,
    );
  }
  /**
   * Get Retail Sales History
   * Monthly retail sales volume index, oldest first.
   * Stability: stable.
   * @param country Uppercase three-letter country code from the coverage list.
   * @param options Query parameters, request fields and cancellation signal.
   * @param options.signal Cancels the call and further retries.
   * @param options.cursor The next_cursor from the previous page.
   * @param options.end Last month to include, YYYY-MM.
   * @param options.limit Maximum months per page.
   * @param options.series_id Leave out. Each country has one series.
   * @param options.start First month to include, YYYY-MM.
   * @returns Items yielded lazily across pages.
   */
  retailSalesHistoryIter(
    country: string,
    options: EconomicsRetailSalesHistoryOptions = {},
  ): AsyncIterableIterator<models.RetailObservation> {
    return iterate(
      async (cursor) => {
        const page = await this.retailSalesHistory(country, {
          ...options,
          cursor,
        });
        return { items: page.observations, cursor: page.next_cursor };
      },
      options.cursor,
      this.#transport.signal(options.signal),
    );
  }
  /**
   * A country's headline tax rates
   * The corporate income tax, VAT and top personal income tax rate of one country, each with its year and source. A rate we do not hold is null.
   * Stability: stable.
   * @param country ISO 3166 alpha-3 country code, for example DEU.
   * @param options Query parameters, request fields and cancellation signal.
   * @param options.signal Cancels the call and further retries.
   * @returns Decoded response with header metadata.
   */
  async taxRates(
    country: string,
    options: RequestOptions = {},
  ): Promise<models.TaxRates> {
    const query = new URLSearchParams();
    return this.#transport.request(
      "GET",
      encodePath("/v1/economics/{country}/tax-rates", { country: country }),
      query,
      undefined,
      decoders.decodeTaxRates,
      options.signal,
    );
  }
  /**
   * Get Trade
   * Latest merchandise trade for a country, or one period with `period`.
   * Stability: stable.
   * @param country Uppercase three-letter country code, for example USA.
   * @param options Query parameters, request fields and cancellation signal.
   * @param options.signal Cancels the call and further retries.
   * @param options.period Period to read: YYYY or YYYY-MM. Omit it for the latest period.
   * @param options.version_id Immutable publication version to read. Omit it for the current version.
   * @returns Decoded response with header metadata.
   */
  async trade(
    country: string,
    options: EconomicsTradeOptions = {},
  ): Promise<models.TradeSummary> {
    const query = new URLSearchParams();
    addQuery(query, "period", options.period, "single", false, false);
    addQuery(query, "version_id", options.version_id, "single", false, false);
    return this.#transport.request(
      "GET",
      encodePath("/v1/economics/{country}/trade", { country: country }),
      query,
      undefined,
      decoders.decodeTradeSummary,
      options.signal,
    );
  }
  /**
   * Get Trade History
   * The merchandise trade by period, oldest first.
   * Stability: stable.
   * @param country Uppercase three-letter country code, for example USA.
   * @param options Query parameters, request fields and cancellation signal.
   * @param options.signal Cancels the call and further retries.
   * @param options.as_of The series as published up to the end of this UTC day.
   * @param options.cursor The next_cursor from the previous page.
   * @param options.end Last period to include: YYYY, YYYY-MM or YYYY-QN.
   * @param options.limit Maximum periods per page.
   * @param options.start First period to include: YYYY, YYYY-MM or YYYY-QN.
   * @param options.version first_reported: the first value stored per period.
   * @returns Decoded response with header metadata.
   */
  async tradeHistory(
    country: string,
    options: EconomicsTradeHistoryOptions = {},
  ): Promise<models.TradeHistory> {
    const query = new URLSearchParams();
    addQuery(query, "as_of", options.as_of, "single", false, false);
    addQuery(query, "cursor", options.cursor, "single", false, false);
    addQuery(query, "end", options.end, "single", false, false);
    addQuery(query, "limit", options.limit, "single", false, false);
    addQuery(query, "start", options.start, "single", false, false);
    addQuery(query, "version", options.version, "single", false, false);
    return this.#transport.request(
      "GET",
      encodePath("/v1/economics/{country}/trade/observations", {
        country: country,
      }),
      query,
      undefined,
      decoders.decodeTradeHistory,
      options.signal,
    );
  }
  /**
   * Get Trade History
   * The merchandise trade by period, oldest first.
   * Stability: stable.
   * @param country Uppercase three-letter country code, for example USA.
   * @param options Query parameters, request fields and cancellation signal.
   * @param options.signal Cancels the call and further retries.
   * @param options.as_of The series as published up to the end of this UTC day.
   * @param options.cursor The next_cursor from the previous page.
   * @param options.end Last period to include: YYYY, YYYY-MM or YYYY-QN.
   * @param options.limit Maximum periods per page.
   * @param options.start First period to include: YYYY, YYYY-MM or YYYY-QN.
   * @param options.version first_reported: the first value stored per period.
   * @returns Items yielded lazily across pages.
   */
  tradeHistoryIter(
    country: string,
    options: EconomicsTradeHistoryOptions = {},
  ): AsyncIterableIterator<models.TradeHistoryObservation> {
    return iterate(
      async (cursor) => {
        const page = await this.tradeHistory(country, { ...options, cursor });
        return { items: page.observations, cursor: page.next_cursor };
      },
      options.cursor,
      this.#transport.signal(options.signal),
    );
  }
  /**
   * Get Trade Prices
   * Stability: stable.
   * @param country ISO 3166 alpha-3 country code, for example DEU.
   * @param options Query parameters, request fields and cancellation signal.
   * @param options.signal Cancels the call and further retries.
   * @returns Decoded response with header metadata.
   */
  async tradePrices(
    country: string,
    options: RequestOptions = {},
  ): Promise<models.TradePrices> {
    const query = new URLSearchParams();
    return this.#transport.request(
      "GET",
      encodePath("/v1/economics/{country}/trade-prices", { country: country }),
      query,
      undefined,
      decoders.decodeTradePrices,
      options.signal,
    );
  }
  /**
   * Get Trade Prices History
   * Stability: stable.
   * @param country ISO 3166 alpha-3 country code, for example DEU.
   * @param options Query parameters, request fields and cancellation signal.
   * @param options.signal Cancels the call and further retries.
   * @param options.cursor Wire parameter.
   * @param options.end Wire parameter.
   * @param options.limit Wire parameter.
   * @param options.start Wire parameter.
   * @returns Decoded response with header metadata.
   */
  async tradePricesHistory(
    country: string,
    options: EconomicsTradePricesHistoryOptions = {},
  ): Promise<models.TradePricesHistory> {
    const query = new URLSearchParams();
    addQuery(query, "cursor", options.cursor, "single", false, false);
    addQuery(query, "end", options.end, "single", false, false);
    addQuery(query, "limit", options.limit, "single", false, false);
    addQuery(query, "start", options.start, "single", false, false);
    return this.#transport.request(
      "GET",
      encodePath("/v1/economics/{country}/trade-prices/observations", {
        country: country,
      }),
      query,
      undefined,
      decoders.decodeTradePricesHistory,
      options.signal,
    );
  }
  /**
   * Get Trade Prices History
   * Stability: stable.
   * @param country ISO 3166 alpha-3 country code, for example DEU.
   * @param options Query parameters, request fields and cancellation signal.
   * @param options.signal Cancels the call and further retries.
   * @param options.cursor Wire parameter.
   * @param options.end Wire parameter.
   * @param options.limit Wire parameter.
   * @param options.start Wire parameter.
   * @returns Items yielded lazily across pages.
   */
  tradePricesHistoryIter(
    country: string,
    options: EconomicsTradePricesHistoryOptions = {},
  ): AsyncIterableIterator<models.TradePricesObservation> {
    return iterate(
      async (cursor) => {
        const page = await this.tradePricesHistory(country, {
          ...options,
          cursor,
        });
        return { items: page.observations, cursor: page.next_cursor };
      },
      options.cursor,
      this.#transport.signal(options.signal),
    );
  }
  /**
   * Get Unemployment
   * Latest unemployment rate for a country, or one period with `period`.
   * Stability: stable.
   * @param country Uppercase three-letter country code, for example USA.
   * @param options Query parameters, request fields and cancellation signal.
   * @param options.signal Cancels the call and further retries.
   * @param options.period Period to read: YYYY-MM, or YYYY-QN for a country that publishes the series quarterly. Omit it for the latest period.
   * @param options.version_id Immutable publication version to read. Omit it for the current version.
   * @returns Decoded response with header metadata.
   */
  async unemployment(
    country: string,
    options: EconomicsUnemploymentOptions = {},
  ): Promise<models.Unemployment> {
    const query = new URLSearchParams();
    addQuery(query, "period", options.period, "single", false, false);
    addQuery(query, "version_id", options.version_id, "single", false, false);
    return this.#transport.request(
      "GET",
      encodePath("/v1/economics/{country}/unemployment", { country: country }),
      query,
      undefined,
      decoders.decodeUnemployment,
      options.signal,
    );
  }
  /**
   * Get Unemployment History
   * The unemployment rate by period, oldest first.
   * Stability: stable.
   * @param country Uppercase three-letter country code, for example USA.
   * @param options Query parameters, request fields and cancellation signal.
   * @param options.signal Cancels the call and further retries.
   * @param options.as_of The series as published up to the end of this UTC day.
   * @param options.cursor The next_cursor from the previous page.
   * @param options.end Last period to include: YYYY, YYYY-MM or YYYY-QN.
   * @param options.limit Maximum periods per page.
   * @param options.start First period to include: YYYY, YYYY-MM or YYYY-QN.
   * @param options.version first_reported: the first value stored per period.
   * @returns Decoded response with header metadata.
   */
  async unemploymentHistory(
    country: string,
    options: EconomicsUnemploymentHistoryOptions = {},
  ): Promise<models.UnemploymentHistory> {
    const query = new URLSearchParams();
    addQuery(query, "as_of", options.as_of, "single", false, false);
    addQuery(query, "cursor", options.cursor, "single", false, false);
    addQuery(query, "end", options.end, "single", false, false);
    addQuery(query, "limit", options.limit, "single", false, false);
    addQuery(query, "start", options.start, "single", false, false);
    addQuery(query, "version", options.version, "single", false, false);
    return this.#transport.request(
      "GET",
      encodePath("/v1/economics/{country}/unemployment/observations", {
        country: country,
      }),
      query,
      undefined,
      decoders.decodeUnemploymentHistory,
      options.signal,
    );
  }
  /**
   * Get Unemployment History
   * The unemployment rate by period, oldest first.
   * Stability: stable.
   * @param country Uppercase three-letter country code, for example USA.
   * @param options Query parameters, request fields and cancellation signal.
   * @param options.signal Cancels the call and further retries.
   * @param options.as_of The series as published up to the end of this UTC day.
   * @param options.cursor The next_cursor from the previous page.
   * @param options.end Last period to include: YYYY, YYYY-MM or YYYY-QN.
   * @param options.limit Maximum periods per page.
   * @param options.start First period to include: YYYY, YYYY-MM or YYYY-QN.
   * @param options.version first_reported: the first value stored per period.
   * @returns Items yielded lazily across pages.
   */
  unemploymentHistoryIter(
    country: string,
    options: EconomicsUnemploymentHistoryOptions = {},
  ): AsyncIterableIterator<models.UnemploymentHistoryObservation> {
    return iterate(
      async (cursor) => {
        const page = await this.unemploymentHistory(country, {
          ...options,
          cursor,
        });
        return { items: page.observations, cursor: page.next_cursor };
      },
      options.cursor,
      this.#transport.signal(options.signal),
    );
  }
  /**
   * Get Wages
   * Stability: stable.
   * @param country ISO 3166 alpha-3 country code, for example DEU.
   * @param options Query parameters, request fields and cancellation signal.
   * @param options.signal Cancels the call and further retries.
   * @returns Decoded response with header metadata.
   */
  async wages(
    country: string,
    options: RequestOptions = {},
  ): Promise<models.Wages> {
    const query = new URLSearchParams();
    return this.#transport.request(
      "GET",
      encodePath("/v1/economics/{country}/wages", { country: country }),
      query,
      undefined,
      decoders.decodeWages,
      options.signal,
    );
  }
  /**
   * Get Wages History
   * Stability: stable.
   * @param country ISO 3166 alpha-3 country code, for example DEU.
   * @param options Query parameters, request fields and cancellation signal.
   * @param options.signal Cancels the call and further retries.
   * @param options.cursor Wire parameter.
   * @param options.end Wire parameter.
   * @param options.limit Wire parameter.
   * @param options.start Wire parameter.
   * @returns Decoded response with header metadata.
   */
  async wagesHistory(
    country: string,
    options: EconomicsWagesHistoryOptions = {},
  ): Promise<models.WagesHistory> {
    const query = new URLSearchParams();
    addQuery(query, "cursor", options.cursor, "single", false, false);
    addQuery(query, "end", options.end, "single", false, false);
    addQuery(query, "limit", options.limit, "single", false, false);
    addQuery(query, "start", options.start, "single", false, false);
    return this.#transport.request(
      "GET",
      encodePath("/v1/economics/{country}/wages/observations", {
        country: country,
      }),
      query,
      undefined,
      decoders.decodeWagesHistory,
      options.signal,
    );
  }
  /**
   * Get Wages History
   * Stability: stable.
   * @param country ISO 3166 alpha-3 country code, for example DEU.
   * @param options Query parameters, request fields and cancellation signal.
   * @param options.signal Cancels the call and further retries.
   * @param options.cursor Wire parameter.
   * @param options.end Wire parameter.
   * @param options.limit Wire parameter.
   * @param options.start Wire parameter.
   * @returns Items yielded lazily across pages.
   */
  wagesHistoryIter(
    country: string,
    options: EconomicsWagesHistoryOptions = {},
  ): AsyncIterableIterator<models.WagesObservation> {
    return iterate(
      async (cursor) => {
        const page = await this.wagesHistory(country, { ...options, cursor });
        return { items: page.observations, cursor: page.next_cursor };
      },
      options.cursor,
      this.#transport.signal(options.signal),
    );
  }
  /**
   * Get Yield Curve
   * Government bond yield curve for one source date, in percent. `curve_type` shows how the country's source defines the curve. Omit `date` for the latest curve. Switzerland (CHE) is the Swiss National Bank's spot rates, added monthly, so its latest date can be a month old.
   * Stability: stable.
   * @param country Uppercase three-letter country code, for example USA.
   * @param options Query parameters, request fields and cancellation signal.
   * @param options.signal Cancels the call and further retries.
   * @param options.curve_type Wire parameter.
   * @param options.date Source date, YYYY-MM-DD. Omit it for the latest curve.
   * @param options.maturity Comma-separated maturities to return, for example 2y,10y. Omit for all.
   * @param options.spreads Wire parameter.
   * @param options.version_id Immutable publication version to read. Omit it for the current one.
   * @returns Decoded response with header metadata.
   */
  async yieldCurve(
    country: string,
    options: EconomicsYieldCurveOptions = {},
  ): Promise<models.YieldCurve> {
    const query = new URLSearchParams();
    addQuery(query, "curve_type", options.curve_type, "single", false, false);
    addQuery(query, "date", options.date, "single", false, false);
    addQuery(query, "maturity", options.maturity, "comma_join", false, false);
    addQuery(query, "spreads", options.spreads, "single", false, false);
    addQuery(query, "version_id", options.version_id, "single", false, false);
    return this.#transport.request(
      "GET",
      encodePath("/v1/economics/{country}/yield-curve", { country: country }),
      query,
      undefined,
      decoders.decodeYieldCurve,
      options.signal,
    );
  }
  /**
   * Get Yield Curve History
   * Government bond yield curves by source date, oldest first, in percent.
   * Stability: stable.
   * @param country Uppercase three-letter country code, for example USA.
   * @param options Query parameters, request fields and cancellation signal.
   * @param options.signal Cancels the call and further retries.
   * @param options.as_of The curves as published up to the end of this UTC day.
   * @param options.cursor The next_cursor from the previous page.
   * @param options.curve_type Wire parameter.
   * @param options.end Last source date to include, YYYY-MM-DD.
   * @param options.limit Maximum rows per page.
   * @param options.maturity Comma-separated maturities to return, for example 2y,10y. Omit for all.
   * @param options.start First source date to include, YYYY-MM-DD.
   * @returns Decoded response with header metadata.
   */
  async yieldCurveHistory(
    country: string,
    options: EconomicsYieldCurveHistoryOptions = {},
  ): Promise<models.YieldCurveHistoryResponse> {
    const query = new URLSearchParams();
    addQuery(query, "as_of", options.as_of, "single", false, false);
    addQuery(query, "cursor", options.cursor, "single", false, false);
    addQuery(query, "curve_type", options.curve_type, "single", false, false);
    addQuery(query, "end", options.end, "single", false, false);
    addQuery(query, "limit", options.limit, "single", false, false);
    addQuery(query, "maturity", options.maturity, "comma_join", false, false);
    addQuery(query, "start", options.start, "single", false, false);
    return this.#transport.request(
      "GET",
      encodePath("/v1/economics/{country}/yield-curve/history", {
        country: country,
      }),
      query,
      undefined,
      decoders.decodeYieldCurveHistoryResponse,
      options.signal,
    );
  }
  /**
   * Get Yield Curve History
   * Government bond yield curves by source date, oldest first, in percent.
   * Stability: stable.
   * @param country Uppercase three-letter country code, for example USA.
   * @param options Query parameters, request fields and cancellation signal.
   * @param options.signal Cancels the call and further retries.
   * @param options.as_of The curves as published up to the end of this UTC day.
   * @param options.cursor The next_cursor from the previous page.
   * @param options.curve_type Wire parameter.
   * @param options.end Last source date to include, YYYY-MM-DD.
   * @param options.limit Maximum rows per page.
   * @param options.maturity Comma-separated maturities to return, for example 2y,10y. Omit for all.
   * @param options.start First source date to include, YYYY-MM-DD.
   * @returns Items yielded lazily across pages.
   */
  yieldCurveHistoryIter(
    country: string,
    options: EconomicsYieldCurveHistoryOptions = {},
  ): AsyncIterableIterator<models.YieldCurveHistoryObservation> {
    return iterate(
      async (cursor) => {
        const page = await this.yieldCurveHistory(country, {
          ...options,
          cursor,
        });
        return { items: page.observations, cursor: page.next_cursor };
      },
      options.cursor,
      this.#transport.signal(options.signal),
    );
  }
  /**
   * Get Youth Unemployment
   * Stability: stable.
   * @param country ISO 3166 alpha-3 country code, for example DEU.
   * @param options Query parameters, request fields and cancellation signal.
   * @param options.signal Cancels the call and further retries.
   * @returns Decoded response with header metadata.
   */
  async youthUnemployment(
    country: string,
    options: RequestOptions = {},
  ): Promise<models.YouthUnemployment> {
    const query = new URLSearchParams();
    return this.#transport.request(
      "GET",
      encodePath("/v1/economics/{country}/youth-unemployment", {
        country: country,
      }),
      query,
      undefined,
      decoders.decodeYouthUnemployment,
      options.signal,
    );
  }
  /**
   * Get Youth Unemployment History
   * Stability: stable.
   * @param country ISO 3166 alpha-3 country code, for example DEU.
   * @param options Query parameters, request fields and cancellation signal.
   * @param options.signal Cancels the call and further retries.
   * @param options.cursor Wire parameter.
   * @param options.end Wire parameter.
   * @param options.limit Wire parameter.
   * @param options.start Wire parameter.
   * @returns Decoded response with header metadata.
   */
  async youthUnemploymentHistory(
    country: string,
    options: EconomicsYouthUnemploymentHistoryOptions = {},
  ): Promise<models.YouthUnemploymentHistory> {
    const query = new URLSearchParams();
    addQuery(query, "cursor", options.cursor, "single", false, false);
    addQuery(query, "end", options.end, "single", false, false);
    addQuery(query, "limit", options.limit, "single", false, false);
    addQuery(query, "start", options.start, "single", false, false);
    return this.#transport.request(
      "GET",
      encodePath("/v1/economics/{country}/youth-unemployment/observations", {
        country: country,
      }),
      query,
      undefined,
      decoders.decodeYouthUnemploymentHistory,
      options.signal,
    );
  }
  /**
   * Get Youth Unemployment History
   * Stability: stable.
   * @param country ISO 3166 alpha-3 country code, for example DEU.
   * @param options Query parameters, request fields and cancellation signal.
   * @param options.signal Cancels the call and further retries.
   * @param options.cursor Wire parameter.
   * @param options.end Wire parameter.
   * @param options.limit Wire parameter.
   * @param options.start Wire parameter.
   * @returns Items yielded lazily across pages.
   */
  youthUnemploymentHistoryIter(
    country: string,
    options: EconomicsYouthUnemploymentHistoryOptions = {},
  ): AsyncIterableIterator<models.YouthUnemploymentObservation> {
    return iterate(
      async (cursor) => {
        const page = await this.youthUnemploymentHistory(country, {
          ...options,
          cursor,
        });
        return { items: page.observations, cursor: page.next_cursor };
      },
      options.cursor,
      this.#transport.signal(options.signal),
    );
  }
  /**
   * List credit ratings for all countries
   * The credit rating and default spread of every country in the table, sorted by country code, with the month the table was updated.
   * Stability: stable.
   * @param options Query parameters, request fields and cancellation signal.
   * @param options.signal Cancels the call and further retries.
   * @returns Decoded response with header metadata.
   */
  async listCreditRatings(
    options: RequestOptions = {},
  ): Promise<models.CreditRatingList> {
    const query = new URLSearchParams();
    return this.#transport.request(
      "GET",
      encodePath("/v1/economics/credit-rating", {}),
      query,
      undefined,
      decoders.decodeCreditRatingList,
      options.signal,
    );
  }
  /**
   * List equity risk premiums for all countries
   * The latest equity risk premium of every country that has one, sorted by country.
   * Stability: stable.
   * @param options Query parameters, request fields and cancellation signal.
   * @param options.signal Cancels the call and further retries.
   * @returns Decoded response with header metadata.
   */
  async listEquityRiskPremium(
    options: RequestOptions = {},
  ): Promise<models.EquityRiskPremiumList> {
    const query = new URLSearchParams();
    return this.#transport.request(
      "GET",
      encodePath("/v1/economics/equity-risk-premium", {}),
      query,
      undefined,
      decoders.decodeEquityRiskPremiumList,
      options.signal,
    );
  }
  /**
   * List Economic Releases
   * Release calendar entries for the chosen countries within a date window. Each entry has `last_checked_at`, and `sources` shows the same time for each source calendar. Past releases of USA and DEU reach back to 2019, and GBR releases carry values from 2019.
   * Stability: stable.
   * @param options Query parameters, request fields and cancellation signal.
   * @param options.signal Cancels the call and further retries.
   * @param options.countries Uppercase three-letter country codes (EMU for the euro area). Omit for all.
   * @param options.cursor The next_cursor from the previous page.
   * @param options.end_date Last date of the window.
   * @param options.importance Keep only releases of these importance levels; repeat for more than one.
   * @param options.indicator Keep only releases of these indicators: each value matches a release's topic (consumer_prices), its series_id or the concept of one of its values. Repeat for more than one.
   * @param options.limit Maximum rows per page.
   * @param options.start_date First date of the window.
   * @returns Decoded response with header metadata.
   */
  async listReleases(
    options: EconomicsListReleasesOptions = {},
  ): Promise<models.EconomicCalendar> {
    const query = new URLSearchParams();
    addQuery(query, "countries", options.countries, "repeat", false, false);
    addQuery(query, "cursor", options.cursor, "single", false, false);
    addQuery(query, "end_date", options.end_date, "single", false, false);
    addQuery(query, "importance", options.importance, "repeat", false, false);
    addQuery(query, "indicator", options.indicator, "repeat", false, false);
    addQuery(query, "limit", options.limit, "single", false, false);
    addQuery(query, "start_date", options.start_date, "single", false, false);
    return this.#transport.request(
      "GET",
      encodePath("/v1/economics/calendar", {}),
      query,
      undefined,
      decoders.decodeEconomicCalendar,
      options.signal,
    );
  }
  /**
   * List Economic Releases
   * Release calendar entries for the chosen countries within a date window. Each entry has `last_checked_at`, and `sources` shows the same time for each source calendar. Past releases of USA and DEU reach back to 2019, and GBR releases carry values from 2019.
   * Stability: stable.
   * @param options Query parameters, request fields and cancellation signal.
   * @param options.signal Cancels the call and further retries.
   * @param options.countries Uppercase three-letter country codes (EMU for the euro area). Omit for all.
   * @param options.cursor The next_cursor from the previous page.
   * @param options.end_date Last date of the window.
   * @param options.importance Keep only releases of these importance levels; repeat for more than one.
   * @param options.indicator Keep only releases of these indicators: each value matches a release's topic (consumer_prices), its series_id or the concept of one of its values. Repeat for more than one.
   * @param options.limit Maximum rows per page.
   * @param options.start_date First date of the window.
   * @returns Items yielded lazily across pages.
   */
  listReleasesIter(
    options: EconomicsListReleasesOptions = {},
  ): AsyncIterableIterator<models.EconomicReleaseSummary> {
    return iterate(
      async (cursor) => {
        const page = await this.listReleases({ ...options, cursor });
        return { items: page.releases, cursor: page.next_cursor };
      },
      options.cursor,
      this.#transport.signal(options.signal),
    );
  }
  /**
   * List Depth Series
   * Stability: stable.
   * @param country ISO 3166 alpha-3 country code, for example FRA.
   * @param options Query parameters, request fields and cancellation signal.
   * @param options.signal Cancels the call and further retries.
   * @param options.cursor Wire parameter.
   * @param options.family Wire parameter.
   * @param options.limit Wire parameter.
   * @returns Decoded response with header metadata.
   */
  async listSeries(
    country: string,
    options: EconomicsListSeriesOptions = {},
  ): Promise<models.SeriesPage> {
    const query = new URLSearchParams();
    addQuery(query, "cursor", options.cursor, "single", false, false);
    addQuery(query, "family", options.family, "single", false, false);
    addQuery(query, "limit", options.limit, "single", false, false);
    return this.#transport.request(
      "GET",
      encodePath("/v1/economics/{country}/series", { country: country }),
      query,
      undefined,
      decoders.decodeSeriesPage,
      options.signal,
    );
  }
  /**
   * List Depth Series
   * Stability: stable.
   * @param country ISO 3166 alpha-3 country code, for example FRA.
   * @param options Query parameters, request fields and cancellation signal.
   * @param options.signal Cancels the call and further retries.
   * @param options.cursor Wire parameter.
   * @param options.family Wire parameter.
   * @param options.limit Wire parameter.
   * @returns Items yielded lazily across pages.
   */
  listSeriesIter(
    country: string,
    options: EconomicsListSeriesOptions = {},
  ): AsyncIterableIterator<models.SeriesPageItem> {
    return iterate(
      async (cursor) => {
        const page = await this.listSeries(country, { ...options, cursor });
        return { items: page.series, cursor: page.next_cursor };
      },
      options.cursor,
      this.#transport.signal(options.signal),
    );
  }
  /**
   * US Treasury auction results
   * Results of US Treasury auctions of bills, notes, bonds, cash management bills, TIPS and floating rate notes, newest first: amounts in US dollars, rates in percent, bid-to-cover and the bidder split. History from 1979; older auctions lack some figures. One call a page; a page with no auction is free. Source: US Department of the Treasury, TreasuryDirect.
   * Stability: stable.
   * @param options Query parameters, request fields and cancellation signal.
   * @param options.signal Cancels the call and further retries.
   * @param options.cursor `next_cursor` of the page before. Send the same filters with it.
   * @param options.end Last auction date, YYYY-MM-DD.
   * @param options.limit Auctions in a page, 1 to 500.
   * @param options.start First auction date, YYYY-MM-DD.
   * @param options.type bill, note, bond, cmb (cash management bill), tips or frn. Omit it for every type.
   * @returns Decoded response with header metadata.
   */
  async listTreasuryAuctions(
    options: EconomicsListTreasuryAuctionsOptions = {},
  ): Promise<models.TreasuryAuctions> {
    const query = new URLSearchParams();
    addQuery(query, "cursor", options.cursor, "single", false, false);
    addQuery(query, "end", options.end, "single", false, false);
    addQuery(query, "limit", options.limit, "single", false, false);
    addQuery(query, "start", options.start, "single", false, false);
    addQuery(query, "type", options.type, "single", false, false);
    return this.#transport.request(
      "GET",
      encodePath("/v1/economics/USA/treasury/auctions", {}),
      query,
      undefined,
      decoders.decodeTreasuryAuctions,
      options.signal,
    );
  }
  /**
   * US Treasury auction results
   * Results of US Treasury auctions of bills, notes, bonds, cash management bills, TIPS and floating rate notes, newest first: amounts in US dollars, rates in percent, bid-to-cover and the bidder split. History from 1979; older auctions lack some figures. One call a page; a page with no auction is free. Source: US Department of the Treasury, TreasuryDirect.
   * Stability: stable.
   * @param options Query parameters, request fields and cancellation signal.
   * @param options.signal Cancels the call and further retries.
   * @param options.cursor `next_cursor` of the page before. Send the same filters with it.
   * @param options.end Last auction date, YYYY-MM-DD.
   * @param options.limit Auctions in a page, 1 to 500.
   * @param options.start First auction date, YYYY-MM-DD.
   * @param options.type bill, note, bond, cmb (cash management bill), tips or frn. Omit it for every type.
   * @returns Items yielded lazily across pages.
   */
  listTreasuryAuctionsIter(
    options: EconomicsListTreasuryAuctionsOptions = {},
  ): AsyncIterableIterator<models.TreasuryAuction> {
    return iterate(
      async (cursor) => {
        const page = await this.listTreasuryAuctions({ ...options, cursor });
        return { items: page.auctions, cursor: page.next_cursor };
      },
      options.cursor,
      this.#transport.signal(options.signal),
    );
  }
  /**
   * Announced US Treasury auctions
   * US Treasury auctions that are announced and have no result yet, soonest first, with the offering amount, the dates and the bid deadline. One call; an empty list is free. Source: US Department of the Treasury, TreasuryDirect.
   * Stability: stable.
   * @param options Query parameters, request fields and cancellation signal.
   * @param options.signal Cancels the call and further retries.
   * @param options.type bill, note, bond, cmb (cash management bill), tips or frn. Omit it for every type.
   * @returns Decoded response with header metadata.
   */
  async listUpcomingTreasuryAuctions(
    options: EconomicsListUpcomingTreasuryAuctionsOptions = {},
  ): Promise<models.UpcomingTreasuryAuctions> {
    const query = new URLSearchParams();
    addQuery(query, "type", options.type, "single", false, false);
    return this.#transport.request(
      "GET",
      encodePath("/v1/economics/USA/treasury/auctions/upcoming", {}),
      query,
      undefined,
      decoders.decodeUpcomingTreasuryAuctions,
      options.signal,
    );
  }
  /**
   * Read Catalogue Latest Batch
   * Stability: stable.
   * @param options Query parameters, request fields and cancellation signal.
   * @param options.signal Cancels the call and further retries.
   * @param options.ids Wire parameter.
   * @returns Decoded response with header metadata.
   */
  async readCatalogueLatestBatch(
    options: EconomicsReadCatalogueLatestBatchOptions,
  ): Promise<models.CatalogueBulkLatest> {
    const query = new URLSearchParams();
    addQuery(query, "ids", options.ids, "single", true, false);
    return this.#transport.request(
      "GET",
      encodePath("/v1/economics/catalogue/latest", {}),
      query,
      undefined,
      decoders.decodeCatalogueBulkLatest,
      options.signal,
    );
  }
  /**
   * Read Catalogue History
   * Stability: stable.
   * @param options Query parameters, request fields and cancellation signal.
   * @param options.signal Cancels the call and further retries.
   * @param options.cursor Wire parameter.
   * @param options.end Wire parameter.
   * @param options.id Wire parameter.
   * @param options.limit Wire parameter.
   * @param options.start Wire parameter.
   * @returns Decoded response with header metadata.
   */
  async readCatalogueObservations(
    options: EconomicsReadCatalogueObservationsOptions,
  ): Promise<models.CatalogueHistory> {
    const query = new URLSearchParams();
    addQuery(query, "cursor", options.cursor, "single", false, false);
    addQuery(query, "end", options.end, "single", false, false);
    addQuery(query, "id", options.id, "single", true, false);
    addQuery(query, "limit", options.limit, "single", false, false);
    addQuery(query, "start", options.start, "single", false, false);
    return this.#transport.request(
      "GET",
      encodePath("/v1/economics/catalogue/series/observations", {}),
      query,
      undefined,
      decoders.decodeCatalogueHistory,
      options.signal,
    );
  }
  /**
   * Read Catalogue History
   * Stability: stable.
   * @param options Query parameters, request fields and cancellation signal.
   * @param options.signal Cancels the call and further retries.
   * @param options.cursor Wire parameter.
   * @param options.end Wire parameter.
   * @param options.id Wire parameter.
   * @param options.limit Wire parameter.
   * @param options.start Wire parameter.
   * @returns Items yielded lazily across pages.
   */
  readCatalogueObservationsIter(
    options: EconomicsReadCatalogueObservationsOptions,
  ): AsyncIterableIterator<models.ResourceObservation> {
    return iterate(
      async (cursor) => {
        const page = await this.readCatalogueObservations({
          ...options,
          cursor,
        });
        return { items: page.observations, cursor: page.next_cursor };
      },
      options.cursor,
      this.#transport.signal(options.signal),
    );
  }
  /**
   * Read Catalogue Series
   * Stability: stable.
   * @param options Query parameters, request fields and cancellation signal.
   * @param options.signal Cancels the call and further retries.
   * @param options.id Wire parameter.
   * @returns Decoded response with header metadata.
   */
  async readCatalogueSeries(
    options: EconomicsReadCatalogueSeriesOptions,
  ): Promise<models.CatalogueSeries> {
    const query = new URLSearchParams();
    addQuery(query, "id", options.id, "single", true, false);
    return this.#transport.request(
      "GET",
      encodePath("/v1/economics/catalogue/series", {}),
      query,
      undefined,
      decoders.decodeCatalogueSeries,
      options.signal,
    );
  }
  /**
   * Read Resource History
   * Observations of one economic series, oldest first.
   * Stability: stable.
   * @param series_id Series ID (UUID).
   * @param options Query parameters, request fields and cancellation signal.
   * @param options.signal Cancels the call and further retries.
   * @param options.as_of The series as published up to the end of this UTC day.
   * @param options.cursor The next_cursor from the previous page.
   * @param options.end Last observation period to include.
   * @param options.limit Maximum rows per page.
   * @param options.start First observation period to include.
   * @param options.version first_reported: the first value stored per period.
   * @returns Decoded response with header metadata.
   */
  async readSeriesObservations(
    series_id: string,
    options: EconomicsReadSeriesObservationsOptions = {},
  ): Promise<models.ResourceHistory> {
    const query = new URLSearchParams();
    addQuery(query, "as_of", options.as_of, "single", false, false);
    addQuery(query, "cursor", options.cursor, "single", false, false);
    addQuery(query, "end", options.end, "single", false, false);
    addQuery(query, "limit", options.limit, "single", false, false);
    addQuery(query, "start", options.start, "single", false, false);
    addQuery(query, "version", options.version, "single", false, false);
    return this.#transport.request(
      "GET",
      encodePath("/v1/economics/series/{series_id}/observations", {
        series_id: series_id,
      }),
      query,
      undefined,
      decoders.decodeResourceHistory,
      options.signal,
    );
  }
  /**
   * Read Resource History
   * Observations of one economic series, oldest first.
   * Stability: stable.
   * @param series_id Series ID (UUID).
   * @param options Query parameters, request fields and cancellation signal.
   * @param options.signal Cancels the call and further retries.
   * @param options.as_of The series as published up to the end of this UTC day.
   * @param options.cursor The next_cursor from the previous page.
   * @param options.end Last observation period to include.
   * @param options.limit Maximum rows per page.
   * @param options.start First observation period to include.
   * @param options.version first_reported: the first value stored per period.
   * @returns Items yielded lazily across pages.
   */
  readSeriesObservationsIter(
    series_id: string,
    options: EconomicsReadSeriesObservationsOptions = {},
  ): AsyncIterableIterator<models.ResourceObservation> {
    return iterate(
      async (cursor) => {
        const page = await this.readSeriesObservations(series_id, {
          ...options,
          cursor,
        });
        return { items: page.observations, cursor: page.next_cursor };
      },
      options.cursor,
      this.#transport.signal(options.signal),
    );
  }
  /**
   * Search Series Catalogue
   * Stability: stable.
   * @param options Query parameters, request fields and cancellation signal.
   * @param options.signal Cancels the call and further retries.
   * @param options.country Wire parameter.
   * @param options.cursor Wire parameter.
   * @param options.frequency Wire parameter.
   * @param options.limit Wire parameter.
   * @param options.q Wire parameter.
   * @param options.source Wire parameter.
   * @returns Decoded response with header metadata.
   */
  async searchCatalogue(
    options: EconomicsSearchCatalogueOptions = {},
  ): Promise<models.CatalogueSearchPage> {
    const query = new URLSearchParams();
    addQuery(query, "country", options.country, "single", false, false);
    addQuery(query, "cursor", options.cursor, "single", false, false);
    addQuery(query, "frequency", options.frequency, "single", false, false);
    addQuery(query, "limit", options.limit, "single", false, false);
    addQuery(query, "q", options.q, "single", false, false);
    addQuery(query, "source", options.source, "single", false, false);
    return this.#transport.request(
      "GET",
      encodePath("/v1/economics/catalogue", {}),
      query,
      undefined,
      decoders.decodeCatalogueSearchPage,
      options.signal,
    );
  }
  /**
   * Search Series Catalogue
   * Stability: stable.
   * @param options Query parameters, request fields and cancellation signal.
   * @param options.signal Cancels the call and further retries.
   * @param options.country Wire parameter.
   * @param options.cursor Wire parameter.
   * @param options.frequency Wire parameter.
   * @param options.limit Wire parameter.
   * @param options.q Wire parameter.
   * @param options.source Wire parameter.
   * @returns Items yielded lazily across pages.
   */
  searchCatalogueIter(
    options: EconomicsSearchCatalogueOptions = {},
  ): AsyncIterableIterator<models.CatalogueEntry> {
    return iterate(
      async (cursor) => {
        const page = await this.searchCatalogue({ ...options, cursor });
        return { items: page.results, cursor: page.next_cursor };
      },
      options.cursor,
      this.#transport.signal(options.signal),
    );
  }
}
export interface EquitiesBarsOptions extends RequestOptions {
  adjusted?: boolean;
  cursor?: string;
  end?: string;
  interval?: MarketBarInterval;
  start?: string;
}
export interface EquitiesCostOfCapitalOptions extends RequestOptions {
  benchmark?: string;
  beta?: CostOfCapitalBeta;
  erp?: string;
  frequency?: CostOfCapitalFrequency;
  period?: CostOfCapitalPeriod;
  risk_free?: string;
  tax_rate?: string;
  window?: CostOfCapitalWindow;
}
export interface EquitiesDividendsOptions extends RequestOptions {
  cursor?: string;
}
export interface EquitiesEarningsOptions extends RequestOptions {
  cursor?: string;
}
export interface EquitiesMoversOptions extends RequestOptions {
  direction?: string;
  market?: string;
}
export interface EquitiesPricesOptions extends RequestOptions {
  ids: string;
}
export interface EquitiesShortInterestHistoryOptions extends RequestOptions {
  cursor?: string;
  dataset?: EquitiesGetShortInterestHistoryDataset;
  end?: string;
  limit?: number;
  start?: string;
}
export interface EquitiesTechnicalsOptions extends RequestOptions {
  acceleration?: string;
  cursor?: string;
  end?: string;
  fast_dperiod?: number;
  fast_kperiod?: number;
  fast_period?: number;
  function: EquitiesGetTechnicalsFunction;
  maximum?: string;
  period?: number;
  signal_period?: number;
  slow_dperiod?: number;
  slow_kperiod?: number;
  slow_period?: number;
  start?: string;
}
export interface EquitiesListSymbolsOptions extends RequestOptions {
  cursor?: string;
  mic: string;
  status?: EquityProfileStatus;
  type?: ListedSecurityType;
}
export interface EquitiesSearchOptions extends RequestOptions {
  cik?: string;
  country?: string;
  cursor?: string;
  figi?: string;
  isin?: string;
  q?: string;
  type?: EquityType;
}
export class Equities {
  #transport: Transport;
  constructor(transport: Transport) {
    this.#transport = transport;
  }
  /**
   * Price bars of one stock
   * Bars, oldest first, as `1d` (default), `1m`, `5m`, `15m`, `1h`, `1w` or `1mo`: prices as traded, corrected for splits; send adjusted=true for prices also adjusted for dividends. History: everything, for every account. One-minute bars reach back to 2020 and cover at most 5 days a call (400 range_too_large). Today's daily bar appears after the exchange closes. Up to 5,000 bars a page, with `next_cursor`; a cursor that no longer matches the prices is 409 cursor_expired. One call a page.
   * Stability: stable.
   * @param id Listing id: the exchange's four-letter code, a colon and the ticker, for example XNAS:MSFT or XNYS:BRK.B. A bare US ticker such as MSFT also works when it names one US listing; the answer carries the canonical id. Share classes use a dot (BRK.B); BRK-B is accepted.
   * @param options Query parameters, request fields and cancellation signal.
   * @param options.signal Cancels the call and further retries.
   * @param options.adjusted Left out or `false`: prices as traded, corrected for splits. Send `adjusted=true` for prices also adjusted for dividends.
   * @param options.cursor `next_cursor` of the previous page, with the same other parameters. A cursor stops working when the prices behind it changed (a split or dividend): 409 cursor_expired.
   * @param options.end Last bar. `1d`: a date, inclusive; left out means the latest session whose bar is out. `1m`, `5m`, `15m`, `1h`: a UTC time, exclusive; left out means now, or five days after `start`. At most 5 days between `start` and `end` for these (400 range_too_large). `1w`, `1mo`: a date, inclusive.
   * @param options.interval `1d` (one bar per session), `1m` (one-minute bars), `5m`, `15m`, `1h` (built from the one-minute bars, buckets start at the session open), `1w` (Monday to Sunday) or `1mo` (calendar month; both built from the daily bars by the exchange's calendar). A bucket still forming is not shown. `5m`, `15m` and `1h` follow the `1m` rules: 5 days a call, from 2020. `1w` and `1mo` follow the `1d` rules and never carry a `next_cursor`. Anything else is 400 invalid_interval.
   * @param options.start First bar. `1d`: a date (YYYY-MM-DD), inclusive; left out means the oldest bar there is. `1m`, `5m`, `15m`, `1h`: a UTC time (YYYY-MM-DDTHH:MM:SSZ, or a date for 00:00 UTC), inclusive; left out means one day before `end`. `1w`, `1mo`: a date.
   * @returns Decoded response with header metadata.
   */
  async bars(
    id: string,
    options: EquitiesBarsOptions = {},
  ): Promise<models.EquityBars> {
    const query = new URLSearchParams();
    addQuery(query, "adjusted", options.adjusted, "single", false, false);
    addQuery(query, "cursor", options.cursor, "single", false, false);
    addQuery(query, "end", options.end, "single", false, false);
    addQuery(query, "interval", options.interval, "single", false, false);
    addQuery(query, "start", options.start, "single", false, false);
    return this.#transport.request(
      "GET",
      encodePath("/v1/equities/{id}/bars", { id: id }),
      query,
      undefined,
      decoders.decodeEquityBars,
      options.signal,
    );
  }
  /**
   * Price bars of one stock
   * Bars, oldest first, as `1d` (default), `1m`, `5m`, `15m`, `1h`, `1w` or `1mo`: prices as traded, corrected for splits; send adjusted=true for prices also adjusted for dividends. History: everything, for every account. One-minute bars reach back to 2020 and cover at most 5 days a call (400 range_too_large). Today's daily bar appears after the exchange closes. Up to 5,000 bars a page, with `next_cursor`; a cursor that no longer matches the prices is 409 cursor_expired. One call a page.
   * Stability: stable.
   * @param id Listing id: the exchange's four-letter code, a colon and the ticker, for example XNAS:MSFT or XNYS:BRK.B. A bare US ticker such as MSFT also works when it names one US listing; the answer carries the canonical id. Share classes use a dot (BRK.B); BRK-B is accepted.
   * @param options Query parameters, request fields and cancellation signal.
   * @param options.signal Cancels the call and further retries.
   * @param options.adjusted Left out or `false`: prices as traded, corrected for splits. Send `adjusted=true` for prices also adjusted for dividends.
   * @param options.cursor `next_cursor` of the previous page, with the same other parameters. A cursor stops working when the prices behind it changed (a split or dividend): 409 cursor_expired.
   * @param options.end Last bar. `1d`: a date, inclusive; left out means the latest session whose bar is out. `1m`, `5m`, `15m`, `1h`: a UTC time, exclusive; left out means now, or five days after `start`. At most 5 days between `start` and `end` for these (400 range_too_large). `1w`, `1mo`: a date, inclusive.
   * @param options.interval `1d` (one bar per session), `1m` (one-minute bars), `5m`, `15m`, `1h` (built from the one-minute bars, buckets start at the session open), `1w` (Monday to Sunday) or `1mo` (calendar month; both built from the daily bars by the exchange's calendar). A bucket still forming is not shown. `5m`, `15m` and `1h` follow the `1m` rules: 5 days a call, from 2020. `1w` and `1mo` follow the `1d` rules and never carry a `next_cursor`. Anything else is 400 invalid_interval.
   * @param options.start First bar. `1d`: a date (YYYY-MM-DD), inclusive; left out means the oldest bar there is. `1m`, `5m`, `15m`, `1h`: a UTC time (YYYY-MM-DDTHH:MM:SSZ, or a date for 00:00 UTC), inclusive; left out means one day before `end`. `1w`, `1mo`: a date.
   * @returns Items yielded lazily across pages.
   */
  barsIter(
    id: string,
    options: EquitiesBarsOptions = {},
  ): AsyncIterableIterator<models.EquityBar> {
    return iterate(
      async (cursor) => {
        const page = await this.bars(id, { ...options, cursor });
        return { items: page.bars, cursor: page.next_cursor };
      },
      options.cursor,
      this.#transport.signal(options.signal),
    );
  }
  /**
   * Beta, cost of equity, cost of debt and WACC of one stock
   * Beta of one US or Korean stock against a benchmark ETF (weekly returns over two years by default, from prices adjusted for splits and dividends), the risk-free rate (the 10-year point of the country's government yield curve, or yours), the cost of equity (risk-free plus beta times the equity risk premium: yours in `erp`, or by default our own published total premium of the stock's country), the cost of debt (interest expense over average total debt from company filings, or, where that cannot be used, the risk-free rate plus a public table's default spread for the company's interest coverage; before and after tax, with the country's corporate tax rate from a public table unless you send `tax_rate`) and WACC, weighted by market cap and total debt. Every input is in the answer with its value, its basis and its date. Banks and insurers are 422 not_applicable; an input that cannot be worked out correctly is named in 422 inputs_unavailable, never repaired; a number that is shown but needs care comes with a `warnings` entry. One call.
   * Stability: stable.
   * @param id Listing id: the exchange's four-letter code, a colon and the ticker, for example XNAS:MSFT or XNYS:BRK.B. A bare US ticker such as MSFT also works when it names one US listing; the answer carries the canonical id. Share classes use a dot (BRK.B); BRK-B is accepted.
   * @param options Query parameters, request fields and cancellation signal.
   * @param options.signal Cancels the call and further retries.
   * @param options.benchmark Listing id of the market proxy beta is measured against: an ETF, fund or stock priced in the same currency as the stock. Left out, it is ARCX:SPY for a US stock, XKRX:069500 for a Korean one and XTKS:1306 for a Japanese one; any other market needs it.
   * @param options.beta Which beta feeds the cost of equity: `raw` (default) or `adjusted` (0.67 raw plus 0.33). Both are always in the answer.
   * @param options.erp Your equity risk premium, in percent (5 means 5%). Left out, it is our own published total equity risk premium of the stock's country (the answer names its date and basis). Where we publish none, without it the answer is 400 erp_required. Above 0 and at most 25.
   * @param options.frequency Return interval: `weekly` (default; the last common trading day of each ISO week) or `monthly`.
   * @param options.period Period of interest expense: the last 12 months (`ttm`, default) or the latest full fiscal year (`annual`). Korea and Japan have annual figures only, so `annual` is what they get.
   * @param options.risk_free Your own risk-free rate, in percent. Left out, it is the 10-year point of the country's government yield curve. Needed where we have no curve (Korea): without it the answer is 422 risk_free_unavailable.
   * @param options.tax_rate Your own tax rate for the debt shield, in percent. Left out, it is the corporate tax rate of the stock's country from Damodaran's public table (PwC rates). Between 0 and 60.
   * @param options.window How far back the returns reach: `2y` (default) or `5y`.
   * @returns Decoded response with header metadata.
   */
  async costOfCapital(
    id: string,
    options: EquitiesCostOfCapitalOptions = {},
  ): Promise<models.EquityCostOfCapital> {
    const query = new URLSearchParams();
    addQuery(query, "benchmark", options.benchmark, "single", false, false);
    addQuery(query, "beta", options.beta, "single", false, false);
    addQuery(query, "erp", options.erp, "single", false, false);
    addQuery(query, "frequency", options.frequency, "single", false, false);
    addQuery(query, "period", options.period, "single", false, false);
    addQuery(query, "risk_free", options.risk_free, "single", false, false);
    addQuery(query, "tax_rate", options.tax_rate, "single", false, false);
    addQuery(query, "window", options.window, "single", false, false);
    return this.#transport.request(
      "GET",
      encodePath("/v1/equities/{id}/cost-of-capital", { id: id }),
      query,
      undefined,
      decoders.decodeEquityCostOfCapital,
      options.signal,
    );
  }
  /**
   * Dividends of one stock
   * Cash dividends of one listing, newest ex-date first, paged. The list may include announced future rows. US common stocks add the declaration date and the type (regular or special) where the company's 8-K states them. Every account gets the full history. Upcoming rows are never cut. Each request counts one call. An unknown id is 404 not_found; a market without data yet is 404 not_covered.
   * Stability: stable.
   * @param id Listing id: the exchange's four-letter code, a colon and the ticker, for example XNAS:MSFT or XNYS:BRK.B. A bare US ticker such as MSFT also works when it names one US listing; the answer carries the canonical id. Share classes use a dot (BRK.B); BRK-B is accepted.
   * @param options Query parameters, request fields and cancellation signal.
   * @param options.signal Cancels the call and further retries.
   * @param options.cursor Wire parameter.
   * @returns Decoded response with header metadata.
   */
  async dividends(
    id: string,
    options: EquitiesDividendsOptions = {},
  ): Promise<models.EquityDividends> {
    const query = new URLSearchParams();
    addQuery(query, "cursor", options.cursor, "single", false, false);
    return this.#transport.request(
      "GET",
      encodePath("/v1/equities/{id}/dividends", { id: id }),
      query,
      undefined,
      decoders.decodeEquityDividends,
      options.signal,
    );
  }
  /**
   * Dividends of one stock
   * Cash dividends of one listing, newest ex-date first, paged. The list may include announced future rows. US common stocks add the declaration date and the type (regular or special) where the company's 8-K states them. Every account gets the full history. Upcoming rows are never cut. Each request counts one call. An unknown id is 404 not_found; a market without data yet is 404 not_covered.
   * Stability: stable.
   * @param id Listing id: the exchange's four-letter code, a colon and the ticker, for example XNAS:MSFT or XNYS:BRK.B. A bare US ticker such as MSFT also works when it names one US listing; the answer carries the canonical id. Share classes use a dot (BRK.B); BRK-B is accepted.
   * @param options Query parameters, request fields and cancellation signal.
   * @param options.signal Cancels the call and further retries.
   * @param options.cursor Wire parameter.
   * @returns Items yielded lazily across pages.
   */
  dividendsIter(
    id: string,
    options: EquitiesDividendsOptions = {},
  ): AsyncIterableIterator<models.EquityDividend> {
    return iterate(
      async (cursor) => {
        const page = await this.dividends(id, { ...options, cursor });
        return { items: page.dividends, cursor: page.next_cursor };
      },
      options.cursor,
      this.#transport.signal(options.signal),
    );
  }
  /**
   * Earnings of one stock
   * Past earnings reports of one listing (dated today or earlier at the exchange), with estimate, actual and surprise, newest first, paged. Upcoming report dates are not included yet. `surprise_percent` is in percent. `eps_actual` is on the market data basis and can differ from the filings EPS in the valuation. `filing_id` names the annual or quarterly report that covers a past report when we hold it. Every account gets the full history. Each request counts one call. An unknown id is 404 not_found; a market without data yet is 404 not_covered.
   * Stability: stable.
   * @param id Listing id: the exchange's four-letter code, a colon and the ticker, for example XNAS:MSFT or XNYS:BRK.B. A bare US ticker such as MSFT also works when it names one US listing; the answer carries the canonical id. Share classes use a dot (BRK.B); BRK-B is accepted.
   * @param options Query parameters, request fields and cancellation signal.
   * @param options.signal Cancels the call and further retries.
   * @param options.cursor Wire parameter.
   * @returns Decoded response with header metadata.
   */
  async earnings(
    id: string,
    options: EquitiesEarningsOptions = {},
  ): Promise<models.EquityEarnings> {
    const query = new URLSearchParams();
    addQuery(query, "cursor", options.cursor, "single", false, false);
    return this.#transport.request(
      "GET",
      encodePath("/v1/equities/{id}/earnings", { id: id }),
      query,
      undefined,
      decoders.decodeEquityEarnings,
      options.signal,
    );
  }
  /**
   * Earnings of one stock
   * Past earnings reports of one listing (dated today or earlier at the exchange), with estimate, actual and surprise, newest first, paged. Upcoming report dates are not included yet. `surprise_percent` is in percent. `eps_actual` is on the market data basis and can differ from the filings EPS in the valuation. `filing_id` names the annual or quarterly report that covers a past report when we hold it. Every account gets the full history. Each request counts one call. An unknown id is 404 not_found; a market without data yet is 404 not_covered.
   * Stability: stable.
   * @param id Listing id: the exchange's four-letter code, a colon and the ticker, for example XNAS:MSFT or XNYS:BRK.B. A bare US ticker such as MSFT also works when it names one US listing; the answer carries the canonical id. Share classes use a dot (BRK.B); BRK-B is accepted.
   * @param options Query parameters, request fields and cancellation signal.
   * @param options.signal Cancels the call and further retries.
   * @param options.cursor Wire parameter.
   * @returns Items yielded lazily across pages.
   */
  earningsIter(
    id: string,
    options: EquitiesEarningsOptions = {},
  ): AsyncIterableIterator<models.EquityEarning> {
    return iterate(
      async (cursor) => {
        const page = await this.earnings(id, { ...options, cursor });
        return { items: page.earnings, cursor: page.next_cursor };
      },
      options.cursor,
      this.#transport.signal(options.signal),
    );
  }
  /**
   * Top US stock movers
   * The top 25 US stocks and ETFs by `direction`: `gainers`, `losers` or `active` (most traded by value among the day's biggest gainers and losers, not the whole market). Only ordinary shares and ETFs priced at $1 or more, with at least 100,000 shares and $1 million traded today; ranked by us and cached for 10 minutes. `change_percent` is in percent. `market` is `us` for now; another market is 404 not_covered, an unknown `direction` is 400 invalid_query. One call.
   * Stability: stable.
   * @param options Query parameters, request fields and cancellation signal.
   * @param options.signal Cancels the call and further retries.
   * @param options.direction `gainers` (biggest rise), `losers` (biggest fall) or `active` (most traded by value among the day's biggest gainers and losers, not the whole market). Anything else is 400 invalid_query.
   * @param options.market Market to rank. Only `us` for now; another market is 404 not_covered.
   * @returns Decoded response with header metadata.
   */
  async movers(
    options: EquitiesMoversOptions = {},
  ): Promise<models.EquityMovers> {
    const query = new URLSearchParams();
    addQuery(query, "direction", options.direction, "single", false, false);
    addQuery(query, "market", options.market, "single", false, false);
    return this.#transport.request(
      "GET",
      encodePath("/v1/equities/movers", {}),
      query,
      undefined,
      decoders.decodeEquityMovers,
      options.signal,
    );
  }
  /**
   * Latest price of one stock
   * Latest price of one listing. `change_percent` is in percent. An unknown id is 404 not_found; a market without prices yet is 404 not_covered.
   * Stability: stable.
   * @param id Listing id: the exchange's four-letter code, a colon and the ticker, for example XNAS:MSFT or XNYS:BRK.B. A bare US ticker such as MSFT also works when it names one US listing; the answer carries the canonical id. Share classes use a dot (BRK.B); BRK-B is accepted.
   * @param options Query parameters, request fields and cancellation signal.
   * @param options.signal Cancels the call and further retries.
   * @returns Decoded response with header metadata.
   */
  async price(
    id: string,
    options: RequestOptions = {},
  ): Promise<models.EquityPrice> {
    const query = new URLSearchParams();
    return this.#transport.request(
      "GET",
      encodePath("/v1/equities/{id}/price", { id: id }),
      query,
      undefined,
      decoders.decodeEquityPrice,
      options.signal,
    );
  }
  /**
   * Latest prices for up to 50 stocks
   * Latest price of each listed id. One call is counted for each id that returns a price, taken in one step: if your balance cannot pay for the ids that resolved, the whole request is refused with 402 insufficient_credits. Ids that return no price are listed in `errors` and cost nothing. `change_percent` is in percent.
   * Stability: stable.
   * @param options Query parameters, request fields and cancellation signal.
   * @param options.signal Cancels the call and further retries.
   * @param options.ids Comma-separated listing ids, at most 50 after duplicates are removed. Each id follows the same rules as the single-price route. One call is counted for each id that returns a price.
   * @returns Decoded response with header metadata.
   */
  async prices(options: EquitiesPricesOptions): Promise<models.EquityPrices> {
    const query = new URLSearchParams();
    addQuery(query, "ids", options.ids, "single", true, false);
    return this.#transport.request(
      "GET",
      encodePath("/v1/equities/prices", {}),
      query,
      undefined,
      decoders.decodeEquityPrices,
      options.signal,
    );
  }
  /**
   * Profile of one stock
   * The listing (symbol, name, type, exchange, country, currency), the company's sector and website, where known, and `company_id` when the listing matches a company in our filings. Open to every account. Japan listings carry only name, exchange, country, currency and `company_id`. Fields that are not known are left out.
   * Stability: stable.
   * @param id Listing id: the exchange's four-letter code, a colon and the ticker, for example XNAS:MSFT or XNYS:BRK.B. A bare US ticker such as MSFT also works when it names one US listing; the answer carries the canonical id. Share classes use a dot (BRK.B); BRK-B is accepted.
   * @param options Query parameters, request fields and cancellation signal.
   * @param options.signal Cancels the call and further retries.
   * @returns Decoded response with header metadata.
   */
  async profile(
    id: string,
    options: RequestOptions = {},
  ): Promise<models.EquityProfile> {
    const query = new URLSearchParams();
    return this.#transport.request(
      "GET",
      encodePath("/v1/equities/{id}", { id: id }),
      query,
      undefined,
      decoders.decodeEquityProfile,
      options.signal,
    );
  }
  /**
   * Latest short interest of one stock
   * FINRA's latest short interest of one US listing: shares sold short at the newest settlement date, the figure before it, the change in percent, FINRA's average daily volume and days to cover (null when the volume is 0, where FINRA writes a placeholder). Published twice a month, about two weeks after the settlement date. Every answer names FINRA as the source. A listing outside the US, or one FINRA has no row for, is 404 not_covered. One call.
   * Stability: stable.
   * @param id Listing id: the exchange's four-letter code, a colon and the ticker, for example XNAS:MSFT or XNYS:BRK.B. A bare US ticker such as MSFT also works when it names one US listing; the answer carries the canonical id. Share classes use a dot (BRK.B); BRK-B is accepted.
   * @param options Query parameters, request fields and cancellation signal.
   * @param options.signal Cancels the call and further retries.
   * @returns Decoded response with header metadata.
   */
  async shortInterest(
    id: string,
    options: RequestOptions = {},
  ): Promise<models.EquityShortInterest> {
    const query = new URLSearchParams();
    return this.#transport.request(
      "GET",
      encodePath("/v1/equities/{id}/short-interest", { id: id }),
      query,
      undefined,
      decoders.decodeEquityShortInterest,
      options.signal,
    );
  }
  /**
   * Short interest history of one stock
   * FINRA's short interest of one US listing at each settlement date (the 15th and the last day of a month, moved back to a business day), newest first: shares sold short, the figure before it, the change in percent, FINRA's average daily volume and days to cover (null when the volume is 0). Every answer names FINRA as the source. Figures come out about two weeks after the settlement date. `dataset` chooses what is returned: `short_interest` (default), `short_volume` (FINRA's daily short sale volume of trades reported to its trade reporting facilities, the TRFs and the ORF, not exchange volume; from 2023-01-01) or `fails_to_deliver` (the SEC's fails to deliver by settlement day). `start` and `end` limit the dates; up to 500 dates a page, with `next_cursor`. A listing outside the US, or one FINRA has no row for, is 404 not_covered. One call a page, whatever the dataset.
   * Stability: stable.
   * @param id Listing id: the exchange's four-letter code, a colon and the ticker, for example XNAS:MSFT or XNYS:BRK.B. A bare US ticker such as MSFT also works when it names one US listing; the answer carries the canonical id. Share classes use a dot (BRK.B); BRK-B is accepted.
   * @param options Query parameters, request fields and cancellation signal.
   * @param options.signal Cancels the call and further retries.
   * @param options.cursor The `next_cursor` of the last page.
   * @param options.dataset `short_interest` (default), `short_volume` (FINRA daily short sale volume of trades reported to its trade reporting facilities, not exchange volume) or `fails_to_deliver` (SEC).
   * @param options.end Last date, YYYY-MM-DD (inclusive).
   * @param options.limit Dates a page, newest first.
   * @param options.start First date, YYYY-MM-DD (inclusive).
   * @returns Decoded response with header metadata.
   */
  async shortInterestHistory(
    id: string,
    options: EquitiesShortInterestHistoryOptions = {},
  ): Promise<models.EquityShortHistory> {
    const query = new URLSearchParams();
    addQuery(query, "cursor", options.cursor, "single", false, false);
    addQuery(query, "dataset", options.dataset, "single", false, false);
    addQuery(query, "end", options.end, "single", false, false);
    addQuery(query, "limit", options.limit, "single", false, false);
    addQuery(query, "start", options.start, "single", false, false);
    return this.#transport.request(
      "GET",
      encodePath("/v1/equities/{id}/short-interest/history", { id: id }),
      query,
      undefined,
      decoders.decodeEquityShortHistory,
      options.signal,
    );
  }
  /**
   * Splits of one stock
   * Share splits of one listing, newest first. Every account gets the full history. Upcoming rows are never cut. Each request counts one call. An unknown id is 404 not_found; a market without data yet is 404 not_covered.
   * Stability: stable.
   * @param id Listing id: the exchange's four-letter code, a colon and the ticker, for example XNAS:MSFT or XNYS:BRK.B. A bare US ticker such as MSFT also works when it names one US listing; the answer carries the canonical id. Share classes use a dot (BRK.B); BRK-B is accepted.
   * @param options Query parameters, request fields and cancellation signal.
   * @param options.signal Cancels the call and further retries.
   * @returns Decoded response with header metadata.
   */
  async splits(
    id: string,
    options: RequestOptions = {},
  ): Promise<models.EquitySplits> {
    const query = new URLSearchParams();
    return this.#transport.request(
      "GET",
      encodePath("/v1/equities/{id}/splits", { id: id }),
      query,
      undefined,
      decoders.decodeEquitySplits,
      options.signal,
    );
  }
  /**
   * Technical indicators of one stock
   * One technical indicator of one stock, worked out from its split- and dividend-adjusted daily bars: `sma`, `ema`, `wma`, `rsi`, `macd`, `bbands`, `atr`, `stochastic`, `adx`, `dmi`, `cci`, `sar` or `stochrsi` (EODHD's names and field names). Every value is worked out from the listing's first bar with the TA-Lib method, so it does not depend on `start`; `start` and `end` only choose the dates returned. Defaults are the usual ones (RSI 14, SMA 50, MACD 12/26/9). Oldest date first, up to 5,000 rows a page with `next_cursor`; a cursor that no longer matches the prices is 409 cursor_expired. A listing with too few bars is 404 not_covered. One call a page.
   * Stability: stable.
   * @param id Listing id: the exchange's four-letter code, a colon and the ticker, for example XNAS:MSFT or XNYS:BRK.B. A bare US ticker such as MSFT also works when it names one US listing; the answer carries the canonical id. Share classes use a dot (BRK.B); BRK-B is accepted.
   * @param options Query parameters, request fields and cancellation signal.
   * @param options.signal Cancels the call and further retries.
   * @param options.acceleration `sar` acceleration factor, 0.001 to 1 (up to 4 decimals), default 0.02.
   * @param options.cursor The `next_cursor` of the previous page.
   * @param options.end Last date to return (inclusive).
   * @param options.fast_dperiod `stochrsi` %D average, 2 to 400, default 3.
   * @param options.fast_kperiod `stochastic` fast %K window, or `stochrsi` RSI period and %K window, 2 to 400, default 14.
   * @param options.fast_period `macd` fast EMA, 2 to 400, default 12. Less than `slow_period`.
   * @param options.function `sma`, `ema`, `wma`, `rsi`, `macd`, `bbands`, `atr`, `stochastic`, `adx`, `dmi`, `cci`, `sar` or `stochrsi`. Each is worked out from the listing's first bar, so a value does not change with `start`.
   * @param options.maximum `sar` largest acceleration factor, 0.001 to 1, default 0.2. At least `acceleration`.
   * @param options.period Bars in the window, 2 to 400, for `sma`, `ema`, `wma`, `rsi`, `bbands`, `atr`, `adx`, `dmi` and `cci`. Defaults: 50 for `sma`, `ema` and `wma`, 14 for `rsi`, `atr`, `adx` and `dmi`, 20 for `bbands` and `cci`.
   * @param options.signal_period `macd` signal EMA, 2 to 400, default 9.
   * @param options.slow_dperiod `stochastic` %D average, 2 to 400, default 3.
   * @param options.slow_kperiod `stochastic` slow %K average, 2 to 400, default 3.
   * @param options.slow_period `macd` slow EMA, 2 to 400, default 26.
   * @param options.start First date to return (inclusive). The calculation starts at the first bar.
   * @returns Decoded response with header metadata.
   */
  async technicals(
    id: string,
    options: EquitiesTechnicalsOptions,
  ): Promise<models.EquityTechnicals> {
    const query = new URLSearchParams();
    addQuery(
      query,
      "acceleration",
      options.acceleration,
      "single",
      false,
      false,
    );
    addQuery(query, "cursor", options.cursor, "single", false, false);
    addQuery(query, "end", options.end, "single", false, false);
    addQuery(
      query,
      "fast_dperiod",
      options.fast_dperiod,
      "single",
      false,
      false,
    );
    addQuery(
      query,
      "fast_kperiod",
      options.fast_kperiod,
      "single",
      false,
      false,
    );
    addQuery(query, "fast_period", options.fast_period, "single", false, false);
    addQuery(query, "function", options.function, "single", true, false);
    addQuery(query, "maximum", options.maximum, "single", false, false);
    addQuery(query, "period", options.period, "single", false, false);
    addQuery(
      query,
      "signal_period",
      options.signal_period,
      "single",
      false,
      false,
    );
    addQuery(
      query,
      "slow_dperiod",
      options.slow_dperiod,
      "single",
      false,
      false,
    );
    addQuery(
      query,
      "slow_kperiod",
      options.slow_kperiod,
      "single",
      false,
      false,
    );
    addQuery(query, "slow_period", options.slow_period, "single", false, false);
    addQuery(query, "start", options.start, "single", false, false);
    return this.#transport.request(
      "GET",
      encodePath("/v1/equities/{id}/technicals", { id: id }),
      query,
      undefined,
      decoders.decodeEquityTechnicals,
      options.signal,
    );
  }
  /**
   * Technical indicators of one stock
   * One technical indicator of one stock, worked out from its split- and dividend-adjusted daily bars: `sma`, `ema`, `wma`, `rsi`, `macd`, `bbands`, `atr`, `stochastic`, `adx`, `dmi`, `cci`, `sar` or `stochrsi` (EODHD's names and field names). Every value is worked out from the listing's first bar with the TA-Lib method, so it does not depend on `start`; `start` and `end` only choose the dates returned. Defaults are the usual ones (RSI 14, SMA 50, MACD 12/26/9). Oldest date first, up to 5,000 rows a page with `next_cursor`; a cursor that no longer matches the prices is 409 cursor_expired. A listing with too few bars is 404 not_covered. One call a page.
   * Stability: stable.
   * @param id Listing id: the exchange's four-letter code, a colon and the ticker, for example XNAS:MSFT or XNYS:BRK.B. A bare US ticker such as MSFT also works when it names one US listing; the answer carries the canonical id. Share classes use a dot (BRK.B); BRK-B is accepted.
   * @param options Query parameters, request fields and cancellation signal.
   * @param options.signal Cancels the call and further retries.
   * @param options.acceleration `sar` acceleration factor, 0.001 to 1 (up to 4 decimals), default 0.02.
   * @param options.cursor The `next_cursor` of the previous page.
   * @param options.end Last date to return (inclusive).
   * @param options.fast_dperiod `stochrsi` %D average, 2 to 400, default 3.
   * @param options.fast_kperiod `stochastic` fast %K window, or `stochrsi` RSI period and %K window, 2 to 400, default 14.
   * @param options.fast_period `macd` fast EMA, 2 to 400, default 12. Less than `slow_period`.
   * @param options.function `sma`, `ema`, `wma`, `rsi`, `macd`, `bbands`, `atr`, `stochastic`, `adx`, `dmi`, `cci`, `sar` or `stochrsi`. Each is worked out from the listing's first bar, so a value does not change with `start`.
   * @param options.maximum `sar` largest acceleration factor, 0.001 to 1, default 0.2. At least `acceleration`.
   * @param options.period Bars in the window, 2 to 400, for `sma`, `ema`, `wma`, `rsi`, `bbands`, `atr`, `adx`, `dmi` and `cci`. Defaults: 50 for `sma`, `ema` and `wma`, 14 for `rsi`, `atr`, `adx` and `dmi`, 20 for `bbands` and `cci`.
   * @param options.signal_period `macd` signal EMA, 2 to 400, default 9.
   * @param options.slow_dperiod `stochastic` %D average, 2 to 400, default 3.
   * @param options.slow_kperiod `stochastic` slow %K average, 2 to 400, default 3.
   * @param options.slow_period `macd` slow EMA, 2 to 400, default 26.
   * @param options.start First date to return (inclusive). The calculation starts at the first bar.
   * @returns Items yielded lazily across pages.
   */
  technicalsIter(
    id: string,
    options: EquitiesTechnicalsOptions,
  ): AsyncIterableIterator<models.TechnicalValue> {
    return iterate(
      async (cursor) => {
        const page = await this.technicals(id, { ...options, cursor });
        return { items: page.values, cursor: page.next_cursor };
      },
      options.cursor,
      this.#transport.signal(options.signal),
    );
  }
  /**
   * Market cap, P/E, P/S, P/B and dividend yield of one stock
   * Market cap (latest price times shares outstanding), P/E (latest price over trailing 12-month diluted EPS from company filings, GAAP or IFRS as reported), P/S (market cap over trailing 12-month revenue), P/B (market cap over total equity of the latest balance sheet) and dividend yield (trailing 12-month dividends per share over the price, in percent) of one US or Korean listing, with the inputs and the dates they are as of. Korea has P/E only for now; market cap, P/S, P/B and yield come with share counts and dividends. A figure that cannot be worked out correctly is left out, never sent as 0: market cap after a split since the share count, for several share classes whose cover page gives no count for each, and for a depositary receipt or foreign filer; P/E when EPS is negative or under 0.01, reported in another currency, or for a depositary receipt. Another class of a company, such as a preferred line, has no figures of its own and shows none. A listing outside the US and Korea, or without a clean company match, is 404 not_covered. One call.
   * Stability: stable.
   * @param id Listing id: the exchange's four-letter code, a colon and the ticker, for example XNAS:MSFT or XNYS:BRK.B. A bare US ticker such as MSFT also works when it names one US listing; the answer carries the canonical id. Share classes use a dot (BRK.B); BRK-B is accepted.
   * @param options Query parameters, request fields and cancellation signal.
   * @param options.signal Cancels the call and further retries.
   * @returns Decoded response with header metadata.
   */
  async valuation(
    id: string,
    options: RequestOptions = {},
  ): Promise<models.EquityValuation> {
    const query = new URLSearchParams();
    return this.#transport.request(
      "GET",
      encodePath("/v1/equities/{id}/valuation", { id: id }),
      query,
      undefined,
      decoders.decodeEquityValuation,
      options.signal,
    );
  }
  /**
   * Valuation history of one stock
   * Market cap, P/E, P/S, P/B and dividend yield at every fiscal period end (quarter or year end) of one US or Korean listing, oldest first. Each point is the closing price on or just before that day, adjusted for splits only, and the figures filed for that period (trailing 12-month EPS, revenue and dividends, total equity, the nearest share count), so a later restatement is in it. A figure that cannot be worked out is left out, never sent as 0, by the same rules as the valuation. History: everything, for every account. A listing outside the US and Korea, or without a clean company match, is 404 not_covered. One call.
   * Stability: stable.
   * @param id Listing id: the exchange's four-letter code, a colon and the ticker, for example XNAS:MSFT or XNYS:BRK.B. A bare US ticker such as MSFT also works when it names one US listing; the answer carries the canonical id. Share classes use a dot (BRK.B); BRK-B is accepted.
   * @param options Query parameters, request fields and cancellation signal.
   * @param options.signal Cancels the call and further retries.
   * @returns Decoded response with header metadata.
   */
  async valuationHistory(
    id: string,
    options: RequestOptions = {},
  ): Promise<models.EquityValuationHistory> {
    const query = new URLSearchParams();
    return this.#transport.request(
      "GET",
      encodePath("/v1/equities/{id}/valuation/history", { id: id }),
      query,
      undefined,
      decoders.decodeEquityValuationHistory,
      options.signal,
    );
  }
  /**
   * Stocks and ETFs listed on one exchange
   * Every stock and ETF we list on one exchange, by its four-letter code `mic` (for example XIDX): id, ticker, name, type, currency, exchange, country, and ISIN, FIGI and CIK where known, in the order of the ids. Optional `type`. `status` `delisted` lists the names that left the exchange instead; they carry an ISIN only where our symbol list gave one, and no FIGI or CIK. Up to 1,000 a page, with `next_cursor`. Read from our own symbol list. Nothing to list is 404 not_found. One call a page.
   * Stability: stable.
   * @param options Query parameters, request fields and cancellation signal.
   * @param options.signal Cancels the call and further retries.
   * @param options.cursor `next_cursor` of the previous page, with the same other parameters.
   * @param options.mic The exchange's four-letter code, any case (for example XIDX).
   * @param options.status `delisted` lists the names that left the exchange (recorded from 27 October 2026) in place of those listed now. A delisted name carries an ISIN only where our symbol list gave one, and no FIGI or CIK.
   * @param options.type Only this kind of listing.
   * @returns Decoded response with header metadata.
   */
  async listSymbols(
    options: EquitiesListSymbolsOptions,
  ): Promise<models.EquitySymbolList> {
    const query = new URLSearchParams();
    addQuery(query, "cursor", options.cursor, "single", false, false);
    addQuery(query, "mic", options.mic, "single", true, false);
    addQuery(query, "status", options.status, "single", false, false);
    addQuery(query, "type", options.type, "single", false, false);
    return this.#transport.request(
      "GET",
      encodePath("/v1/equities/symbols", {}),
      query,
      undefined,
      decoders.decodeEquitySymbolList,
      options.signal,
    );
  }
  /**
   * Stocks and ETFs listed on one exchange
   * Every stock and ETF we list on one exchange, by its four-letter code `mic` (for example XIDX): id, ticker, name, type, currency, exchange, country, and ISIN, FIGI and CIK where known, in the order of the ids. Optional `type`. `status` `delisted` lists the names that left the exchange instead; they carry an ISIN only where our symbol list gave one, and no FIGI or CIK. Up to 1,000 a page, with `next_cursor`. Read from our own symbol list. Nothing to list is 404 not_found. One call a page.
   * Stability: stable.
   * @param options Query parameters, request fields and cancellation signal.
   * @param options.signal Cancels the call and further retries.
   * @param options.cursor `next_cursor` of the previous page, with the same other parameters.
   * @param options.mic The exchange's four-letter code, any case (for example XIDX).
   * @param options.status `delisted` lists the names that left the exchange (recorded from 27 October 2026) in place of those listed now. A delisted name carries an ISIN only where our symbol list gave one, and no FIGI or CIK.
   * @param options.type Only this kind of listing.
   * @returns Items yielded lazily across pages.
   */
  listSymbolsIter(
    options: EquitiesListSymbolsOptions,
  ): AsyncIterableIterator<models.ListedSecurity> {
    return iterate(
      async (cursor) => {
        const page = await this.listSymbols({ ...options, cursor });
        return { items: page.symbols, cursor: page.next_cursor };
      },
      options.cursor,
      this.#transport.signal(options.signal),
    );
  }
  /**
   * Search stocks by ticker, name or identifier
   * Listings whose ticker or name starts with `q`, any case: an exact ticker first, then other tickers, then names. Or send `isin`, `figi` or `cik` in place of `q`: every stock carrying that identifier, with its identifiers and `status`; none is 404 not_found. A delisted stock carries an ISIN only where our symbol list gave one and never a FIGI or CIK, so a FIGI or CIK search does not find it. Optional `country` (three letters) and `type` filters. Up to 50 a page, with `next_cursor`. Read from our own symbol list, so it is open to every account and counts one call.
   * Stability: stable.
   * @param options Query parameters, request fields and cancellation signal.
   * @param options.signal Cancels the call and further retries.
   * @param options.cik Every stock of the company with this SEC Central Index Key.
   * @param options.country Only listings in this country, three letters (USA, KOR).
   * @param options.cursor `next_cursor` of the previous page, with the same other parameters.
   * @param options.figi Every stock whose listing, composite or share class FIGI is this one.
   * @param options.isin Every stock with this ISIN, any case, in the order of the ids.
   * @param options.q Start of a ticker or of a company name, any case, at least 2 characters (for example `ms` or `micro`). Order: the exact ticker, other tickers, the start of a name, then the start of a later word of a name; US primary listings first within each. Give exactly one of `q`, `isin`, `figi` and `cik`.
   * @param options.type Only this kind of listing.
   * @returns Decoded response with header metadata.
   */
  async search(
    options: EquitiesSearchOptions = {},
  ): Promise<models.EquitySearchResults> {
    const query = new URLSearchParams();
    addQuery(query, "cik", options.cik, "single", false, false);
    addQuery(query, "country", options.country, "single", false, false);
    addQuery(query, "cursor", options.cursor, "single", false, false);
    addQuery(query, "figi", options.figi, "single", false, false);
    addQuery(query, "isin", options.isin, "single", false, false);
    addQuery(query, "q", options.q, "single", false, false);
    addQuery(query, "type", options.type, "single", false, false);
    return this.#transport.request(
      "GET",
      encodePath("/v1/equities/search", {}),
      query,
      undefined,
      decoders.decodeEquitySearchResults,
      options.signal,
    );
  }
  /**
   * Search stocks by ticker, name or identifier
   * Listings whose ticker or name starts with `q`, any case: an exact ticker first, then other tickers, then names. Or send `isin`, `figi` or `cik` in place of `q`: every stock carrying that identifier, with its identifiers and `status`; none is 404 not_found. A delisted stock carries an ISIN only where our symbol list gave one and never a FIGI or CIK, so a FIGI or CIK search does not find it. Optional `country` (three letters) and `type` filters. Up to 50 a page, with `next_cursor`. Read from our own symbol list, so it is open to every account and counts one call.
   * Stability: stable.
   * @param options Query parameters, request fields and cancellation signal.
   * @param options.signal Cancels the call and further retries.
   * @param options.cik Every stock of the company with this SEC Central Index Key.
   * @param options.country Only listings in this country, three letters (USA, KOR).
   * @param options.cursor `next_cursor` of the previous page, with the same other parameters.
   * @param options.figi Every stock whose listing, composite or share class FIGI is this one.
   * @param options.isin Every stock with this ISIN, any case, in the order of the ids.
   * @param options.q Start of a ticker or of a company name, any case, at least 2 characters (for example `ms` or `micro`). Order: the exact ticker, other tickers, the start of a name, then the start of a later word of a name; US primary listings first within each. Give exactly one of `q`, `isin`, `figi` and `cik`.
   * @param options.type Only this kind of listing.
   * @returns Items yielded lazily across pages.
   */
  searchIter(
    options: EquitiesSearchOptions = {},
  ): AsyncIterableIterator<models.EquitySearchResult> {
    return iterate(
      async (cursor) => {
        const page = await this.search({ ...options, cursor });
        return { items: page.results, cursor: page.next_cursor };
      },
      options.cursor,
      this.#transport.signal(options.signal),
    );
  }
}
export interface EventsListOptions extends RequestOptions {
  countries?: Array<string>;
  cursor?: string;
  limit?: number;
}
export class Events {
  #transport: Transport;
  constructor(transport: Transport) {
    this.#transport = transport;
  }
  /**
   * Get Delivery Event
   * One delivery event by ID.
   * Stability: stable.
   * @param event_id Event ID (UUID).
   * @param options Query parameters, request fields and cancellation signal.
   * @param options.signal Cancels the call and further retries.
   * @returns Decoded response with header metadata.
   */
  async get(
    event_id: string,
    options: RequestOptions = {},
  ): Promise<models.EventDetail> {
    const query = new URLSearchParams();
    return this.#transport.request(
      "GET",
      encodePath("/v1/events/{event_id}", { event_id: event_id }),
      query,
      undefined,
      decoders.decodeEventDetail,
      options.signal,
    );
  }
  /**
   * List Delivery Events
   * A page of delivery events, oldest first. `next_cursor` is null at the head.
   * Stability: stable.
   * @param options Query parameters, request fields and cancellation signal.
   * @param options.signal Cancels the call and further retries.
   * @param options.countries Uppercase three-letter country codes (EMU for the euro area). Omit for all.
   * @param options.cursor Event position to read from: the cursor or next_cursor of an earlier page.
   * @param options.limit Maximum events per page.
   * @returns Decoded response with header metadata.
   */
  async list(options: EventsListOptions = {}): Promise<models.EventsPage> {
    const query = new URLSearchParams();
    addQuery(query, "countries", options.countries, "repeat", false, false);
    addQuery(query, "cursor", options.cursor, "single", false, false);
    addQuery(query, "limit", options.limit, "single", false, false);
    return this.#transport.request(
      "GET",
      encodePath("/v1/events", {}),
      query,
      undefined,
      decoders.decodeEventsPage,
      options.signal,
    );
  }
  /**
   * List Delivery Events
   * A page of delivery events, oldest first. `next_cursor` is null at the head.
   * Stability: stable.
   * @param options Query parameters, request fields and cancellation signal.
   * @param options.signal Cancels the call and further retries.
   * @param options.countries Uppercase three-letter country codes (EMU for the euro area). Omit for all.
   * @param options.cursor Event position to read from: the cursor or next_cursor of an earlier page.
   * @param options.limit Maximum events per page.
   * @returns Items yielded lazily across pages.
   */
  listIter(
    options: EventsListOptions = {},
  ): AsyncIterableIterator<models.DeliveryEvent> {
    return iterate(
      async (cursor) => {
        const page = await this.list({ ...options, cursor });
        return { items: page.events, cursor: page.next_cursor };
      },
      options.cursor,
      this.#transport.signal(options.signal),
    );
  }
}
export interface FilingsCompanyOptions extends RequestOptions {
  as_of?: string;
  lang?: Language;
}
export interface FilingsFinancialsOptions extends RequestOptions {
  as_of?: string;
  basis?: FinancialsBasis;
  fields?: string;
  fiscal_year?: number;
  growth?: boolean;
  period?: FinancialsPeriod;
  segments?: boolean;
  statement?: FinancialStatement;
  version?: FinancialsVersion;
}
export interface FilingsListCompanyFundsOptions extends RequestOptions {
  cursor?: string;
  limit?: number;
  period?: string;
}
export interface FilingsListFundHoldingsOptions extends RequestOptions {
  as_of?: string;
  asset_class?: CompanyFundAssetClass;
  cursor?: string;
  limit?: number;
  period?: string;
}
export interface FilingsScreenCompaniesOptions extends RequestOptions {
  as_of?: string | null;
  basis?: ScreenBasisInfoBasis | null;
  currency?: string | null;
  cursor?: string | null;
  fields?: Array<string> | null;
  filters?: JsonValue | null;
  lang?: Language | null;
  limit?: number | null;
  order?: ScreenInputOrder | null;
  order_by?: string | null;
}
export interface FilingsSearchCompaniesOptions extends RequestOptions {
  as_of?: string;
  country?: string;
  lang?: Language;
  limit?: number;
  q?: string;
  registry?: Registry;
}
export interface FilingsSearchLineItemsOptions extends RequestOptions {
  end_date?: string | null;
  limit?: number | null;
  line_items: Array<string>;
  period?: FinancialsPeriod | null;
  start_date?: string | null;
  tickers: Array<string>;
}
export class Filings {
  #transport: Transport;
  constructor(transport: Transport) {
    this.#transport = transport;
  }
  /**
   * Get financials as reported
   * The financial facts of one filing exactly as the company tagged them, with the filing's own concept names and no standardisation. US filings list every concept in SEC companyfacts (not the dimensional facts, and not the company's own extension concepts, which companyfacts leaves out). Korean filings list every account line DART gives a concept id (`account_id`), labelled with its Korean name. Japanese filings list every numeric element of the filing without a dimension, by its EDINET element id, labelled with its Japanese item name. EU, EEA and UK filings (ESEF) list every numeric fact without a dimension, by its concept name, with no label. Taiwan gives no concept names and is not served (`404 as_reported_unavailable`). Each concept lists the standard items it feeds in `standard_items`, `[]` when none. Values are what was tagged, so a payment is positive and a change in an asset is an increase. `filing_id` combines the company id and the registry's accession number, for example `usa:0000320193:0000320193-25-000079`.
   * Stability: stable.
   * @param filing_id A filing id, such as usa:0000320193:0000320193-25-000079.
   * @param options Query parameters, request fields and cancellation signal.
   * @param options.signal Cancels the call and further retries.
   * @returns Decoded response with header metadata.
   */
  async asReported(
    filing_id: string,
    options: RequestOptions = {},
  ): Promise<models.AsReportedPage> {
    const query = new URLSearchParams();
    return this.#transport.request(
      "GET",
      encodePath("/v1/filings/{filing_id}/financials/as-reported", {
        filing_id: filing_id,
      }),
      query,
      undefined,
      decoders.decodeAsReportedPage,
      options.signal,
    );
  }
  /**
   * Get a company
   * A company's identity, reporting standard, name history, securities and related companies. `id` is the company id search returned, for example `usa:0000320193`; a ticker alias such as `usa:AAPL` is accepted and resolves to it. `fiscal_year_end` is `MMDD`.
   * Stability: stable.
   * @param company_id A company id such as usa:0000789019, or a ticker alias such as usa:MSFT.
   * @param options Query parameters, request fields and cancellation signal.
   * @param options.signal Cancels the call and further retries.
   * @param options.as_of Wire parameter.
   * @param options.lang Wire parameter.
   * @returns Decoded response with header metadata.
   */
  async company(
    company_id: string,
    options: FilingsCompanyOptions = {},
  ): Promise<models.CompanyWithListings> {
    const query = new URLSearchParams();
    addQuery(query, "as_of", options.as_of, "single", false, false);
    addQuery(query, "lang", options.lang, "single", false, false);
    return this.#transport.request(
      "GET",
      encodePath("/v1/companies/{company_id}", { company_id: company_id }),
      query,
      undefined,
      decoders.decodeCompanyWithListings,
      options.signal,
    );
  }
  /**
   * Get financials
   * Standard financial items for a company's fiscal periods, newest first, in the filing's own currency without conversion. Pick items with `fields` or `statement`, the period with `period` and `fiscal_year`, and the figures as first reported or as known on a date with `version` and `as_of`. The rows sit under `annual`, `semiannual` or `quarterly`, according to `period`. `segments=true` adds the company's segments. An annual period shows the figure in its own annual report; a later filing's different figure is listed in the row's `restated`, keyed by item. `fy` is the calendar year in which the fiscal year ends, and a year end on 1 to 7 January counts as the year before.
   * Stability: stable.
   * @param company_id A company id such as usa:0000789019, or a ticker alias such as usa:MSFT.
   * @param options Query parameters, request fields and cancellation signal.
   * @param options.signal Cancels the call and further retries.
   * @param options.as_of Wire parameter.
   * @param options.basis Wire parameter.
   * @param options.fields Wire parameter.
   * @param options.fiscal_year Wire parameter.
   * @param options.growth `true` adds `growth` to each annual, semiannual or quarterly row: the year on year change of each item, computed by Narwhal. `period=ttm` rows carry it without asking.
   * @param options.period Wire parameter.
   * @param options.segments `true` adds `segments`: the revenue, operating income, assets, capex, depreciation, goodwill and long-lived assets that filers break down by segment, product or geography, for the periods in the answer. Labels are the company's own, in the filing's language, and each figure carries its `currency`. A figure is given as filed in the report of its own period (`value`, `filing_id`) and, where a later filing changed it, as `restated` with that filing; `version=first_reported` gives the figures as filed only. A period whose report has not been read for segments is named in `segments_unread`, and its rows come from later filings. A company of a country the breakdown does not cover is 404 `not_covered`.
   * @param options.statement Wire parameter.
   * @param options.version Wire parameter.
   * @returns Decoded response with header metadata.
   */
  async financials(
    company_id: string,
    options: FilingsFinancialsOptions = {},
  ): Promise<models.Financials> {
    const query = new URLSearchParams();
    addQuery(query, "as_of", options.as_of, "single", false, false);
    addQuery(query, "basis", options.basis, "single", false, false);
    addQuery(query, "fields", options.fields, "single", false, false);
    addQuery(query, "fiscal_year", options.fiscal_year, "single", false, false);
    addQuery(query, "growth", options.growth, "single", false, false);
    addQuery(query, "period", options.period, "single", false, false);
    addQuery(query, "segments", options.segments, "single", false, false);
    addQuery(query, "statement", options.statement, "single", false, false);
    addQuery(query, "version", options.version, "single", false, false);
    return this.#transport.request(
      "GET",
      encodePath("/v1/companies/{company_id}/financials", {
        company_id: company_id,
      }),
      query,
      undefined,
      decoders.decodeFinancials,
      options.signal,
    );
  }
  /**
   * List the screener's fields and limits
   * Every field a screen can filter, order and return, with its type, unit and operators, the bases, the currencies and registries the screener holds, and its limits. Free: this route is not charged.
   * Stability: stable.
   * @param options Query parameters, request fields and cancellation signal.
   * @param options.signal Cancels the call and further retries.
   * @returns Decoded response with header metadata.
   */
  async screenFilters(
    options: RequestOptions = {},
  ): Promise<models.ScreenFilters> {
    const query = new URLSearchParams();
    return this.#transport.request(
      "GET",
      encodePath("/v1/companies/screen/filters", {}),
      query,
      undefined,
      decoders.decodeScreenFilters,
      options.signal,
    );
  }
  /**
   * List the funds that hold a company
   * The ETFs and funds that reported a position in a company on Form N-PORT, largest value first. Each row is one position of one fund, from that fund's report.
   * Stability: stable.
   * @param company_id A company id such as usa:0000789019, or a ticker alias such as usa:MSFT.
   * @param options Query parameters, request fields and cancellation signal.
   * @param options.signal Cancels the call and further retries.
   * @param options.cursor Wire parameter.
   * @param options.limit Wire parameter.
   * @param options.period Wire parameter.
   * @returns Decoded response with header metadata.
   */
  async listCompanyFunds(
    company_id: string,
    options: FilingsListCompanyFundsOptions = {},
  ): Promise<models.CompanyFundsPage> {
    const query = new URLSearchParams();
    addQuery(query, "cursor", options.cursor, "single", false, false);
    addQuery(query, "limit", options.limit, "single", false, false);
    addQuery(query, "period", options.period, "single", false, false);
    return this.#transport.request(
      "GET",
      encodePath("/v1/companies/{company_id}/funds", {
        company_id: company_id,
      }),
      query,
      undefined,
      decoders.decodeCompanyFundsPage,
      options.signal,
    );
  }
  /**
   * List the funds that hold a company
   * The ETFs and funds that reported a position in a company on Form N-PORT, largest value first. Each row is one position of one fund, from that fund's report.
   * Stability: stable.
   * @param company_id A company id such as usa:0000789019, or a ticker alias such as usa:MSFT.
   * @param options Query parameters, request fields and cancellation signal.
   * @param options.signal Cancels the call and further retries.
   * @param options.cursor Wire parameter.
   * @param options.limit Wire parameter.
   * @param options.period Wire parameter.
   * @returns Items yielded lazily across pages.
   */
  listCompanyFundsIter(
    company_id: string,
    options: FilingsListCompanyFundsOptions = {},
  ): AsyncIterableIterator<models.CompanyFund> {
    return iterate(
      async (cursor) => {
        const page = await this.listCompanyFunds(company_id, {
          ...options,
          cursor,
        });
        return { items: page.funds, cursor: page.next_cursor };
      },
      options.cursor,
      this.#transport.signal(options.signal),
    );
  }
  /**
   * List what an ETF or fund holds
   * Every holding one ETF or fund reported on Form N-PORT, largest value first, with the fund's totals and its composition by asset class. `fund_id` is a series id, a ticker or a listing id. One report at a time.
   * Stability: stable.
   * @param fund_id Fund id: a series id, a registrant CIK, a fund ticker or a listing id, for example S000002839 or SPY.
   * @param options Query parameters, request fields and cancellation signal.
   * @param options.signal Cancels the call and further retries.
   * @param options.as_of Wire parameter.
   * @param options.asset_class Wire parameter.
   * @param options.cursor Wire parameter.
   * @param options.limit Wire parameter.
   * @param options.period Wire parameter.
   * @returns Decoded response with header metadata.
   */
  async listFundHoldings(
    fund_id: string,
    options: FilingsListFundHoldingsOptions = {},
  ): Promise<models.FundHoldingsPage> {
    const query = new URLSearchParams();
    addQuery(query, "as_of", options.as_of, "single", false, false);
    addQuery(query, "asset_class", options.asset_class, "single", false, false);
    addQuery(query, "cursor", options.cursor, "single", false, false);
    addQuery(query, "limit", options.limit, "single", false, false);
    addQuery(query, "period", options.period, "single", false, false);
    return this.#transport.request(
      "GET",
      encodePath("/v1/funds/{fund_id}/holdings", { fund_id: fund_id }),
      query,
      undefined,
      decoders.decodeFundHoldingsPage,
      options.signal,
    );
  }
  /**
   * List what an ETF or fund holds
   * Every holding one ETF or fund reported on Form N-PORT, largest value first, with the fund's totals and its composition by asset class. `fund_id` is a series id, a ticker or a listing id. One report at a time.
   * Stability: stable.
   * @param fund_id Fund id: a series id, a registrant CIK, a fund ticker or a listing id, for example S000002839 or SPY.
   * @param options Query parameters, request fields and cancellation signal.
   * @param options.signal Cancels the call and further retries.
   * @param options.as_of Wire parameter.
   * @param options.asset_class Wire parameter.
   * @param options.cursor Wire parameter.
   * @param options.limit Wire parameter.
   * @param options.period Wire parameter.
   * @returns Items yielded lazily across pages.
   */
  listFundHoldingsIter(
    fund_id: string,
    options: FilingsListFundHoldingsOptions = {},
  ): AsyncIterableIterator<models.FundHolding> {
    return iterate(
      async (cursor) => {
        const page = await this.listFundHoldings(fund_id, {
          ...options,
          cursor,
        });
        return { items: page.holdings, cursor: page.next_cursor };
      },
      options.cursor,
      this.#transport.signal(options.signal),
    );
  }
  /**
   * Screen companies by their fundamentals
   * Find listed companies by their fundamentals across the filings registries: a list of `filters` on the fields from the filter list, `basis` (`annual` by default, `quarterly` or `ttm`), an optional order and the fields to return. 25 companies a page by default, at most 100. Paged with `next_cursor`. `filed_on` is the date of the company's own annual report that the row's figures come from. Amounts are in the company's own currency; the `_usd` fields convert them. The price depends on the companies returned: one call for every 10, rounded up.
   * Stability: stable.
   * @param options Query parameters, request fields and cancellation signal.
   * @param options.signal Cancels the call and further retries.
   * @param options.as_of Screen the companies as they stood on this day: each company's newest row built from filings made by then, from 2010-01-31 on. Rows are kept for month ends, so a filing shows from the month end after it was made (never earlier). Only companies that are listed today are covered, and a company whose newest figures end more than 18 months before the day is left out. The price fields (`close`, `market_cap`, the price ratios and yields) are not kept and cannot be used with it.
   * @param options.basis Which row of each company to screen: `annual`: The newest fiscal year. Flows cover the year; balances are at its end.; `quarterly`: The newest quarter. Flows cover that quarter alone (a fourth quarter that is not filed on its own is the year minus the first three); balances are at its end. Growth is against the same quarter a year before. A company that files only annually has no quarterly row.; `ttm`: The last four quarters added up (the fiscal year itself for a company that files only annually or whose quarters are not four in a row); balances are at the end of the last quarter. Growth is against the four quarters ending a year before. Price ratios, where offered, use this basis whatever row is asked for.
   * @param options.currency Only companies that report in this currency. Amounts are not converted, so a filter or order on an amount or per-share field needs one currency here or a `currency` `eq` filter.
   * @param options.cursor Wire parameter.
   * @param options.fields Numeric fields to return. Default: the ones filtered or ordered on.
   * @param options.filters Wire parameter.
   * @param options.lang Wire parameter.
   * @param options.limit Wire parameter.
   * @param options.order Wire parameter.
   * @param options.order_by A numeric field. Default: company id.
   * @returns Decoded response with header metadata.
   */
  async screenCompanies(
    options: FilingsScreenCompaniesOptions = {},
  ): Promise<models.ScreenPage> {
    const query = new URLSearchParams();
    return this.#transport.request(
      "POST",
      encodePath("/v1/companies/screen", {}),
      query,
      encodeBody(
        {
          as_of: options.as_of,
          basis: options.basis,
          currency: options.currency,
          cursor: options.cursor,
          fields: options.fields,
          filters: options.filters,
          lang: options.lang,
          limit: options.limit,
          order: options.order,
          order_by: options.order_by,
        },
        [],
        [],
      ),
      decoders.decodeScreenPage,
      options.signal,
    );
  }
  /**
   * Search companies
   * Find companies by name, ticker or code, with optional `country` and `registry` filters. `registry` is where the company files, the regulator or register it reports to; it is the prefix of the company `id`. `country` is where the company is incorporated. The two can differ: a company in the `gbr` registry is not always incorporated in the UK. `as_of` selects the ticker in force on a date. Each company carries `matched`, which says whether `id`, `code`, `name`, `former_code` or `former_name` matched. Without `q` the answer also holds `coverage`, the number of companies loaded per registry.
   * Stability: stable.
   * @param options Query parameters, request fields and cancellation signal.
   * @param options.signal Cancels the call and further retries.
   * @param options.as_of Wire parameter.
   * @param options.country Where the company is incorporated, as a three-letter ISO 3166-1 code. Not the same as `registry`.
   * @param options.lang Wire parameter.
   * @param options.limit Wire parameter.
   * @param options.q Wire parameter.
   * @param options.registry Where the company files its reports, which is the prefix of its id. Not the same as `country`.
   * @returns Decoded response with header metadata.
   */
  async searchCompanies(
    options: FilingsSearchCompaniesOptions = {},
  ): Promise<models.CompanySearchPage> {
    const query = new URLSearchParams();
    addQuery(query, "as_of", options.as_of, "single", false, false);
    addQuery(query, "country", options.country, "single", false, false);
    addQuery(query, "lang", options.lang, "single", false, false);
    addQuery(query, "limit", options.limit, "single", false, false);
    addQuery(query, "q", options.q, "single", false, false);
    addQuery(query, "registry", options.registry, "single", false, false);
    return this.#transport.request(
      "GET",
      encodePath("/v1/companies", {}),
      query,
      undefined,
      decoders.decodeCompanySearchPage,
      options.signal,
    );
  }
  /**
   * Get chosen line items for up to 10 companies
   * Chosen financial line items for up to 10 `tickers` in one request: the periods of each company, newest first. A line item is a standard item or, for a company of the US, Korea, Japan, the EU, the EEA or the UK, the name of any concept its filings report, as `filings_get_as_reported` lists it (Taiwan companies take standard items only). Tickers that match no company are listed in `not_found`. One call for each company found.
   * Stability: stable.
   * @param options Query parameters, request fields and cancellation signal.
   * @param options.signal Cancels the call and further retries.
   * @param options.end_date Only periods ending on or before this day.
   * @param options.limit Periods per company, newest first. Default: 1, or every period in the date range (at most 40) when a date is given.
   * @param options.line_items Standard item names, as `fields` of the financials route, or the name of any concept the company reports, exactly as `filings_get_as_reported` lists it (`PaymentsForProceedsFromOtherInvestingActivities`; companies of the US, Korea, Japan, the EU, the EEA and the UK; Taiwan companies take standard items only). A name that is neither is `unknown_field`. A concept figure is the one the period's own filing gives for that period, in the concept's own unit (named in the row's `units`); it works with `period` annual, semiannual and quarterly, not ttm.
   * @param options.period `ttm` is the last four quarters added up at each quarter end (balance-sheet items are those of the last quarter; a company that files only annually gets its fiscal years). The others are as on the financials route.
   * @param options.start_date Only periods ending on or after this day.
   * @param options.tickers Company ids (usa:0000320193), registry tickers (usa:AAPL, jpn:7203) or bare US tickers (AAPL).
   * @returns Decoded response with header metadata.
   */
  async searchLineItems(
    options: FilingsSearchLineItemsOptions,
  ): Promise<models.LineItemsPage> {
    const query = new URLSearchParams();
    return this.#transport.request(
      "POST",
      encodePath("/v1/companies/line-items", {}),
      query,
      encodeBody(
        {
          end_date: options.end_date,
          limit: options.limit,
          line_items: options.line_items,
          period: options.period,
          start_date: options.start_date,
          tickers: options.tickers,
        },
        ["line_items", "tickers"],
        [],
      ),
      decoders.decodeLineItemsPage,
      options.signal,
    );
  }
}
export interface FundsBarsOptions extends RequestOptions {
  cursor?: string;
  end?: string;
  interval?: MarketBarInterval;
  start?: string;
}
export interface FundsDistributionsOptions extends RequestOptions {
  cursor?: string;
}
export interface FundsPricesOptions extends RequestOptions {
  ids: string;
}
export interface FundsSearchOptions extends RequestOptions {
  country?: string;
  cursor?: string;
  q: string;
  type?: FundType;
}
export class Funds {
  #transport: Transport;
  constructor(transport: Transport) {
    this.#transport = transport;
  }
  /**
   * Price bars of one fund
   * Bars, oldest first, in the stock bar shape, as `1d` (default), `1m`, `5m`, `15m`, `1h`, `1w` or `1mo`. A mutual fund's daily bar is its daily NAV (open, high, low and close are the NAV, no volume); it has no intraday bars (400 invalid_interval). Intraday bars are for ETFs only. History: everything, for every account. Up to 5,000 bars a page, with `next_cursor`; a cursor that no longer matches the prices is 409 cursor_expired. One call a page.
   * Stability: stable.
   * @param id Fund id. An ETF is its listing id: the exchange's four-letter code, a colon and the ticker (ARCX:SPY). A mutual fund is FUND, a colon and its ticker (FUND:VFIAX). A bare US ticker such as SPY also works when it names one US listing; the answer carries the canonical id.
   * @param options Query parameters, request fields and cancellation signal.
   * @param options.signal Cancels the call and further retries.
   * @param options.cursor `next_cursor` of the previous page, with the same other parameters. A cursor stops working when the prices behind it changed (a split or dividend): 409 cursor_expired.
   * @param options.end Last bar. `1d`: a date, inclusive; left out means the latest session whose bar is out. `1m`, `5m`, `15m`, `1h`: a UTC time, exclusive; left out means now, or five days after `start`. At most 5 days between `start` and `end` for these (400 range_too_large). `1w`, `1mo`: a date, inclusive.
   * @param options.interval `1d` (one bar per session; a mutual fund's bar is its daily NAV), `1m`, `5m`, `15m` or `1h` (ETFs only; `5m`, `15m` and `1h` are built from the one-minute bars, buckets start at the session open), `1w` (Monday to Sunday) or `1mo` (calendar month; both built from the daily bars, also for a mutual fund). A bucket still forming is not shown. Anything else is 400 invalid_interval.
   * @param options.start First bar. `1d`: a date (YYYY-MM-DD), inclusive; left out means the oldest bar there is. `1m`, `5m`, `15m`, `1h`: a UTC time (YYYY-MM-DDTHH:MM:SSZ, or a date for 00:00 UTC), inclusive; left out means one day before `end`. `1w`, `1mo`: a date.
   * @returns Decoded response with header metadata.
   */
  async bars(
    id: string,
    options: FundsBarsOptions = {},
  ): Promise<models.EquityBars> {
    const query = new URLSearchParams();
    addQuery(query, "cursor", options.cursor, "single", false, false);
    addQuery(query, "end", options.end, "single", false, false);
    addQuery(query, "interval", options.interval, "single", false, false);
    addQuery(query, "start", options.start, "single", false, false);
    return this.#transport.request(
      "GET",
      encodePath("/v1/funds/{id}/bars", { id: id }),
      query,
      undefined,
      decoders.decodeEquityBars,
      options.signal,
    );
  }
  /**
   * Price bars of one fund
   * Bars, oldest first, in the stock bar shape, as `1d` (default), `1m`, `5m`, `15m`, `1h`, `1w` or `1mo`. A mutual fund's daily bar is its daily NAV (open, high, low and close are the NAV, no volume); it has no intraday bars (400 invalid_interval). Intraday bars are for ETFs only. History: everything, for every account. Up to 5,000 bars a page, with `next_cursor`; a cursor that no longer matches the prices is 409 cursor_expired. One call a page.
   * Stability: stable.
   * @param id Fund id. An ETF is its listing id: the exchange's four-letter code, a colon and the ticker (ARCX:SPY). A mutual fund is FUND, a colon and its ticker (FUND:VFIAX). A bare US ticker such as SPY also works when it names one US listing; the answer carries the canonical id.
   * @param options Query parameters, request fields and cancellation signal.
   * @param options.signal Cancels the call and further retries.
   * @param options.cursor `next_cursor` of the previous page, with the same other parameters. A cursor stops working when the prices behind it changed (a split or dividend): 409 cursor_expired.
   * @param options.end Last bar. `1d`: a date, inclusive; left out means the latest session whose bar is out. `1m`, `5m`, `15m`, `1h`: a UTC time, exclusive; left out means now, or five days after `start`. At most 5 days between `start` and `end` for these (400 range_too_large). `1w`, `1mo`: a date, inclusive.
   * @param options.interval `1d` (one bar per session; a mutual fund's bar is its daily NAV), `1m`, `5m`, `15m` or `1h` (ETFs only; `5m`, `15m` and `1h` are built from the one-minute bars, buckets start at the session open), `1w` (Monday to Sunday) or `1mo` (calendar month; both built from the daily bars, also for a mutual fund). A bucket still forming is not shown. Anything else is 400 invalid_interval.
   * @param options.start First bar. `1d`: a date (YYYY-MM-DD), inclusive; left out means the oldest bar there is. `1m`, `5m`, `15m`, `1h`: a UTC time (YYYY-MM-DDTHH:MM:SSZ, or a date for 00:00 UTC), inclusive; left out means one day before `end`. `1w`, `1mo`: a date.
   * @returns Items yielded lazily across pages.
   */
  barsIter(
    id: string,
    options: FundsBarsOptions = {},
  ): AsyncIterableIterator<models.EquityBar> {
    return iterate(
      async (cursor) => {
        const page = await this.bars(id, { ...options, cursor });
        return { items: page.bars, cursor: page.next_cursor };
      },
      options.cursor,
      this.#transport.signal(options.signal),
    );
  }
  /**
   * Distributions of one fund
   * Distributions of one fund, newest ex-date first, paged. Every account gets the full history. Each request counts one call. An unknown id is 404 not_found.
   * Stability: stable.
   * @param id Fund id. An ETF is its listing id: the exchange's four-letter code, a colon and the ticker (ARCX:SPY). A mutual fund is FUND, a colon and its ticker (FUND:VFIAX). A bare US ticker such as SPY also works when it names one US listing; the answer carries the canonical id.
   * @param options Query parameters, request fields and cancellation signal.
   * @param options.signal Cancels the call and further retries.
   * @param options.cursor Wire parameter.
   * @returns Decoded response with header metadata.
   */
  async distributions(
    id: string,
    options: FundsDistributionsOptions = {},
  ): Promise<models.FundDistributions> {
    const query = new URLSearchParams();
    addQuery(query, "cursor", options.cursor, "single", false, false);
    return this.#transport.request(
      "GET",
      encodePath("/v1/funds/{id}/distributions", { id: id }),
      query,
      undefined,
      decoders.decodeFundDistributions,
      options.signal,
    );
  }
  /**
   * Distributions of one fund
   * Distributions of one fund, newest ex-date first, paged. Every account gets the full history. Each request counts one call. An unknown id is 404 not_found.
   * Stability: stable.
   * @param id Fund id. An ETF is its listing id: the exchange's four-letter code, a colon and the ticker (ARCX:SPY). A mutual fund is FUND, a colon and its ticker (FUND:VFIAX). A bare US ticker such as SPY also works when it names one US listing; the answer carries the canonical id.
   * @param options Query parameters, request fields and cancellation signal.
   * @param options.signal Cancels the call and further retries.
   * @param options.cursor Wire parameter.
   * @returns Items yielded lazily across pages.
   */
  distributionsIter(
    id: string,
    options: FundsDistributionsOptions = {},
  ): AsyncIterableIterator<models.FundDistribution> {
    return iterate(
      async (cursor) => {
        const page = await this.distributions(id, { ...options, cursor });
        return { items: page.distributions, cursor: page.next_cursor };
      },
      options.cursor,
      this.#transport.signal(options.signal),
    );
  }
  /**
   * Latest price of one fund
   * An ETF's last price, in the stock price shape plus `type: etf`, or a mutual fund's latest NAV (`type: mutual_fund`: `nav`, `previous_nav`, `change`, `change_percent` and the NAV's `date`; an end-of-day value, `stale` once it is older than the next business day). `change_percent` is in percent. A stock id is 404 not_found.
   * Stability: stable.
   * @param id Fund id. An ETF is its listing id: the exchange's four-letter code, a colon and the ticker (ARCX:SPY). A mutual fund is FUND, a colon and its ticker (FUND:VFIAX). A bare US ticker such as SPY also works when it names one US listing; the answer carries the canonical id.
   * @param options Query parameters, request fields and cancellation signal.
   * @param options.signal Cancels the call and further retries.
   * @returns Decoded response with header metadata.
   */
  async price(
    id: string,
    options: RequestOptions = {},
  ): Promise<models.FundPrice> {
    const query = new URLSearchParams();
    return this.#transport.request(
      "GET",
      encodePath("/v1/funds/{id}/price", { id: id }),
      query,
      undefined,
      decoders.decodeFundPrice,
      options.signal,
    );
  }
  /**
   * Latest prices for up to 50 funds
   * Latest price of each listed fund: an ETF's last price or a mutual fund's latest NAV. One call is counted for each id that returns a price, taken in one step: if your balance cannot pay for the ids that resolved, the whole request is refused with 402 insufficient_credits. Ids that return no price are listed in `errors` and cost nothing. `change_percent` is in percent.
   * Stability: stable.
   * @param options Query parameters, request fields and cancellation signal.
   * @param options.signal Cancels the call and further retries.
   * @param options.ids Comma-separated fund ids, at most 50 after duplicates are removed. Each id follows the same rules as the single-price route. One call is counted for each id that returns a price.
   * @returns Decoded response with header metadata.
   */
  async prices(options: FundsPricesOptions): Promise<models.FundPrices> {
    const query = new URLSearchParams();
    addQuery(query, "ids", options.ids, "single", true, false);
    return this.#transport.request(
      "GET",
      encodePath("/v1/funds/prices", {}),
      query,
      undefined,
      decoders.decodeFundPrices,
      options.signal,
    );
  }
  /**
   * Profile of one fund
   * The fund's symbol, name, type (`etf` or `mutual_fund`), exchange (ETFs only), country and currency. A US fund also carries what is held for it: `registration` (fund family and kinds), `prospectus` (expense ratio and fees of the share class), `portfolio` (net assets, holdings count, ten largest holdings and weights by asset class, country and sector) and, for an ETF, `performance` (returns over 1 month to 5 years). Each part has its own `as_of` date, and `derived` names the computed fields. Open to every account. A part or field that is not held is left out.
   * Stability: stable.
   * @param id Fund id. An ETF is its listing id: the exchange's four-letter code, a colon and the ticker (ARCX:SPY). A mutual fund is FUND, a colon and its ticker (FUND:VFIAX). A bare US ticker such as SPY also works when it names one US listing; the answer carries the canonical id.
   * @param options Query parameters, request fields and cancellation signal.
   * @param options.signal Cancels the call and further retries.
   * @returns Decoded response with header metadata.
   */
  async profile(
    id: string,
    options: RequestOptions = {},
  ): Promise<models.FundProfile> {
    const query = new URLSearchParams();
    return this.#transport.request(
      "GET",
      encodePath("/v1/funds/{id}", { id: id }),
      query,
      undefined,
      decoders.decodeFundProfile,
      options.signal,
    );
  }
  /**
   * Splits of one fund
   * Share splits of one ETF or mutual fund, newest first; empty when there are none. Every account gets the full history. Each request counts one call. An unknown id is 404 not_found.
   * Stability: stable.
   * @param id Fund id. An ETF is its listing id: the exchange's four-letter code, a colon and the ticker (ARCX:SPY). A mutual fund is FUND, a colon and its ticker (FUND:VFIAX). A bare US ticker such as SPY also works when it names one US listing; the answer carries the canonical id.
   * @param options Query parameters, request fields and cancellation signal.
   * @param options.signal Cancels the call and further retries.
   * @returns Decoded response with header metadata.
   */
  async splits(
    id: string,
    options: RequestOptions = {},
  ): Promise<models.FundSplits> {
    const query = new URLSearchParams();
    return this.#transport.request(
      "GET",
      encodePath("/v1/funds/{id}/splits", { id: id }),
      query,
      undefined,
      decoders.decodeFundSplits,
      options.signal,
    );
  }
  /**
   * Search ETFs and mutual funds by ticker or name
   * Funds whose ticker or name starts with `q`, any case: an exact ticker first, then other tickers, then names. Optional `type` (`etf` or `mutual_fund`) and `country` (three letters) filters. Up to 50 a page, with `next_cursor`. Read from our own symbol list, so it is open to every account and counts one call.
   * Stability: stable.
   * @param options Query parameters, request fields and cancellation signal.
   * @param options.signal Cancels the call and further retries.
   * @param options.country Only funds in this country, three letters (USA).
   * @param options.cursor `next_cursor` of the previous page, with the same other parameters.
   * @param options.q Start of a ticker or of a fund name, any case, at least 2 characters (for example `vf` or `vanguard 500`). Order: the exact ticker, other tickers, the start of a name, then the start of a later word of a name.
   * @param options.type Only ETFs or only mutual funds.
   * @returns Decoded response with header metadata.
   */
  async search(options: FundsSearchOptions): Promise<models.FundSearchResults> {
    const query = new URLSearchParams();
    addQuery(query, "country", options.country, "single", false, false);
    addQuery(query, "cursor", options.cursor, "single", false, false);
    addQuery(query, "q", options.q, "single", true, false);
    addQuery(query, "type", options.type, "single", false, false);
    return this.#transport.request(
      "GET",
      encodePath("/v1/funds/search", {}),
      query,
      undefined,
      decoders.decodeFundSearchResults,
      options.signal,
    );
  }
  /**
   * Search ETFs and mutual funds by ticker or name
   * Funds whose ticker or name starts with `q`, any case: an exact ticker first, then other tickers, then names. Optional `type` (`etf` or `mutual_fund`) and `country` (three letters) filters. Up to 50 a page, with `next_cursor`. Read from our own symbol list, so it is open to every account and counts one call.
   * Stability: stable.
   * @param options Query parameters, request fields and cancellation signal.
   * @param options.signal Cancels the call and further retries.
   * @param options.country Only funds in this country, three letters (USA).
   * @param options.cursor `next_cursor` of the previous page, with the same other parameters.
   * @param options.q Start of a ticker or of a fund name, any case, at least 2 characters (for example `vf` or `vanguard 500`). Order: the exact ticker, other tickers, the start of a name, then the start of a later word of a name.
   * @param options.type Only ETFs or only mutual funds.
   * @returns Items yielded lazily across pages.
   */
  searchIter(
    options: FundsSearchOptions,
  ): AsyncIterableIterator<models.FundSearchResult> {
    return iterate(
      async (cursor) => {
        const page = await this.search({ ...options, cursor });
        return { items: page.results, cursor: page.next_cursor };
      },
      options.cursor,
      this.#transport.signal(options.signal),
    );
  }
}
export interface FxConvertCurrencyOptions extends RequestOptions {
  amount: string | Decimal;
  from: string;
  to: string;
}
export interface FxRateBarsOptions extends RequestOptions {
  acceleration?: string;
  currency: string;
  cursor?: string;
  end: string;
  fast_dperiod?: number;
  fast_kperiod?: number;
  fast_period?: number;
  function?: string;
  interval?: BarInterval;
  limit?: number;
  maximum?: string;
  period?: number;
  signal_period?: number;
  slow_dperiod?: number;
  slow_kperiod?: number;
  slow_period?: number;
  start: string;
}
export interface FxRateHistoryOptions extends RequestOptions {
  currencies: Array<string>;
  cursor?: string;
  end_date: string;
  limit?: number;
  start_date: string;
}
export interface FxRatesOptions extends RequestOptions {
  currencies?: Array<string>;
}
export class Fx {
  #transport: Transport;
  constructor(transport: Transport) {
    this.#transport = transport;
  }
  /**
   * Convert Fx
   * Stability: stable.
   * @param options Query parameters, request fields and cancellation signal.
   * @param options.signal Cancels the call and further retries.
   * @param options.amount Wire parameter.
   * @param options.from Wire parameter.
   * @param options.to Wire parameter.
   * @returns Decoded response with header metadata.
   */
  async convertCurrency(
    options: FxConvertCurrencyOptions,
  ): Promise<models.FxConversion> {
    const query = new URLSearchParams();
    addQuery(query, "amount", options.amount, "single", true, true);
    addQuery(query, "from", options.from, "single", true, false);
    addQuery(query, "to", options.to, "single", true, false);
    return this.#transport.request(
      "GET",
      encodePath("/v1/fx/convert", {}),
      query,
      undefined,
      decoders.decodeFxConversion,
      options.signal,
    );
  }
  /**
   * Get Fx Rate Bars
   * Closed bars for one currency pair, from one minute to one day, with open, high, low and close. A pair with no bars of its own and no USD side (for example EUR/JPY) is computed from the two currencies' bars against USD and has a close only; with no bar in the range it answers `404 not_found`, which is not charged. With `interval` `1d`, `function` adds one technical indicator to each bar, computed by us with the formulas of the stock technicals route. A request may span at most 3 days of 1m bars, 14 days of 5m bars, 60 days of 15m bars; a longer range returns 400. Wider intervals have no cap.
   * Stability: stable.
   * @param base The currency one unit of which is priced, for example `USD` or `EUR`. A pair we cannot serve returns `404 currency_not_supported`.
   * @param options Query parameters, request fields and cancellation signal.
   * @param options.signal Cancels the call and further retries.
   * @param options.acceleration `sar` acceleration factor, 0.001 to 1 (up to 4 decimals), default 0.02.
   * @param options.currency Wire parameter.
   * @param options.cursor Wire parameter.
   * @param options.end Wire parameter.
   * @param options.fast_dperiod `stochrsi` %D average, 2 to 400, default 3.
   * @param options.fast_kperiod `stochastic` fast %K window, or `stochrsi` RSI period and %K window, 2 to 400, default 14.
   * @param options.fast_period `macd` fast EMA, 2 to 400, default 12. Less than `slow_period`.
   * @param options.function Also send one technical indicator with each bar: `sma`, `ema`, `wma`, `rsi`, `macd`, `bbands`, `atr`, `stochastic`, `adx`, `dmi`, `cci`, `sar` or `stochrsi`. Needs `interval` `1d`. Computed by us from every daily bar up to the bar's own, so a value does not change with `start`.
   * @param options.interval Wire parameter.
   * @param options.limit Wire parameter.
   * @param options.maximum `sar` largest acceleration factor, 0.001 to 1, default 0.2. At least `acceleration`.
   * @param options.period Bars in the window, 2 to 400, for `sma`, `ema`, `wma`, `rsi`, `bbands`, `atr`, `adx`, `dmi` and `cci`. Defaults: 50 for `sma`, `ema` and `wma`, 14 for `rsi`, `atr`, `adx` and `dmi`, 20 for `bbands` and `cci`.
   * @param options.signal_period `macd` signal EMA, 2 to 400, default 9.
   * @param options.slow_dperiod `stochastic` %D average, 2 to 400, default 3.
   * @param options.slow_kperiod `stochastic` slow %K average, 2 to 400, default 3.
   * @param options.slow_period `macd` slow EMA, 2 to 400, default 26.
   * @param options.start Wire parameter.
   * @returns Decoded response with header metadata.
   */
  async rateBars(
    base: string,
    options: FxRateBarsOptions,
  ): Promise<models.FxBars> {
    const query = new URLSearchParams();
    addQuery(
      query,
      "acceleration",
      options.acceleration,
      "single",
      false,
      false,
    );
    addQuery(query, "currency", options.currency, "single", true, false);
    addQuery(query, "cursor", options.cursor, "single", false, false);
    addQuery(query, "end", options.end, "single", true, false);
    addQuery(
      query,
      "fast_dperiod",
      options.fast_dperiod,
      "single",
      false,
      false,
    );
    addQuery(
      query,
      "fast_kperiod",
      options.fast_kperiod,
      "single",
      false,
      false,
    );
    addQuery(query, "fast_period", options.fast_period, "single", false, false);
    addQuery(query, "function", options.function, "single", false, false);
    addQuery(query, "interval", options.interval, "single", false, false);
    addQuery(query, "limit", options.limit, "single", false, false);
    addQuery(query, "maximum", options.maximum, "single", false, false);
    addQuery(query, "period", options.period, "single", false, false);
    addQuery(
      query,
      "signal_period",
      options.signal_period,
      "single",
      false,
      false,
    );
    addQuery(
      query,
      "slow_dperiod",
      options.slow_dperiod,
      "single",
      false,
      false,
    );
    addQuery(
      query,
      "slow_kperiod",
      options.slow_kperiod,
      "single",
      false,
      false,
    );
    addQuery(query, "slow_period", options.slow_period, "single", false, false);
    addQuery(query, "start", options.start, "single", true, false);
    return this.#transport.request(
      "GET",
      encodePath("/v1/fx/rates/{base}/bars", { base: base }),
      query,
      undefined,
      decoders.decodeFxBars,
      options.signal,
    );
  }
  /**
   * Get Fx Rate Bars
   * Closed bars for one currency pair, from one minute to one day, with open, high, low and close. A pair with no bars of its own and no USD side (for example EUR/JPY) is computed from the two currencies' bars against USD and has a close only; with no bar in the range it answers `404 not_found`, which is not charged. With `interval` `1d`, `function` adds one technical indicator to each bar, computed by us with the formulas of the stock technicals route. A request may span at most 3 days of 1m bars, 14 days of 5m bars, 60 days of 15m bars; a longer range returns 400. Wider intervals have no cap.
   * Stability: stable.
   * @param base The currency one unit of which is priced, for example `USD` or `EUR`. A pair we cannot serve returns `404 currency_not_supported`.
   * @param options Query parameters, request fields and cancellation signal.
   * @param options.signal Cancels the call and further retries.
   * @param options.acceleration `sar` acceleration factor, 0.001 to 1 (up to 4 decimals), default 0.02.
   * @param options.currency Wire parameter.
   * @param options.cursor Wire parameter.
   * @param options.end Wire parameter.
   * @param options.fast_dperiod `stochrsi` %D average, 2 to 400, default 3.
   * @param options.fast_kperiod `stochastic` fast %K window, or `stochrsi` RSI period and %K window, 2 to 400, default 14.
   * @param options.fast_period `macd` fast EMA, 2 to 400, default 12. Less than `slow_period`.
   * @param options.function Also send one technical indicator with each bar: `sma`, `ema`, `wma`, `rsi`, `macd`, `bbands`, `atr`, `stochastic`, `adx`, `dmi`, `cci`, `sar` or `stochrsi`. Needs `interval` `1d`. Computed by us from every daily bar up to the bar's own, so a value does not change with `start`.
   * @param options.interval Wire parameter.
   * @param options.limit Wire parameter.
   * @param options.maximum `sar` largest acceleration factor, 0.001 to 1, default 0.2. At least `acceleration`.
   * @param options.period Bars in the window, 2 to 400, for `sma`, `ema`, `wma`, `rsi`, `bbands`, `atr`, `adx`, `dmi` and `cci`. Defaults: 50 for `sma`, `ema` and `wma`, 14 for `rsi`, `atr`, `adx` and `dmi`, 20 for `bbands` and `cci`.
   * @param options.signal_period `macd` signal EMA, 2 to 400, default 9.
   * @param options.slow_dperiod `stochastic` %D average, 2 to 400, default 3.
   * @param options.slow_kperiod `stochastic` slow %K average, 2 to 400, default 3.
   * @param options.slow_period `macd` slow EMA, 2 to 400, default 26.
   * @param options.start Wire parameter.
   * @returns Items yielded lazily across pages.
   */
  rateBarsIter(
    base: string,
    options: FxRateBarsOptions,
  ): AsyncIterableIterator<models.FxBar> {
    return iterate(
      async (cursor) => {
        const page = await this.rateBars(base, { ...options, cursor });
        return { items: page.bars, cursor: page.next_cursor };
      },
      options.cursor,
      this.#transport.signal(options.signal),
    );
  }
  /**
   * Get Fx Rate History
   * Stability: stable.
   * @param base Uppercase circulating ISO 4217 currency in the path.
   * @param options Query parameters, request fields and cancellation signal.
   * @param options.signal Cancels the call and further retries.
   * @param options.currencies Wire parameter.
   * @param options.cursor Wire parameter.
   * @param options.end_date Wire parameter.
   * @param options.limit Wire parameter.
   * @param options.start_date Wire parameter.
   * @returns Decoded response with header metadata.
   */
  async rateHistory(
    base: string,
    options: FxRateHistoryOptions,
  ): Promise<models.FxHistory> {
    const query = new URLSearchParams();
    addQuery(
      query,
      "currencies",
      options.currencies,
      "comma_join",
      true,
      false,
    );
    addQuery(query, "cursor", options.cursor, "single", false, false);
    addQuery(query, "end_date", options.end_date, "single", true, false);
    addQuery(query, "limit", options.limit, "single", false, false);
    addQuery(query, "start_date", options.start_date, "single", true, false);
    return this.#transport.request(
      "GET",
      encodePath("/v1/fx/rates/{base}/observations", { base: base }),
      query,
      undefined,
      decoders.decodeFxHistory,
      options.signal,
    );
  }
  /**
   * Get Fx Rate History
   * Stability: stable.
   * @param base Uppercase circulating ISO 4217 currency in the path.
   * @param options Query parameters, request fields and cancellation signal.
   * @param options.signal Cancels the call and further retries.
   * @param options.currencies Wire parameter.
   * @param options.cursor Wire parameter.
   * @param options.end_date Wire parameter.
   * @param options.limit Wire parameter.
   * @param options.start_date Wire parameter.
   * @returns Items yielded lazily across pages.
   */
  rateHistoryIter(
    base: string,
    options: FxRateHistoryOptions,
  ): AsyncIterableIterator<models.FxHistoricalObservation> {
    return iterate(
      async (cursor) => {
        const page = await this.rateHistory(base, { ...options, cursor });
        return { items: page.observations, cursor: page.next_cursor };
      },
      options.cursor,
      this.#transport.signal(options.signal),
    );
  }
  /**
   * Get Fx Rates
   * Stability: stable.
   * @param base Required uppercase circulating ISO 4217 code.
   * @param options Query parameters, request fields and cancellation signal.
   * @param options.signal Cancels the call and further retries.
   * @param options.currencies Wire parameter.
   * @returns Decoded response with header metadata.
   */
  async rates(
    base: string,
    options: FxRatesOptions = {},
  ): Promise<models.FxRates> {
    const query = new URLSearchParams();
    addQuery(
      query,
      "currencies",
      options.currencies,
      "comma_join",
      false,
      false,
    );
    return this.#transport.request(
      "GET",
      encodePath("/v1/fx/rates/{base}", { base: base }),
      query,
      undefined,
      decoders.decodeFxRates,
      options.signal,
    );
  }
  /**
   * List Currencies
   * Stability: stable.
   * @param options Query parameters, request fields and cancellation signal.
   * @param options.signal Cancels the call and further retries.
   * @returns Decoded response with header metadata.
   */
  async listCurrencies(
    options: RequestOptions = {},
  ): Promise<models.CurrencyList> {
    const query = new URLSearchParams();
    return this.#transport.request(
      "GET",
      encodePath("/v1/fx/currencies", {}),
      query,
      undefined,
      decoders.decodeCurrencyList,
      options.signal,
    );
  }
}
export interface PositionsHistoryOptions extends RequestOptions {
  cursor?: string;
  end?: string;
  limit?: number;
  report?: PositionsHistoryReport;
  start?: string;
}
export class Positions {
  #transport: Transport;
  constructor(transport: Transport) {
    this.#transport = transport;
  }
  /**
   * Weekly trader positions of a futures market
   * One market's weeks in one CFTC report, newest first: legacy from 1986, disaggregated and financial from 2006. Each week has every trader category's net position and net change. Up to 1,000 weeks a page, with `next_cursor`. One call a page; a page with no week is free. Source: US Commodity Futures Trading Commission.
   * Stability: stable.
   * @param market A CFTC contract market code from the list, such as 088691, or a commodity or currency id such as XAU, WTI or EUR.
   * @param options Query parameters, request fields and cancellation signal.
   * @param options.signal Cancels the call and further retries.
   * @param options.cursor `next_cursor` of the page before. Send the same filters with it.
   * @param options.end Last report date, YYYY-MM-DD.
   * @param options.limit Weeks in a page, 1 to 1000.
   * @param options.report legacy (every market, from 1986), disaggregated (physical commodities, from 2006) or financial (financial futures, from 2006).
   * @param options.start First report date, YYYY-MM-DD.
   * @returns Decoded response with header metadata.
   */
  async history(
    market: string,
    options: PositionsHistoryOptions = {},
  ): Promise<models.PositionsHistory> {
    const query = new URLSearchParams();
    addQuery(query, "cursor", options.cursor, "single", false, false);
    addQuery(query, "end", options.end, "single", false, false);
    addQuery(query, "limit", options.limit, "single", false, false);
    addQuery(query, "report", options.report, "single", false, false);
    addQuery(query, "start", options.start, "single", false, false);
    return this.#transport.request(
      "GET",
      encodePath("/v1/markets/positions/{market}/history", { market: market }),
      query,
      undefined,
      decoders.decodePositionsHistory,
      options.signal,
    );
  }
  /**
   * Weekly trader positions of a futures market
   * One market's weeks in one CFTC report, newest first: legacy from 1986, disaggregated and financial from 2006. Each week has every trader category's net position and net change. Up to 1,000 weeks a page, with `next_cursor`. One call a page; a page with no week is free. Source: US Commodity Futures Trading Commission.
   * Stability: stable.
   * @param market A CFTC contract market code from the list, such as 088691, or a commodity or currency id such as XAU, WTI or EUR.
   * @param options Query parameters, request fields and cancellation signal.
   * @param options.signal Cancels the call and further retries.
   * @param options.cursor `next_cursor` of the page before. Send the same filters with it.
   * @param options.end Last report date, YYYY-MM-DD.
   * @param options.limit Weeks in a page, 1 to 1000.
   * @param options.report legacy (every market, from 1986), disaggregated (physical commodities, from 2006) or financial (financial futures, from 2006).
   * @param options.start First report date, YYYY-MM-DD.
   * @returns Items yielded lazily across pages.
   */
  historyIter(
    market: string,
    options: PositionsHistoryOptions = {},
  ): AsyncIterableIterator<models.PositionsWeek> {
    return iterate(
      async (cursor) => {
        const page = await this.history(market, { ...options, cursor });
        return { items: page.weeks, cursor: page.next_cursor };
      },
      options.cursor,
      this.#transport.signal(options.signal),
    );
  }
  /**
   * Latest trader positions of a futures market
   * The newest week of each CFTC report that covers the market: open interest and the long, short and spreading contracts of each trader category, with the changes from the week before, and each category's net position (long minus short) with its change from the previous report. Weekly, futures only; positions, no prices. Source: US Commodity Futures Trading Commission.
   * Stability: stable.
   * @param market A CFTC contract market code from the list, such as 088691, or a commodity or currency id such as XAU, WTI or EUR.
   * @param options Query parameters, request fields and cancellation signal.
   * @param options.signal Cancels the call and further retries.
   * @returns Decoded response with header metadata.
   */
  async getMarket(
    market: string,
    options: RequestOptions = {},
  ): Promise<models.PositionsMarket> {
    const query = new URLSearchParams();
    return this.#transport.request(
      "GET",
      encodePath("/v1/markets/positions/{market}", { market: market }),
      query,
      undefined,
      decoders.decodePositionsMarket,
      options.signal,
    );
  }
  /**
   * Futures markets with trader positions
   * Every US futures market in the CFTC's current Commitments of Traders reports, with its code, name, newest week and reports. A market we serve a commodity or currency for carries that id. Positions only, no prices. Source: US Commodity Futures Trading Commission.
   * Stability: stable.
   * @param options Query parameters, request fields and cancellation signal.
   * @param options.signal Cancels the call and further retries.
   * @returns Decoded response with header metadata.
   */
  async listMarkets(
    options: RequestOptions = {},
  ): Promise<models.PositionsMarkets> {
    const query = new URLSearchParams();
    return this.#transport.request(
      "GET",
      encodePath("/v1/markets/positions", {}),
      query,
      undefined,
      decoders.decodePositionsMarkets,
      options.signal,
    );
  }
}
export interface PredictionsBinaryOptions extends RequestOptions {
  at?: string;
}
export interface PredictionsBinaryHistoryOptions extends RequestOptions {
  cursor?: string;
  end: string;
  interval?: string;
  start: string;
}
export interface PredictionsExtremeOptions extends RequestOptions {
  at?: string;
}
export interface PredictionsExtremeHistoryOptions extends RequestOptions {
  cursor?: string;
  end: string;
  interval?: string;
  start: string;
}
export interface PredictionsPolicyPathHistoryOptions extends RequestOptions {
  end: string;
  start: string;
}
export interface PredictionsScalarOptions extends RequestOptions {
  at?: string;
}
export interface PredictionsScalarHistoryOptions extends RequestOptions {
  cursor?: string;
  end: string;
  interval?: string;
  start: string;
}
export interface PredictionsTimingOptions extends RequestOptions {
  at?: string;
}
export interface PredictionsTimingHistoryOptions extends RequestOptions {
  cursor?: string;
  end: string;
  interval?: string;
  start: string;
}
export interface PredictionsListEventsOptions extends RequestOptions {
  cursor?: string;
  from?: string;
  limit?: number;
  release_id?: string;
  shape?: PredictionShape;
  status?: PredictionEventStatus;
  to?: string;
  topic?: string;
}
export interface PredictionsListTopicsOptions extends RequestOptions {
  group?: TopicGroup;
  include_ended?: boolean;
}
export class Predictions {
  #transport: Transport;
  constructor(transport: Transport) {
    this.#transport = transport;
  }
  /**
   * Get the accuracy of one prediction topic
   * One topic read 1 hour, 1 day and 7 days before the close: for a price topic how far the market's median was from the settled value, for a yes or no topic how often the favourite won. Void events are not counted. A figure is null with a reason when fewer than 20 events stand behind it.
   * Stability: stable.
   * @param topic_id Prediction topic id: lowercase words joined by dashes, for example aus-rba.
   * @param options Query parameters, request fields and cancellation signal.
   * @param options.signal Cancels the call and further retries.
   * @returns Decoded response with header metadata.
   */
  async getAccuracy(
    topic_id: string,
    options: RequestOptions = {},
  ): Promise<models.PredictionAccuracy> {
    const query = new URLSearchParams();
    return this.#transport.request(
      "GET",
      encodePath("/v1/predictions/accuracy/{topic_id}", { topic_id: topic_id }),
      query,
      undefined,
      decoders.decodePredictionAccuracy,
      options.signal,
    );
  }
  /**
   * Get Binary Prediction
   * Stability: stable.
   * @param event_id An event id, such as usa-cpi-yoy-2026-09.
   * @param options Query parameters, request fields and cancellation signal.
   * @param options.signal Cancels the call and further retries.
   * @param options.at Wire parameter.
   * @returns Decoded response with header metadata.
   */
  async binary(
    event_id: string,
    options: PredictionsBinaryOptions = {},
  ): Promise<models.BinaryEvent> {
    const query = new URLSearchParams();
    addQuery(query, "at", options.at, "single", false, false);
    return this.#transport.request(
      "GET",
      encodePath("/v1/predictions/binary/{event_id}", { event_id: event_id }),
      query,
      undefined,
      decoders.decodeBinaryEvent,
      options.signal,
    );
  }
  /**
   * Get Binary Prediction History
   * Stability: stable.
   * @param event_id An event id, such as usa-cpi-yoy-2026-09.
   * @param options Query parameters, request fields and cancellation signal.
   * @param options.signal Cancels the call and further retries.
   * @param options.cursor Wire parameter.
   * @param options.end Wire parameter.
   * @param options.interval Wire parameter.
   * @param options.start Wire parameter.
   * @returns Decoded response with header metadata.
   */
  async binaryHistory(
    event_id: string,
    options: PredictionsBinaryHistoryOptions,
  ): Promise<models.PredictionHistory> {
    const query = new URLSearchParams();
    addQuery(query, "cursor", options.cursor, "single", false, false);
    addQuery(query, "end", options.end, "single", true, false);
    addQuery(query, "interval", options.interval, "single", false, false);
    addQuery(query, "start", options.start, "single", true, false);
    return this.#transport.request(
      "GET",
      encodePath("/v1/predictions/binary/{event_id}/history", {
        event_id: event_id,
      }),
      query,
      undefined,
      decoders.decodePredictionHistory,
      options.signal,
    );
  }
  /**
   * Get Binary Prediction History
   * Stability: stable.
   * @param event_id An event id, such as usa-cpi-yoy-2026-09.
   * @param options Query parameters, request fields and cancellation signal.
   * @param options.signal Cancels the call and further retries.
   * @param options.cursor Wire parameter.
   * @param options.end Wire parameter.
   * @param options.interval Wire parameter.
   * @param options.start Wire parameter.
   * @returns Items yielded lazily across pages.
   */
  binaryHistoryIter(
    event_id: string,
    options: PredictionsBinaryHistoryOptions,
  ): AsyncIterableIterator<models.PredictionSeries> {
    return iterate(
      async (cursor) => {
        const page = await this.binaryHistory(event_id, { ...options, cursor });
        return { items: page.series, cursor: page.next_cursor };
      },
      options.cursor,
      this.#transport.signal(options.signal),
    );
  }
  /**
   * Get Extreme Prediction
   * Stability: stable.
   * @param event_id An event id, such as usa-cpi-yoy-2026-09.
   * @param options Query parameters, request fields and cancellation signal.
   * @param options.signal Cancels the call and further retries.
   * @param options.at Wire parameter.
   * @returns Decoded response with header metadata.
   */
  async extreme(
    event_id: string,
    options: PredictionsExtremeOptions = {},
  ): Promise<models.ExtremeEvent> {
    const query = new URLSearchParams();
    addQuery(query, "at", options.at, "single", false, false);
    return this.#transport.request(
      "GET",
      encodePath("/v1/predictions/extreme/{event_id}", { event_id: event_id }),
      query,
      undefined,
      decoders.decodeExtremeEvent,
      options.signal,
    );
  }
  /**
   * Get Extreme Prediction History
   * Stability: stable.
   * @param event_id An event id, such as usa-cpi-yoy-2026-09.
   * @param options Query parameters, request fields and cancellation signal.
   * @param options.signal Cancels the call and further retries.
   * @param options.cursor Wire parameter.
   * @param options.end Wire parameter.
   * @param options.interval Wire parameter.
   * @param options.start Wire parameter.
   * @returns Decoded response with header metadata.
   */
  async extremeHistory(
    event_id: string,
    options: PredictionsExtremeHistoryOptions,
  ): Promise<models.PredictionHistory> {
    const query = new URLSearchParams();
    addQuery(query, "cursor", options.cursor, "single", false, false);
    addQuery(query, "end", options.end, "single", true, false);
    addQuery(query, "interval", options.interval, "single", false, false);
    addQuery(query, "start", options.start, "single", true, false);
    return this.#transport.request(
      "GET",
      encodePath("/v1/predictions/extreme/{event_id}/history", {
        event_id: event_id,
      }),
      query,
      undefined,
      decoders.decodePredictionHistory,
      options.signal,
    );
  }
  /**
   * Get Extreme Prediction History
   * Stability: stable.
   * @param event_id An event id, such as usa-cpi-yoy-2026-09.
   * @param options Query parameters, request fields and cancellation signal.
   * @param options.signal Cancels the call and further retries.
   * @param options.cursor Wire parameter.
   * @param options.end Wire parameter.
   * @param options.interval Wire parameter.
   * @param options.start Wire parameter.
   * @returns Items yielded lazily across pages.
   */
  extremeHistoryIter(
    event_id: string,
    options: PredictionsExtremeHistoryOptions,
  ): AsyncIterableIterator<models.PredictionSeries> {
    return iterate(
      async (cursor) => {
        const page = await this.extremeHistory(event_id, {
          ...options,
          cursor,
        });
        return { items: page.series, cursor: page.next_cursor };
      },
      options.cursor,
      this.#transport.signal(options.signal),
    );
  }
  /**
   * Get Policy Path
   * Stability: stable.
   * @param authority federal-reserve, european-central-bank, bank-of-england, bank-of-japan, bank-of-canada, reserve-bank-of-australia or bank-indonesia.
   * @param options Query parameters, request fields and cancellation signal.
   * @param options.signal Cancels the call and further retries.
   * @returns Decoded response with header metadata.
   */
  async policyPath(
    authority: string,
    options: RequestOptions = {},
  ): Promise<models.PolicyPath> {
    const query = new URLSearchParams();
    return this.#transport.request(
      "GET",
      encodePath("/v1/predictions/policy-paths/{authority}", {
        authority: authority,
      }),
      query,
      undefined,
      decoders.decodePolicyPath,
      options.signal,
    );
  }
  /**
   * Get Policy Path History
   * Stability: stable.
   * @param authority federal-reserve, european-central-bank, bank-of-england, bank-of-japan, bank-of-canada, reserve-bank-of-australia or bank-indonesia.
   * @param options Query parameters, request fields and cancellation signal.
   * @param options.signal Cancels the call and further retries.
   * @param options.end Wire parameter.
   * @param options.start Wire parameter.
   * @returns Decoded response with header metadata.
   */
  async policyPathHistory(
    authority: string,
    options: PredictionsPolicyPathHistoryOptions,
  ): Promise<models.PolicyPathHistory> {
    const query = new URLSearchParams();
    addQuery(query, "end", options.end, "single", true, false);
    addQuery(query, "start", options.start, "single", true, false);
    return this.#transport.request(
      "GET",
      encodePath("/v1/predictions/policy-paths/{authority}/history", {
        authority: authority,
      }),
      query,
      undefined,
      decoders.decodePolicyPathHistory,
      options.signal,
    );
  }
  /**
   * Get Scalar Prediction
   * Stability: stable.
   * @param event_id An event id, such as usa-cpi-yoy-2026-09.
   * @param options Query parameters, request fields and cancellation signal.
   * @param options.signal Cancels the call and further retries.
   * @param options.at Wire parameter.
   * @returns Decoded response with header metadata.
   */
  async scalar(
    event_id: string,
    options: PredictionsScalarOptions = {},
  ): Promise<models.ScalarEvent> {
    const query = new URLSearchParams();
    addQuery(query, "at", options.at, "single", false, false);
    return this.#transport.request(
      "GET",
      encodePath("/v1/predictions/scalar/{event_id}", { event_id: event_id }),
      query,
      undefined,
      decoders.decodeScalarEvent,
      options.signal,
    );
  }
  /**
   * Get Scalar Prediction History
   * Stability: stable.
   * @param event_id An event id, such as usa-cpi-yoy-2026-09.
   * @param options Query parameters, request fields and cancellation signal.
   * @param options.signal Cancels the call and further retries.
   * @param options.cursor Wire parameter.
   * @param options.end Wire parameter.
   * @param options.interval Wire parameter.
   * @param options.start Wire parameter.
   * @returns Decoded response with header metadata.
   */
  async scalarHistory(
    event_id: string,
    options: PredictionsScalarHistoryOptions,
  ): Promise<models.PredictionHistory> {
    const query = new URLSearchParams();
    addQuery(query, "cursor", options.cursor, "single", false, false);
    addQuery(query, "end", options.end, "single", true, false);
    addQuery(query, "interval", options.interval, "single", false, false);
    addQuery(query, "start", options.start, "single", true, false);
    return this.#transport.request(
      "GET",
      encodePath("/v1/predictions/scalar/{event_id}/history", {
        event_id: event_id,
      }),
      query,
      undefined,
      decoders.decodePredictionHistory,
      options.signal,
    );
  }
  /**
   * Get Scalar Prediction History
   * Stability: stable.
   * @param event_id An event id, such as usa-cpi-yoy-2026-09.
   * @param options Query parameters, request fields and cancellation signal.
   * @param options.signal Cancels the call and further retries.
   * @param options.cursor Wire parameter.
   * @param options.end Wire parameter.
   * @param options.interval Wire parameter.
   * @param options.start Wire parameter.
   * @returns Items yielded lazily across pages.
   */
  scalarHistoryIter(
    event_id: string,
    options: PredictionsScalarHistoryOptions,
  ): AsyncIterableIterator<models.PredictionSeries> {
    return iterate(
      async (cursor) => {
        const page = await this.scalarHistory(event_id, { ...options, cursor });
        return { items: page.series, cursor: page.next_cursor };
      },
      options.cursor,
      this.#transport.signal(options.signal),
    );
  }
  /**
   * Get Timing Prediction
   * Stability: stable.
   * @param event_id An event id, such as usa-cpi-yoy-2026-09.
   * @param options Query parameters, request fields and cancellation signal.
   * @param options.signal Cancels the call and further retries.
   * @param options.at Wire parameter.
   * @returns Decoded response with header metadata.
   */
  async timing(
    event_id: string,
    options: PredictionsTimingOptions = {},
  ): Promise<models.TimingEvent> {
    const query = new URLSearchParams();
    addQuery(query, "at", options.at, "single", false, false);
    return this.#transport.request(
      "GET",
      encodePath("/v1/predictions/timing/{event_id}", { event_id: event_id }),
      query,
      undefined,
      decoders.decodeTimingEvent,
      options.signal,
    );
  }
  /**
   * Get Timing Prediction History
   * Stability: stable.
   * @param event_id An event id, such as usa-cpi-yoy-2026-09.
   * @param options Query parameters, request fields and cancellation signal.
   * @param options.signal Cancels the call and further retries.
   * @param options.cursor Wire parameter.
   * @param options.end Wire parameter.
   * @param options.interval Wire parameter.
   * @param options.start Wire parameter.
   * @returns Decoded response with header metadata.
   */
  async timingHistory(
    event_id: string,
    options: PredictionsTimingHistoryOptions,
  ): Promise<models.PredictionHistory> {
    const query = new URLSearchParams();
    addQuery(query, "cursor", options.cursor, "single", false, false);
    addQuery(query, "end", options.end, "single", true, false);
    addQuery(query, "interval", options.interval, "single", false, false);
    addQuery(query, "start", options.start, "single", true, false);
    return this.#transport.request(
      "GET",
      encodePath("/v1/predictions/timing/{event_id}/history", {
        event_id: event_id,
      }),
      query,
      undefined,
      decoders.decodePredictionHistory,
      options.signal,
    );
  }
  /**
   * Get Timing Prediction History
   * Stability: stable.
   * @param event_id An event id, such as usa-cpi-yoy-2026-09.
   * @param options Query parameters, request fields and cancellation signal.
   * @param options.signal Cancels the call and further retries.
   * @param options.cursor Wire parameter.
   * @param options.end Wire parameter.
   * @param options.interval Wire parameter.
   * @param options.start Wire parameter.
   * @returns Items yielded lazily across pages.
   */
  timingHistoryIter(
    event_id: string,
    options: PredictionsTimingHistoryOptions,
  ): AsyncIterableIterator<models.PredictionSeries> {
    return iterate(
      async (cursor) => {
        const page = await this.timingHistory(event_id, { ...options, cursor });
        return { items: page.series, cursor: page.next_cursor };
      },
      options.cursor,
      this.#transport.signal(options.signal),
    );
  }
  /**
   * Get Prediction Topic
   * Stability: stable.
   * @param topic_id A topic id, such as usa-cpi-yoy.
   * @param options Query parameters, request fields and cancellation signal.
   * @param options.signal Cancels the call and further retries.
   * @returns Decoded response with header metadata.
   */
  async getTopic(
    topic_id: string,
    options: RequestOptions = {},
  ): Promise<models.PredictionTopicDetail> {
    const query = new URLSearchParams();
    return this.#transport.request(
      "GET",
      encodePath("/v1/predictions/topics/{topic_id}", { topic_id: topic_id }),
      query,
      undefined,
      decoders.decodePredictionTopicDetail,
      options.signal,
    );
  }
  /**
   * List prediction accuracy by topic
   * For every prediction topic with a settled event, read 1 hour, 1 day and 7 days before the close: for a price topic how far the market's median was from the settled value, for a yes or no topic how often the favourite won. Void events are not counted. A figure is null with a reason when fewer than 20 events stand behind it.
   * Stability: stable.
   * @param options Query parameters, request fields and cancellation signal.
   * @param options.signal Cancels the call and further retries.
   * @returns Decoded response with header metadata.
   */
  async listAccuracy(
    options: RequestOptions = {},
  ): Promise<models.PredictionAccuracyList> {
    const query = new URLSearchParams();
    return this.#transport.request(
      "GET",
      encodePath("/v1/predictions/accuracy", {}),
      query,
      undefined,
      decoders.decodePredictionAccuracyList,
      options.signal,
    );
  }
  /**
   * List Prediction Events
   * Stability: stable.
   * @param options Query parameters, request fields and cancellation signal.
   * @param options.signal Cancels the call and further retries.
   * @param options.cursor Wire parameter.
   * @param options.from Wire parameter.
   * @param options.limit Wire parameter.
   * @param options.release_id Wire parameter.
   * @param options.shape Wire parameter.
   * @param options.status Wire parameter.
   * @param options.to Wire parameter.
   * @param options.topic Wire parameter.
   * @returns Decoded response with header metadata.
   */
  async listEvents(
    options: PredictionsListEventsOptions = {},
  ): Promise<models.PredictionEventsPage> {
    const query = new URLSearchParams();
    addQuery(query, "cursor", options.cursor, "single", false, false);
    addQuery(query, "from", options.from, "single", false, false);
    addQuery(query, "limit", options.limit, "single", false, false);
    addQuery(query, "release_id", options.release_id, "single", false, false);
    addQuery(query, "shape", options.shape, "single", false, false);
    addQuery(query, "status", options.status, "single", false, false);
    addQuery(query, "to", options.to, "single", false, false);
    addQuery(query, "topic", options.topic, "single", false, false);
    return this.#transport.request(
      "GET",
      encodePath("/v1/predictions/events", {}),
      query,
      undefined,
      decoders.decodePredictionEventsPage,
      options.signal,
    );
  }
  /**
   * List Prediction Events
   * Stability: stable.
   * @param options Query parameters, request fields and cancellation signal.
   * @param options.signal Cancels the call and further retries.
   * @param options.cursor Wire parameter.
   * @param options.from Wire parameter.
   * @param options.limit Wire parameter.
   * @param options.release_id Wire parameter.
   * @param options.shape Wire parameter.
   * @param options.status Wire parameter.
   * @param options.to Wire parameter.
   * @param options.topic Wire parameter.
   * @returns Items yielded lazily across pages.
   */
  listEventsIter(
    options: PredictionsListEventsOptions = {},
  ): AsyncIterableIterator<models.PredictionEventSummary> {
    return iterate(
      async (cursor) => {
        const page = await this.listEvents({ ...options, cursor });
        return { items: page.events, cursor: page.next_cursor };
      },
      options.cursor,
      this.#transport.signal(options.signal),
    );
  }
  /**
   * List Prediction Topics
   * Stability: stable.
   * @param options Query parameters, request fields and cancellation signal.
   * @param options.signal Cancels the call and further retries.
   * @param options.group Wire parameter.
   * @param options.include_ended Also list topics that have ended. They are left out by default.
   * @returns Decoded response with header metadata.
   */
  async listTopics(
    options: PredictionsListTopicsOptions = {},
  ): Promise<models.PredictionTopics> {
    const query = new URLSearchParams();
    addQuery(query, "group", options.group, "single", false, false);
    addQuery(
      query,
      "include_ended",
      options.include_ended,
      "single",
      false,
      false,
    );
    return this.#transport.request(
      "GET",
      encodePath("/v1/predictions/topics", {}),
      query,
      undefined,
      decoders.decodePredictionTopics,
      options.signal,
    );
  }
}
export interface SanctionsEntityOptions extends RequestOptions {
  nested?: boolean;
}
export interface SanctionsMatchOptions extends RequestOptions {
  algorithm?: string;
  changed_since?: string;
  cutoff?: string | Decimal;
  exclude_dataset?: Array<string>;
  exclude_entity_ids?: Array<string>;
  exclude_schema?: Array<string>;
  include_dataset?: Array<string>;
  limit?: number;
  threshold?: string | Decimal;
  topics?: Array<string>;
  queries: JsonValue;
  weights?: JsonValue | null;
}
export interface SanctionsSearchOptions extends RequestOptions {
  changed_since?: string;
  countries?: Array<string>;
  datasets?: Array<string>;
  exclude_dataset?: Array<string>;
  exclude_schema?: Array<string>;
  facets?: Array<string>;
  fuzzy?: boolean;
  include_dataset?: Array<string>;
  limit?: number;
  offset?: number;
  q?: string;
  schema?: SanctionsSearchSchema;
  simple?: boolean;
  target?: boolean;
  topics?: Array<string>;
}
export class Sanctions {
  #transport: Transport;
  constructor(transport: Transport) {
    this.#transport = transport;
  }
  /**
   * The matching algorithm
   * The features a match scores and their weights. Free.
   * Stability: stable.
   * @param options Query parameters, request fields and cancellation signal.
   * @param options.signal Cancels the call and further retries.
   * @returns Decoded response with header metadata.
   */
  async algorithms(
    options: RequestOptions = {},
  ): Promise<models.SanctionsAlgorithms> {
    const query = new URLSearchParams();
    return this.#transport.request(
      "GET",
      encodePath("/v1/sanctions/algorithms", {}),
      query,
      undefined,
      decoders.decodeSanctionsAlgorithms,
      options.signal,
    );
  }
  /**
   * The sanctions datasets
   * Each list and collection, with its counts and when we last read it. Free.
   * Stability: stable.
   * @param options Query parameters, request fields and cancellation signal.
   * @param options.signal Cancels the call and further retries.
   * @returns Decoded response with header metadata.
   */
  async catalog(
    options: RequestOptions = {},
  ): Promise<models.SanctionsCatalog> {
    const query = new URLSearchParams();
    return this.#transport.request(
      "GET",
      encodePath("/v1/sanctions/catalog", {}),
      query,
      undefined,
      decoders.decodeSanctionsCatalog,
      options.signal,
    );
  }
  /**
   * One sanctioned entity
   * An entity by its id, with its addresses and sanctions. An id that was merged into another answers 308 with the new address. An entity taken off every list has `target` false. One call.
   * Stability: stable.
   * @param id The `id` of an entity from a match or a search, such as unsc-112138.
   * @param options Query parameters, request fields and cancellation signal.
   * @param options.signal Cancels the call and further retries.
   * @param options.nested Give addresses and sanctions as whole entities inside the answer.
   * @returns Decoded response with header metadata.
   */
  async entity(
    id: string,
    options: SanctionsEntityOptions = {},
  ): Promise<models.SanctionsEntity> {
    const query = new URLSearchParams();
    addQuery(query, "nested", options.nested, "single", false, false);
    return this.#transport.request(
      "GET",
      encodePath("/v1/sanctions/entities/{id}", { id: id }),
      query,
      undefined,
      decoders.decodeSanctionsEntity,
      options.signal,
    );
  }
  /**
   * Match people and companies against the sanctions lists
   * Send 1 to 100 queries, each a FollowTheMoney schema with names and, if known, birth date and country. Each answer ranks listed entities with a score from 0 to 1, `match` at the threshold, and what each feature compared. A match is a reason to check, not proof of identity. 10 calls for each query; a refused request costs nothing.
   * Stability: stable.
   * @param dataset The lists to look in: default or sanctions (all five), us_ofac_sdn, us_ofac_cons, eu_fsf, gb_fcdo_sanctions or un_sc_sanctions.
   * @param options Query parameters, request fields and cancellation signal.
   * @param options.signal Cancels the call and further retries.
   * @param options.algorithm The matcher; there is one, so both name it.
   * @param options.changed_since Keep entities changed on or after this date or time, such as 2026-11-01.
   * @param options.cutoff Leave out results under this score. Default 0.7, or the threshold if lower.
   * @param options.exclude_dataset Leave these lists out. Repeat it for more than one. Each name must be a dataset, and one list must be left to search, or the answer is 400.
   * @param options.exclude_entity_ids Leave out these entity ids, up to 500.
   * @param options.exclude_schema Leave out entities of these FollowTheMoney schemas.
   * @param options.include_dataset Keep these lists of the dataset only. Repeat it for more than one. Each name must be a dataset, and one list must be left to search, or the answer is 400.
   * @param options.limit Most results per query, 1 to 500.
   * @param options.threshold A result at this score or above has match: true.
   * @param options.topics Keep entities with one of these topics. The only topic here is sanction.
   * @param options.queries 1 to 100 queries, each under a key of your own. Each query is 10 calls.
   * @param options.weights Replace the weight of a feature by its name; see /v1/sanctions/algorithms.
   * @returns Decoded response with header metadata.
   */
  async match(
    dataset: SanctionsMatchDataset,
    options: SanctionsMatchOptions,
  ): Promise<models.SanctionsMatchResponse> {
    const query = new URLSearchParams();
    addQuery(query, "algorithm", options.algorithm, "single", false, false);
    addQuery(
      query,
      "changed_since",
      options.changed_since,
      "single",
      false,
      false,
    );
    addQuery(query, "cutoff", options.cutoff, "single", false, true);
    addQuery(
      query,
      "exclude_dataset",
      options.exclude_dataset,
      "repeat",
      false,
      false,
    );
    addQuery(
      query,
      "exclude_entity_ids",
      options.exclude_entity_ids,
      "repeat",
      false,
      false,
    );
    addQuery(
      query,
      "exclude_schema",
      options.exclude_schema,
      "repeat",
      false,
      false,
    );
    addQuery(
      query,
      "include_dataset",
      options.include_dataset,
      "repeat",
      false,
      false,
    );
    addQuery(query, "limit", options.limit, "single", false, false);
    addQuery(query, "threshold", options.threshold, "single", false, true);
    addQuery(query, "topics", options.topics, "repeat", false, false);
    return this.#transport.request(
      "POST",
      encodePath("/v1/sanctions/match/{dataset}", { dataset: dataset }),
      query,
      encodeBody(
        { queries: options.queries, weights: options.weights },
        ["queries"],
        [],
      ),
      decoders.decodeSanctionsMatchResponse,
      options.signal,
    );
  }
  /**
   * Search the sanctions lists
   * Entities by the words of a name, with filters and facets. To screen a party, use match, which scores it. One call.
   * Stability: stable.
   * @param dataset The lists to look in: default or sanctions (all five), us_ofac_sdn, us_ofac_cons, eu_fsf, gb_fcdo_sanctions or un_sc_sanctions.
   * @param options Query parameters, request fields and cancellation signal.
   * @param options.signal Cancels the call and further retries.
   * @param options.changed_since Keep entities changed on or after this date or time, such as 2026-11-01.
   * @param options.countries Keep entities with this country: a two letter code, such as kp.
   * @param options.datasets The same as include_dataset.
   * @param options.exclude_dataset Leave these lists out. Repeat it for more than one. Each name must be a dataset, and one list must be left to search, or the answer is 400.
   * @param options.exclude_schema Leave out entities of these FollowTheMoney schemas.
   * @param options.facets Facets to count: countries, topics and datasets, all by default.
   * @param options.fuzzy Also find names that are only alike. Off, every word must be in one name.
   * @param options.include_dataset Keep these lists of the dataset only. Repeat it for more than one. Each name must be a dataset, and one list must be left to search, or the answer is 400.
   * @param options.limit Results per page, 0 to 500.
   * @param options.offset Results to skip, 0 to 9499.
   * @param options.q Words of a name. Empty lists every entity the filters keep.
   * @param options.schema Keep entities of this schema and the ones under it.
   * @param options.simple Accepted. q is always read as plain words.
   * @param options.target false finds nothing: every entity here is a sanctions target.
   * @param options.topics Keep entities with one of these topics. The only topic here is sanction.
   * @returns Decoded response with header metadata.
   */
  async search(
    dataset: SanctionsMatchDataset,
    options: SanctionsSearchOptions = {},
  ): Promise<models.SanctionsSearchResponse> {
    const query = new URLSearchParams();
    addQuery(
      query,
      "changed_since",
      options.changed_since,
      "single",
      false,
      false,
    );
    addQuery(query, "countries", options.countries, "repeat", false, false);
    addQuery(query, "datasets", options.datasets, "repeat", false, false);
    addQuery(
      query,
      "exclude_dataset",
      options.exclude_dataset,
      "repeat",
      false,
      false,
    );
    addQuery(
      query,
      "exclude_schema",
      options.exclude_schema,
      "repeat",
      false,
      false,
    );
    addQuery(query, "facets", options.facets, "repeat", false, false);
    addQuery(query, "fuzzy", options.fuzzy, "single", false, false);
    addQuery(
      query,
      "include_dataset",
      options.include_dataset,
      "repeat",
      false,
      false,
    );
    addQuery(query, "limit", options.limit, "single", false, false);
    addQuery(query, "offset", options.offset, "single", false, false);
    addQuery(query, "q", options.q, "single", false, false);
    addQuery(query, "schema", options.schema, "single", false, false);
    addQuery(query, "simple", options.simple, "single", false, false);
    addQuery(query, "target", options.target, "single", false, false);
    addQuery(query, "topics", options.topics, "repeat", false, false);
    return this.#transport.request(
      "GET",
      encodePath("/v1/sanctions/search/{dataset}", { dataset: dataset }),
      query,
      undefined,
      decoders.decodeSanctionsSearchResponse,
      options.signal,
    );
  }
}
export interface TradeCoverageOptions extends RequestOptions {
  country?: string;
}
export interface TradeFlowsOptions extends RequestOptions {
  basis?: string;
  currency?: string;
  cursor?: string;
  end?: string;
  flow?: string;
  hs?: string;
  include_groups?: boolean;
  limit?: number;
  partner?: string;
  reporter?: string;
  start?: string;
}
export interface TradeGetHsCodeOptions extends RequestOptions {
  edition?: string;
}
export interface TradePartnersOptions extends RequestOptions {
  basis?: string;
  change?: boolean;
  currency?: string;
  cursor?: string;
  end?: string;
  flow?: string;
  hs?: string;
  include_groups?: boolean;
  limit?: number;
  partner?: string;
  share?: boolean;
  start?: string;
  top?: number;
  ytd?: boolean;
}
export interface TradeProductOptions extends RequestOptions {
  basis?: string;
  change?: boolean;
  currency?: string;
  cursor?: string;
  end?: string;
  flow?: string;
  include_groups?: boolean;
  limit?: number;
  partner?: string;
  share?: boolean;
  start?: string;
  top?: number;
  ytd?: boolean;
}
export interface TradeProductsOptions extends RequestOptions {
  basis?: string;
  change?: boolean;
  currency?: string;
  cursor?: string;
  end?: string;
  flow?: string;
  hs?: string;
  level?: number;
  limit?: number;
  partner?: string;
  share?: boolean;
  start?: string;
  top?: number;
  ytd?: boolean;
}
export interface TradeListHsCodesOptions extends RequestOptions {
  cursor?: string;
  edition?: string;
  level?: number;
  limit?: number;
  parent?: string;
  q?: string;
}
export class Trade {
  #transport: Transport;
  constructor(transport: Transport) {
    this.#transport = transport;
  }
  /**
   * What the trade routes hold for each country
   * One row per country: who answers the partners route and the products route (the country's own statistics office, other countries' reports, or UN Comtrade), how deep the partner list goes, the source that answers today (`answers_with`), every source held (`tiers_held`, the `basis` values that answer) and the months held. Free: this call is not charged.
   * Stability: stable.
   * @param options Query parameters, request fields and cancellation signal.
   * @param options.signal Cancels the call and further retries.
   * @param options.country Wire parameter.
   * @returns Decoded response with header metadata.
   */
  async coverage(
    options: TradeCoverageOptions = {},
  ): Promise<models.TradeCoverage> {
    const query = new URLSearchParams();
    addQuery(query, "country", options.country, "single", false, false);
    return this.#transport.request(
      "GET",
      encodePath("/v1/trade/coverage", {}),
      query,
      undefined,
      decoders.decodeTradeCoverage,
      options.signal,
    );
  }
  /**
   * Open trade query over reporters, partners and products
   * Exports and imports for any reporters, partners and HS chapters (comma lists of up to 10), over every tier Narwhal holds: one row per reporter, month, flow, partner and chapter, each naming its own `basis`, `source` and `currency`. Answers "top exporters of product X" and "A against B" in one call. Covers at most 12 months; without `start` and `end` each reporter's newest month. A named reporter held by no source of its own is answered from other countries' reports, labelled partner_reported. Every page is one charged call; an empty answer is free.
   * Stability: stable.
   * @param options Query parameters, request fields and cancellation signal.
   * @param options.signal Cancels the call and further retries.
   * @param options.basis Wire parameter.
   * @param options.currency Wire parameter.
   * @param options.cursor Wire parameter.
   * @param options.end Wire parameter.
   * @param options.flow Wire parameter.
   * @param options.hs Wire parameter.
   * @param options.include_groups Wire parameter.
   * @param options.limit Wire parameter.
   * @param options.partner Wire parameter.
   * @param options.reporter Wire parameter.
   * @param options.start Wire parameter.
   * @returns Decoded response with header metadata.
   */
  async flows(options: TradeFlowsOptions = {}): Promise<models.TradeFlows> {
    const query = new URLSearchParams();
    addQuery(query, "basis", options.basis, "single", false, false);
    addQuery(query, "currency", options.currency, "single", false, false);
    addQuery(query, "cursor", options.cursor, "single", false, false);
    addQuery(query, "end", options.end, "single", false, false);
    addQuery(query, "flow", options.flow, "single", false, false);
    addQuery(query, "hs", options.hs, "single", false, false);
    addQuery(
      query,
      "include_groups",
      options.include_groups,
      "single",
      false,
      false,
    );
    addQuery(query, "limit", options.limit, "single", false, false);
    addQuery(query, "partner", options.partner, "single", false, false);
    addQuery(query, "reporter", options.reporter, "single", false, false);
    addQuery(query, "start", options.start, "single", false, false);
    return this.#transport.request(
      "GET",
      encodePath("/v1/trade/flows", {}),
      query,
      undefined,
      decoders.decodeTradeFlows,
      options.signal,
    );
  }
  /**
   * Open trade query over reporters, partners and products
   * Exports and imports for any reporters, partners and HS chapters (comma lists of up to 10), over every tier Narwhal holds: one row per reporter, month, flow, partner and chapter, each naming its own `basis`, `source` and `currency`. Answers "top exporters of product X" and "A against B" in one call. Covers at most 12 months; without `start` and `end` each reporter's newest month. A named reporter held by no source of its own is answered from other countries' reports, labelled partner_reported. Every page is one charged call; an empty answer is free.
   * Stability: stable.
   * @param options Query parameters, request fields and cancellation signal.
   * @param options.signal Cancels the call and further retries.
   * @param options.basis Wire parameter.
   * @param options.currency Wire parameter.
   * @param options.cursor Wire parameter.
   * @param options.end Wire parameter.
   * @param options.flow Wire parameter.
   * @param options.hs Wire parameter.
   * @param options.include_groups Wire parameter.
   * @param options.limit Wire parameter.
   * @param options.partner Wire parameter.
   * @param options.reporter Wire parameter.
   * @param options.start Wire parameter.
   * @returns Items yielded lazily across pages.
   */
  flowsIter(
    options: TradeFlowsOptions = {},
  ): AsyncIterableIterator<models.TradeFlowRow> {
    return iterate(
      async (cursor) => {
        const page = await this.flows({ ...options, cursor });
        return { items: page.rows, cursor: page.next_cursor };
      },
      options.cursor,
      this.#transport.signal(options.signal),
    );
  }
  /**
   * One HS code with its children
   * One code of an HS edition: its name, level, parent and the codes one level down. A code that the edition does not have is not found.
   * Stability: stable.
   * @param code An HS code of 2, 4 or 6 digits, such as `85`, `8517` or `851713`, without dots. Any other form answers 400.
   * @param options Query parameters, request fields and cancellation signal.
   * @param options.signal Cancels the call and further retries.
   * @param options.edition Wire parameter.
   * @returns Decoded response with header metadata.
   */
  async getHsCode(
    code: string,
    options: TradeGetHsCodeOptions = {},
  ): Promise<models.HsCodeDetail> {
    const query = new URLSearchParams();
    addQuery(query, "edition", options.edition, "single", false, false);
    return this.#transport.request(
      "GET",
      encodePath("/v1/trade/hs-codes/{code}", { code: code }),
      query,
      undefined,
      decoders.decodeHsCodeDetail,
      options.signal,
    );
  }
  /**
   * A country's exports and imports by partner
   * Goods trade of one reporting country from its own customs office: one row per partner, month and flow. Without `start` and `end` the answer is the latest month. `hs` (2, 4 or 6 digits) limits it to one product. `totals` sets the publisher's own total beside the sum of the rows. `currency=USD` converts each month with its average daily rate and lists the rates in `fx`. `top`, `share`, `ytd`, `change` and `include_groups` are calculated options (at most 12 months). Every page is one charged call.
   * Stability: stable.
   * @param country ISO 3166-1 alpha-3 code of the reporting country, in capitals, such as `GBR`. A code that is not a country answers 400. A country with no figures answers 404 `country_not_covered`.
   * @param options Query parameters, request fields and cancellation signal.
   * @param options.signal Cancels the call and further retries.
   * @param options.basis Wire parameter.
   * @param options.change Wire parameter.
   * @param options.currency Wire parameter.
   * @param options.cursor Wire parameter.
   * @param options.end Wire parameter.
   * @param options.flow Wire parameter.
   * @param options.hs Wire parameter.
   * @param options.include_groups Wire parameter.
   * @param options.limit Wire parameter.
   * @param options.partner Wire parameter.
   * @param options.share Wire parameter.
   * @param options.start Wire parameter.
   * @param options.top Wire parameter.
   * @param options.ytd Wire parameter.
   * @returns Decoded response with header metadata.
   */
  async partners(
    country: string,
    options: TradePartnersOptions = {},
  ): Promise<models.TradePartners> {
    const query = new URLSearchParams();
    addQuery(query, "basis", options.basis, "single", false, false);
    addQuery(query, "change", options.change, "single", false, false);
    addQuery(query, "currency", options.currency, "single", false, false);
    addQuery(query, "cursor", options.cursor, "single", false, false);
    addQuery(query, "end", options.end, "single", false, false);
    addQuery(query, "flow", options.flow, "single", false, false);
    addQuery(query, "hs", options.hs, "single", false, false);
    addQuery(
      query,
      "include_groups",
      options.include_groups,
      "single",
      false,
      false,
    );
    addQuery(query, "limit", options.limit, "single", false, false);
    addQuery(query, "partner", options.partner, "single", false, false);
    addQuery(query, "share", options.share, "single", false, false);
    addQuery(query, "start", options.start, "single", false, false);
    addQuery(query, "top", options.top, "single", false, false);
    addQuery(query, "ytd", options.ytd, "single", false, false);
    return this.#transport.request(
      "GET",
      encodePath("/v1/trade/{country}/partners", { country: country }),
      query,
      undefined,
      decoders.decodeTradePartners,
      options.signal,
    );
  }
  /**
   * A country's exports and imports by partner
   * Goods trade of one reporting country from its own customs office: one row per partner, month and flow. Without `start` and `end` the answer is the latest month. `hs` (2, 4 or 6 digits) limits it to one product. `totals` sets the publisher's own total beside the sum of the rows. `currency=USD` converts each month with its average daily rate and lists the rates in `fx`. `top`, `share`, `ytd`, `change` and `include_groups` are calculated options (at most 12 months). Every page is one charged call.
   * Stability: stable.
   * @param country ISO 3166-1 alpha-3 code of the reporting country, in capitals, such as `GBR`. A code that is not a country answers 400. A country with no figures answers 404 `country_not_covered`.
   * @param options Query parameters, request fields and cancellation signal.
   * @param options.signal Cancels the call and further retries.
   * @param options.basis Wire parameter.
   * @param options.change Wire parameter.
   * @param options.currency Wire parameter.
   * @param options.cursor Wire parameter.
   * @param options.end Wire parameter.
   * @param options.flow Wire parameter.
   * @param options.hs Wire parameter.
   * @param options.include_groups Wire parameter.
   * @param options.limit Wire parameter.
   * @param options.partner Wire parameter.
   * @param options.share Wire parameter.
   * @param options.start Wire parameter.
   * @param options.top Wire parameter.
   * @param options.ytd Wire parameter.
   * @returns Items yielded lazily across pages.
   */
  partnersIter(
    country: string,
    options: TradePartnersOptions = {},
  ): AsyncIterableIterator<models.TradePartnerRow> {
    return iterate(
      async (cursor) => {
        const page = await this.partners(country, { ...options, cursor });
        return { items: page.rows, cursor: page.next_cursor };
      },
      options.cursor,
      this.#transport.signal(options.signal),
    );
  }
  /**
   * One product's trade with every partner
   * One HS code (2, 4 or 6 digits) of one reporting country: one row per partner, month and flow, with the code's name. Same options as the partners route. A code the HS edition does not name and the files hold no rows for is not found; a residual line of the publisher (Chile 999999) answers with `product_label` null. Every page is one charged call.
   * Stability: stable.
   * @param country ISO 3166-1 alpha-3 code of the reporting country, in capitals, such as `GBR`. A code that is not a country answers 400. A country with no figures answers 404 `country_not_covered`.
   * @param hs An HS code of 2, 4 or 6 digits, such as `85`, `8517` or `851713`. Any other length answers 400. A code that has no name in the HS edition and no rows for the country answers 404 `hs_code_not_found`. Thailand is held at 4 digits, so for Thailand a code of 6 digits answers 404 `basis_not_available`.
   * @param options Query parameters, request fields and cancellation signal.
   * @param options.signal Cancels the call and further retries.
   * @param options.basis Wire parameter.
   * @param options.change Wire parameter.
   * @param options.currency Wire parameter.
   * @param options.cursor Wire parameter.
   * @param options.end Wire parameter.
   * @param options.flow Wire parameter.
   * @param options.include_groups Wire parameter.
   * @param options.limit Wire parameter.
   * @param options.partner Wire parameter.
   * @param options.share Wire parameter.
   * @param options.start Wire parameter.
   * @param options.top Wire parameter.
   * @param options.ytd Wire parameter.
   * @returns Decoded response with header metadata.
   */
  async product(
    country: string,
    hs: string,
    options: TradeProductOptions = {},
  ): Promise<models.TradeProductPartners> {
    const query = new URLSearchParams();
    addQuery(query, "basis", options.basis, "single", false, false);
    addQuery(query, "change", options.change, "single", false, false);
    addQuery(query, "currency", options.currency, "single", false, false);
    addQuery(query, "cursor", options.cursor, "single", false, false);
    addQuery(query, "end", options.end, "single", false, false);
    addQuery(query, "flow", options.flow, "single", false, false);
    addQuery(
      query,
      "include_groups",
      options.include_groups,
      "single",
      false,
      false,
    );
    addQuery(query, "limit", options.limit, "single", false, false);
    addQuery(query, "partner", options.partner, "single", false, false);
    addQuery(query, "share", options.share, "single", false, false);
    addQuery(query, "start", options.start, "single", false, false);
    addQuery(query, "top", options.top, "single", false, false);
    addQuery(query, "ytd", options.ytd, "single", false, false);
    return this.#transport.request(
      "GET",
      encodePath("/v1/trade/{country}/products/{hs}", {
        country: country,
        hs: hs,
      }),
      query,
      undefined,
      decoders.decodeTradeProductPartners,
      options.signal,
    );
  }
  /**
   * One product's trade with every partner
   * One HS code (2, 4 or 6 digits) of one reporting country: one row per partner, month and flow, with the code's name. Same options as the partners route. A code the HS edition does not name and the files hold no rows for is not found; a residual line of the publisher (Chile 999999) answers with `product_label` null. Every page is one charged call.
   * Stability: stable.
   * @param country ISO 3166-1 alpha-3 code of the reporting country, in capitals, such as `GBR`. A code that is not a country answers 400. A country with no figures answers 404 `country_not_covered`.
   * @param hs An HS code of 2, 4 or 6 digits, such as `85`, `8517` or `851713`. Any other length answers 400. A code that has no name in the HS edition and no rows for the country answers 404 `hs_code_not_found`. Thailand is held at 4 digits, so for Thailand a code of 6 digits answers 404 `basis_not_available`.
   * @param options Query parameters, request fields and cancellation signal.
   * @param options.signal Cancels the call and further retries.
   * @param options.basis Wire parameter.
   * @param options.change Wire parameter.
   * @param options.currency Wire parameter.
   * @param options.cursor Wire parameter.
   * @param options.end Wire parameter.
   * @param options.flow Wire parameter.
   * @param options.include_groups Wire parameter.
   * @param options.limit Wire parameter.
   * @param options.partner Wire parameter.
   * @param options.share Wire parameter.
   * @param options.start Wire parameter.
   * @param options.top Wire parameter.
   * @param options.ytd Wire parameter.
   * @returns Items yielded lazily across pages.
   */
  productIter(
    country: string,
    hs: string,
    options: TradeProductOptions = {},
  ): AsyncIterableIterator<models.TradePartnerRow> {
    return iterate(
      async (cursor) => {
        const page = await this.product(country, hs, { ...options, cursor });
        return { items: page.rows, cursor: page.next_cursor };
      },
      options.cursor,
      this.#transport.signal(options.signal),
    );
  }
  /**
   * A country's exports and imports by product
   * Goods trade of one reporting country from its own customs office, by HS product: `level` 2 (chapters), 4 (headings) or 6 (subheadings). `partner` limits it to one partner and `hs` to codes that start with those digits. Without `start` and `end` the answer is the latest month. At any level a window of more than 12 months held is refused (400 `range_too_large`) unless `hs` or `partner` is given. Every page is one charged call.
   * Stability: stable.
   * @param country ISO 3166-1 alpha-3 code of the reporting country, in capitals, such as `GBR`. A code that is not a country answers 400. A country with no figures answers 404 `country_not_covered`.
   * @param options Query parameters, request fields and cancellation signal.
   * @param options.signal Cancels the call and further retries.
   * @param options.basis Wire parameter.
   * @param options.change Wire parameter.
   * @param options.currency Wire parameter.
   * @param options.cursor Wire parameter.
   * @param options.end Wire parameter.
   * @param options.flow Wire parameter.
   * @param options.hs Wire parameter.
   * @param options.level Wire parameter.
   * @param options.limit Wire parameter.
   * @param options.partner Wire parameter.
   * @param options.share Wire parameter.
   * @param options.start Wire parameter.
   * @param options.top Wire parameter.
   * @param options.ytd Wire parameter.
   * @returns Decoded response with header metadata.
   */
  async products(
    country: string,
    options: TradeProductsOptions = {},
  ): Promise<models.TradeProducts> {
    const query = new URLSearchParams();
    addQuery(query, "basis", options.basis, "single", false, false);
    addQuery(query, "change", options.change, "single", false, false);
    addQuery(query, "currency", options.currency, "single", false, false);
    addQuery(query, "cursor", options.cursor, "single", false, false);
    addQuery(query, "end", options.end, "single", false, false);
    addQuery(query, "flow", options.flow, "single", false, false);
    addQuery(query, "hs", options.hs, "single", false, false);
    addQuery(query, "level", options.level, "single", false, false);
    addQuery(query, "limit", options.limit, "single", false, false);
    addQuery(query, "partner", options.partner, "single", false, false);
    addQuery(query, "share", options.share, "single", false, false);
    addQuery(query, "start", options.start, "single", false, false);
    addQuery(query, "top", options.top, "single", false, false);
    addQuery(query, "ytd", options.ytd, "single", false, false);
    return this.#transport.request(
      "GET",
      encodePath("/v1/trade/{country}/products", { country: country }),
      query,
      undefined,
      decoders.decodeTradeProducts,
      options.signal,
    );
  }
  /**
   * A country's exports and imports by product
   * Goods trade of one reporting country from its own customs office, by HS product: `level` 2 (chapters), 4 (headings) or 6 (subheadings). `partner` limits it to one partner and `hs` to codes that start with those digits. Without `start` and `end` the answer is the latest month. At any level a window of more than 12 months held is refused (400 `range_too_large`) unless `hs` or `partner` is given. Every page is one charged call.
   * Stability: stable.
   * @param country ISO 3166-1 alpha-3 code of the reporting country, in capitals, such as `GBR`. A code that is not a country answers 400. A country with no figures answers 404 `country_not_covered`.
   * @param options Query parameters, request fields and cancellation signal.
   * @param options.signal Cancels the call and further retries.
   * @param options.basis Wire parameter.
   * @param options.change Wire parameter.
   * @param options.currency Wire parameter.
   * @param options.cursor Wire parameter.
   * @param options.end Wire parameter.
   * @param options.flow Wire parameter.
   * @param options.hs Wire parameter.
   * @param options.level Wire parameter.
   * @param options.limit Wire parameter.
   * @param options.partner Wire parameter.
   * @param options.share Wire parameter.
   * @param options.start Wire parameter.
   * @param options.top Wire parameter.
   * @param options.ytd Wire parameter.
   * @returns Items yielded lazily across pages.
   */
  productsIter(
    country: string,
    options: TradeProductsOptions = {},
  ): AsyncIterableIterator<models.TradeProductRow> {
    return iterate(
      async (cursor) => {
        const page = await this.products(country, { ...options, cursor });
        return { items: page.rows, cursor: page.next_cursor };
      },
      options.cursor,
      this.#transport.signal(options.signal),
    );
  }
  /**
   * Search or list HS codes
   * The Harmonized System codes of one edition (2007, 2012, 2017 or 2022) at 2, 4 and 6 digits. `q` searches the names: chapters come first, then headings, then subheadings. `parent` lists the children of a code and `level` keeps one length. Editions are never converted into each other. Every page is one charged call.
   * Stability: stable.
   * @param options Query parameters, request fields and cancellation signal.
   * @param options.signal Cancels the call and further retries.
   * @param options.cursor Wire parameter.
   * @param options.edition Wire parameter.
   * @param options.level Wire parameter.
   * @param options.limit Wire parameter.
   * @param options.parent Wire parameter.
   * @param options.q Wire parameter.
   * @returns Decoded response with header metadata.
   */
  async listHsCodes(
    options: TradeListHsCodesOptions = {},
  ): Promise<models.HsCodeList> {
    const query = new URLSearchParams();
    addQuery(query, "cursor", options.cursor, "single", false, false);
    addQuery(query, "edition", options.edition, "single", false, false);
    addQuery(query, "level", options.level, "single", false, false);
    addQuery(query, "limit", options.limit, "single", false, false);
    addQuery(query, "parent", options.parent, "single", false, false);
    addQuery(query, "q", options.q, "single", false, false);
    return this.#transport.request(
      "GET",
      encodePath("/v1/trade/hs-codes", {}),
      query,
      undefined,
      decoders.decodeHsCodeList,
      options.signal,
    );
  }
  /**
   * Search or list HS codes
   * The Harmonized System codes of one edition (2007, 2012, 2017 or 2022) at 2, 4 and 6 digits. `q` searches the names: chapters come first, then headings, then subheadings. `parent` lists the children of a code and `level` keeps one length. Editions are never converted into each other. Every page is one charged call.
   * Stability: stable.
   * @param options Query parameters, request fields and cancellation signal.
   * @param options.signal Cancels the call and further retries.
   * @param options.cursor Wire parameter.
   * @param options.edition Wire parameter.
   * @param options.level Wire parameter.
   * @param options.limit Wire parameter.
   * @param options.parent Wire parameter.
   * @param options.q Wire parameter.
   * @returns Items yielded lazily across pages.
   */
  listHsCodesIter(
    options: TradeListHsCodesOptions = {},
  ): AsyncIterableIterator<models.HsCode> {
    return iterate(
      async (cursor) => {
        const page = await this.listHsCodes({ ...options, cursor });
        return { items: page.codes, cursor: page.next_cursor };
      },
      options.cursor,
      this.#transport.signal(options.signal),
    );
  }
}
export interface WebhooksCreateDestinationOptions extends RequestOptions {
  countries: Array<string>;
  enabled?: boolean | null;
  families: Array<WebhookFamily>;
  url: string;
}
export interface WebhooksDeliveryHistoryOptions extends RequestOptions {
  cursor?: string;
  limit?: number;
}
export interface WebhooksUpdateDestinationOptions extends RequestOptions {
  countries: Array<string>;
  enabled: boolean;
  families: Array<WebhookFamily>;
  url: string;
}
export class Webhooks {
  #transport: Transport;
  constructor(transport: Transport) {
    this.#transport = transport;
  }
  /**
   * Configuration History
   * Stability: stable.
   * @param destination_id Webhook destination ID (UUID).
   * @param options Query parameters, request fields and cancellation signal.
   * @param options.signal Cancels the call and further retries.
   * @returns Decoded response with header metadata.
   */
  async configurationHistory(
    destination_id: string,
    options: RequestOptions = {},
  ): Promise<models.WebhookHistoryResponse> {
    const query = new URLSearchParams();
    return this.#transport.request(
      "GET",
      encodePath("/v1/webhooks/destinations/{destination_id}/history", {
        destination_id: destination_id,
      }),
      query,
      undefined,
      decoders.decodeWebhookHistoryResponse,
      options.signal,
    );
  }
  /**
   * Create Destination
   * Stability: stable.
   * @param options Query parameters, request fields and cancellation signal.
   * @param options.signal Cancels the call and further retries.
   * @param options.countries Countries from the active profile's catalogue.
   * @param options.enabled Wire parameter.
   * @param options.families Wire parameter.
   * @param options.url Wire parameter.
   * @returns Decoded response with header metadata.
   */
  async createDestination(
    options: WebhooksCreateDestinationOptions,
  ): Promise<models.WebhookDestinationCreated> {
    const query = new URLSearchParams();
    return this.#transport.request(
      "POST",
      encodePath("/v1/webhooks/destinations", {}),
      query,
      encodeBody(
        {
          countries: options.countries,
          enabled: options.enabled,
          families: options.families,
          url: options.url,
        },
        ["countries", "families", "url"],
        [],
      ),
      decoders.decodeWebhookDestinationCreated,
      options.signal,
    );
  }
  /**
   * Delete Destination
   * Stability: stable.
   * @param destination_id Webhook destination ID (UUID).
   * @param options Query parameters, request fields and cancellation signal.
   * @param options.signal Cancels the call and further retries.
   * @returns Decoded response with header metadata.
   */
  async deleteDestination(
    destination_id: string,
    options: RequestOptions = {},
  ): Promise<models.NoContent> {
    const query = new URLSearchParams();
    return this.#transport.request(
      "DELETE",
      encodePath("/v1/webhooks/destinations/{destination_id}", {
        destination_id: destination_id,
      }),
      query,
      undefined,
      decoders.decodeNoContent,
      options.signal,
    );
  }
  /**
   * Delivery History
   * Stability: stable.
   * @param destination_id Webhook destination ID (UUID).
   * @param options Query parameters, request fields and cancellation signal.
   * @param options.signal Cancels the call and further retries.
   * @param options.cursor Wire parameter.
   * @param options.limit Wire parameter.
   * @returns Decoded response with header metadata.
   */
  async deliveryHistory(
    destination_id: string,
    options: WebhooksDeliveryHistoryOptions = {},
  ): Promise<models.WebhookDeliveriesResponse> {
    const query = new URLSearchParams();
    addQuery(query, "cursor", options.cursor, "single", false, false);
    addQuery(query, "limit", options.limit, "single", false, false);
    return this.#transport.request(
      "GET",
      encodePath("/v1/webhooks/destinations/{destination_id}/deliveries", {
        destination_id: destination_id,
      }),
      query,
      undefined,
      decoders.decodeWebhookDeliveriesResponse,
      options.signal,
    );
  }
  /**
   * Delivery History
   * Stability: stable.
   * @param destination_id Webhook destination ID (UUID).
   * @param options Query parameters, request fields and cancellation signal.
   * @param options.signal Cancels the call and further retries.
   * @param options.cursor Wire parameter.
   * @param options.limit Wire parameter.
   * @returns Items yielded lazily across pages.
   */
  deliveryHistoryIter(
    destination_id: string,
    options: WebhooksDeliveryHistoryOptions = {},
  ): AsyncIterableIterator<models.WebhookDelivery> {
    return iterate(
      async (cursor) => {
        const page = await this.deliveryHistory(destination_id, {
          ...options,
          cursor,
        });
        return { items: page.deliveries, cursor: page.next_cursor };
      },
      options.cursor,
      this.#transport.signal(options.signal),
    );
  }
  /**
   * Get Destination
   * Stability: stable.
   * @param destination_id Webhook destination ID (UUID).
   * @param options Query parameters, request fields and cancellation signal.
   * @param options.signal Cancels the call and further retries.
   * @returns Decoded response with header metadata.
   */
  async getDestination(
    destination_id: string,
    options: RequestOptions = {},
  ): Promise<models.WebhookDestinationResponse> {
    const query = new URLSearchParams();
    return this.#transport.request(
      "GET",
      encodePath("/v1/webhooks/destinations/{destination_id}", {
        destination_id: destination_id,
      }),
      query,
      undefined,
      decoders.decodeWebhookDestinationResponse,
      options.signal,
    );
  }
  /**
   * List Destinations
   * Stability: stable.
   * @param options Query parameters, request fields and cancellation signal.
   * @param options.signal Cancels the call and further retries.
   * @returns Decoded response with header metadata.
   */
  async listDestinations(
    options: RequestOptions = {},
  ): Promise<models.WebhookDestinationList> {
    const query = new URLSearchParams();
    return this.#transport.request(
      "GET",
      encodePath("/v1/webhooks/destinations", {}),
      query,
      undefined,
      decoders.decodeWebhookDestinationList,
      options.signal,
    );
  }
  /**
   * Replay Delivery
   * Stability: stable.
   * @param delivery_id Delivery ID (UUID).
   * @param destination_id Webhook destination ID (UUID).
   * @param options Query parameters, request fields and cancellation signal.
   * @param options.signal Cancels the call and further retries.
   * @returns Decoded response with header metadata.
   */
  async replayDelivery(
    delivery_id: string,
    destination_id: string,
    options: RequestOptions = {},
  ): Promise<models.NoContent> {
    const query = new URLSearchParams();
    return this.#transport.request(
      "POST",
      encodePath(
        "/v1/webhooks/destinations/{destination_id}/deliveries/{delivery_id}/replay",
        { delivery_id: delivery_id, destination_id: destination_id },
      ),
      query,
      undefined,
      decoders.decodeNoContent,
      options.signal,
    );
  }
  /**
   * Rotate Secret
   * Stability: stable.
   * @param destination_id Webhook destination ID (UUID).
   * @param options Query parameters, request fields and cancellation signal.
   * @param options.signal Cancels the call and further retries.
   * @returns Decoded response with header metadata.
   */
  async rotateSecret(
    destination_id: string,
    options: RequestOptions = {},
  ): Promise<models.WebhookDestinationCreated> {
    const query = new URLSearchParams();
    return this.#transport.request(
      "POST",
      encodePath("/v1/webhooks/destinations/{destination_id}/rotate-secret", {
        destination_id: destination_id,
      }),
      query,
      undefined,
      decoders.decodeWebhookDestinationCreated,
      options.signal,
    );
  }
  /**
   * Test Destination
   * Stability: stable.
   * @param destination_id Webhook destination ID (UUID).
   * @param options Query parameters, request fields and cancellation signal.
   * @param options.signal Cancels the call and further retries.
   * @returns Decoded response with header metadata.
   */
  async testDestination(
    destination_id: string,
    options: RequestOptions = {},
  ): Promise<models.WebhookTestResponse> {
    const query = new URLSearchParams();
    return this.#transport.request(
      "POST",
      encodePath("/v1/webhooks/destinations/{destination_id}/test", {
        destination_id: destination_id,
      }),
      query,
      undefined,
      decoders.decodeWebhookTestResponse,
      options.signal,
    );
  }
  /**
   * Update Destination
   * Stability: stable.
   * @param destination_id Webhook destination ID (UUID).
   * @param options Query parameters, request fields and cancellation signal.
   * @param options.signal Cancels the call and further retries.
   * @param options.countries Countries from the active profile's catalogue.
   * @param options.enabled Wire parameter.
   * @param options.families Wire parameter.
   * @param options.url Wire parameter.
   * @returns Decoded response with header metadata.
   */
  async updateDestination(
    destination_id: string,
    options: WebhooksUpdateDestinationOptions,
  ): Promise<models.WebhookDestinationResponse> {
    const query = new URLSearchParams();
    return this.#transport.request(
      "PATCH",
      encodePath("/v1/webhooks/destinations/{destination_id}", {
        destination_id: destination_id,
      }),
      query,
      encodeBody(
        {
          countries: options.countries,
          enabled: options.enabled,
          families: options.families,
          url: options.url,
        },
        ["countries", "enabled", "families", "url"],
        [],
      ),
      decoders.decodeWebhookDestinationResponse,
      options.signal,
    );
  }
}
export class StableOperations {
  readonly agentSignup: AgentSignup;
  readonly calendarSubscriptions: CalendarSubscriptions;
  readonly calendars: Calendars;
  readonly commodities: Commodities;
  readonly companyCalendars: CompanyCalendars;
  readonly economics: Economics;
  readonly equities: Equities;
  readonly events: Events;
  readonly filings: Filings;
  readonly funds: Funds;
  readonly fx: Fx;
  readonly positions: Positions;
  readonly predictions: Predictions;
  readonly sanctions: Sanctions;
  readonly trade: Trade;
  readonly webhooks: Webhooks;
  readonly unstable: UnstableOperations;
  constructor(transport: Transport) {
    this.agentSignup = new AgentSignup(transport);
    this.calendarSubscriptions = new CalendarSubscriptions(transport);
    this.calendars = new Calendars(transport);
    this.commodities = new Commodities(transport);
    this.companyCalendars = new CompanyCalendars(transport);
    this.economics = new Economics(transport);
    this.equities = new Equities(transport);
    this.events = new Events(transport);
    this.filings = new Filings(transport);
    this.funds = new Funds(transport);
    this.fx = new Fx(transport);
    this.positions = new Positions(transport);
    this.predictions = new Predictions(transport);
    this.sanctions = new Sanctions(transport);
    this.trade = new Trade(transport);
    this.webhooks = new Webhooks(transport);
    this.unstable = new UnstableOperations();
  }
}
export class UnstableOperations {}

// Generated from spec/live/openapi.json sha256 d3642d4a0512573ce45acce5bc3c7aff784731b7adcb8f6bac79cc45c8747baf. Do not edit.
// Generated from spec/next/openapi.json sha256 d3642d4a0512573ce45acce5bc3c7aff784731b7adcb8f6bac79cc45c8747baf. Do not edit.
import {
  optional,
  readArray,
  readBool,
  readCursor,
  readDecimal,
  readDecimalItems,
  readDecimalNumber,
  readInt,
  readJsonValue,
  readObject,
  readString,
  unknownValue,
  withMeta,
} from "../decode.js";
import type { ResponseMeta } from "../meta.js";
import type * as models from "./models.js";
export function decodeAgencyRating(value: unknown): models.AgencyRating {
  const data = readObject(value);
  return {
    outlook: optional(data.outlook, readString),
    rated_on: readString(data.rated_on),
    rating: readString(data.rating),
    source_url: readString(data.source_url),
  };
}
export function decodeAgencyRatings(value: unknown): models.AgencyRatings {
  const data = readObject(value);
  return {
    fitch: optional(data.fitch, decodeAgencyRating),
    moodys: optional(data.moodys, decodeAgencyRating),
    sp: optional(data.sp, decodeAgencyRating),
  };
}
export function decodeAgentSignupAccepted(
  value: unknown,
  meta: ResponseMeta = {},
): models.AgentSignupAccepted {
  const data = readObject(value);
  return withMeta(
    {
      api_key: readString(data.api_key),
      expires_at: readString(data.expires_at),
      message: readString(data.message),
      status: readString(data.status),
      trial_credit_micro: readInt(data.trial_credit_micro),
      verify_path: readString(data.verify_path),
    },
    meta,
  );
}
export function decodeAgentSignupBlockRequest(
  value: unknown,
): models.AgentSignupBlockRequest {
  const data = readObject(value);
  return {
    token: readString(data.token),
  };
}
export function decodeAgentSignupBlocked(
  value: unknown,
  meta: ResponseMeta = {},
): models.AgentSignupBlocked {
  const data = readObject(value);
  return withMeta(
    {
      message: readString(data.message),
      status: readString(data.status),
    },
    meta,
  );
}
export function decodeAgentSignupNextStep(
  value: unknown,
): models.AgentSignupNextStep {
  const data = readObject(value);
  return {
    call: readString(data.call),
    what: readString(data.what),
  };
}
export function decodeAgentSignupRequest(
  value: unknown,
): models.AgentSignupRequest {
  const data = readObject(value);
  return {
    agent_name: readString(data.agent_name),
    client: optional(data.client, readString),
    email: readString(data.email),
  };
}
export function decodeAgentSignupStatus(
  value: unknown,
  meta: ResponseMeta = {},
): models.AgentSignupStatus {
  const data = readObject(value);
  return withMeta(
    {
      attempts_left: optional(data.attempts_left, readInt),
      code_expires_at: optional(data.code_expires_at, readString),
      expires_at: optional(data.expires_at, readString),
      next: optional(data.next, (value: unknown) =>
        readArray(value).map((item) => decodeAgentSignupNextStep(item)),
      ),
      state: readString(data.state),
      trial_credit_left_micro: optional(data.trial_credit_left_micro, readInt),
      verified_at: optional(data.verified_at, readString),
    },
    meta,
  );
}
export function decodeAgentSignupVerified(
  value: unknown,
  meta: ResponseMeta = {},
): models.AgentSignupVerified {
  const data = readObject(value);
  return withMeta(
    {
      message: readString(data.message),
      next: ((value: unknown) =>
        readArray(value).map((item) => decodeAgentSignupNextStep(item)))(
        data.next,
      ),
      status: readString(data.status),
    },
    meta,
  );
}
export function decodeAgentSignupVerifyRequest(
  value: unknown,
): models.AgentSignupVerifyRequest {
  const data = readObject(value);
  return {
    code: readString(data.code),
  };
}
export function decodeAsReportedConcept(
  value: unknown,
): models.AsReportedConcept {
  const data = readObject(value);
  return {
    concept: readString(data.concept),
    label: optional(data.label, readString),
    standard_items: ((value: unknown) =>
      readArray(value).map((item) => readString(item)))(data.standard_items),
    taxonomy: readString(data.taxonomy),
    unit: readString(data.unit),
    values: ((value: unknown) =>
      readArray(value).map((item) => decodeAsReportedValue(item)))(data.values),
  };
}
export function decodeAsReportedPage(
  value: unknown,
  meta: ResponseMeta = {},
): models.AsReportedPage {
  const data = readObject(value);
  return withMeta(
    {
      concepts: ((value: unknown) =>
        readArray(value).map((item) => decodeAsReportedConcept(item)))(
        data.concepts,
      ),
    },
    meta,
  );
}
export function decodeAsReportedValue(value: unknown): models.AsReportedValue {
  const data = readObject(value);
  return {
    end: readString(data.end),
    start: optional(data.start, readString),
    value: readDecimal(data.value),
  };
}
export function decodeAverageWagesHistory(
  value: unknown,
  meta: ResponseMeta = {},
): models.AverageWagesHistory {
  const data = readObject(value);
  return withMeta(
    {
      country: readString(data.country),
      currency: optional(data.currency, readString),
      next_cursor: optional(data.next_cursor, readCursor),
      observations: ((value: unknown) =>
        readArray(value).map((item) => decodeAverageWagesObservation(item)))(
        data.observations,
      ),
      series_id: readString(data.series_id),
      source: decodeSeriesSource(data.source),
      unit: readString(data.unit),
    },
    meta,
  );
}
export function decodeAverageWagesLatest(
  value: unknown,
  meta: ResponseMeta = {},
): models.AverageWagesLatest {
  const data = readObject(value);
  return withMeta(
    {
      calculated: optional(data.calculated, (value: unknown) =>
        readArray(value).map((item) => readString(item)),
      ),
      country: readString(data.country),
      currency: optional(data.currency, readString),
      period: readString(data.period),
      release_status: optional(data.release_status, readString),
      released_on: optional(data.released_on, readString),
      series_id: readString(data.series_id),
      source: decodeSeriesSource(data.source),
      status: optional(data.status, readString),
      unit: readString(data.unit),
      value: readDecimal(data.value),
      year_over_year: optional(data.year_over_year, readDecimal),
    },
    meta,
  );
}
export function decodeAverageWagesObservation(
  value: unknown,
): models.AverageWagesObservation {
  const data = readObject(value);
  return {
    calculated: optional(data.calculated, (value: unknown) =>
      readArray(value).map((item) => readString(item)),
    ),
    period: readString(data.period),
    release_status: optional(data.release_status, readString),
    status: optional(data.status, readString),
    value: readDecimal(data.value),
    year_over_year: optional(data.year_over_year, readDecimal),
  };
}
export function decodeBarIndicator(value: unknown): models.BarIndicator {
  const data = readObject(value);
  return {
    adx: optional(data.adx, readDecimal),
    atr: optional(data.atr, readDecimal),
    cci: optional(data.cci, readDecimal),
    d_values: optional(data.d_values, readDecimal),
    divergence: optional(data.divergence, readDecimal),
    dmi: optional(data.dmi, readDecimal),
    ema: optional(data.ema, readDecimal),
    fastdline: optional(data.fastdline, readDecimal),
    fastkline: optional(data.fastkline, readDecimal),
    k_values: optional(data.k_values, readDecimal),
    lband: optional(data.lband, readDecimal),
    macd: optional(data.macd, readDecimal),
    mband: optional(data.mband, readDecimal),
    rsi: optional(data.rsi, readDecimal),
    sar: optional(data.sar, readDecimal),
    signal: optional(data.signal, readDecimal),
    sma: optional(data.sma, readDecimal),
    uband: optional(data.uband, readDecimal),
    wma: optional(data.wma, readDecimal),
  };
}
export function decodeBarIndicatorParameters(
  value: unknown,
): models.BarIndicatorParameters {
  const data = readObject(value);
  return {
    acceleration: optional(data.acceleration, readString),
    fast_dperiod: optional(data.fast_dperiod, readInt),
    fast_kperiod: optional(data.fast_kperiod, readInt),
    fast_period: optional(data.fast_period, readInt),
    function: readString(data.function),
    maximum: optional(data.maximum, readString),
    methodology_url: optional(data.methodology_url, readString),
    period: optional(data.period, readInt),
    signal_period: optional(data.signal_period, readInt),
    slow_dperiod: optional(data.slow_dperiod, readInt),
    slow_kperiod: optional(data.slow_kperiod, readInt),
    slow_period: optional(data.slow_period, readInt),
  };
}
export function decodeBinaryEvent(
  value: unknown,
  meta: ResponseMeta = {},
): models.BinaryEvent {
  const data = readObject(value);
  return withMeta(
    {
      as_of: optional(data.as_of, readString),
      benchmark: optional(data.benchmark, readString),
      closes_at: optional(data.closes_at, readString),
      commodity_key: optional(data.commodity_key, readString),
      event_id: readString(data.event_id),
      labels: optional(data.labels, decodeBinaryLabels),
      price_currency: optional(data.price_currency, readString),
      probability: optional(data.probability, readString),
      question: readString(data.question),
      quotes: ((value: unknown) =>
        readArray(value).map((item) => decodeQuote(item)))(data.quotes),
      release_id: optional(data.release_id, readString),
      resolution: readString(data.resolution),
      resolves_at: optional(data.resolves_at, readString),
      resolves_with: optional(data.resolves_with, readString),
      result: optional(data.result, decodePredictionResult),
      stale: optional(data.stale, readBool),
      status: readString(data.status),
      topic_id: readString(data.topic_id),
      unit: optional(data.unit, readString),
      unit_key: optional(data.unit_key, readString),
      venues: ((value: unknown) =>
        readArray(value).map((item) => decodePredictionVenue(item)))(
        data.venues,
      ),
    },
    meta,
  );
}
export function decodeBinaryLabels(value: unknown): models.BinaryLabels {
  const data = readObject(value);
  return {
    no: readString(data.no),
    yes: readString(data.yes),
  };
}
export function decodeBusinessAddress(value: unknown): models.BusinessAddress {
  const data = readObject(value);
  return {
    city: optional(data.city, readString),
    postal_code: optional(data.postal_code, readString),
    state_or_country: optional(data.state_or_country, readString),
    street: optional(data.street, readString),
    street2: optional(data.street2, readString),
  };
}
export function decodeBusinessConfidenceHistory(
  value: unknown,
  meta: ResponseMeta = {},
): models.BusinessConfidenceHistory {
  const data = readObject(value);
  return withMeta(
    {
      country: readString(data.country),
      currency: optional(data.currency, readString),
      neutral_value: optional(data.neutral_value, readDecimal),
      next_cursor: optional(data.next_cursor, readCursor),
      observations: ((value: unknown) =>
        readArray(value).map((item) => decodeSignedDepthObservation(item)))(
        data.observations,
      ),
      population_scope: readString(data.population_scope),
      seasonal_adjustment: readString(data.seasonal_adjustment),
      series_id: readString(data.series_id),
      source: decodeSeriesSource(data.source),
      statistic: readString(data.statistic),
      survey_id: readString(data.survey_id),
      unit: readString(data.unit),
    },
    meta,
  );
}
export function decodeBusinessConfidenceLatest(
  value: unknown,
  meta: ResponseMeta = {},
): models.BusinessConfidenceLatest {
  const data = readObject(value);
  return withMeta(
    {
      country: readString(data.country),
      currency: optional(data.currency, readString),
      neutral_value: optional(data.neutral_value, readDecimal),
      period: readString(data.period),
      population_scope: readString(data.population_scope),
      release_status: optional(data.release_status, readString),
      released_on: optional(data.released_on, readString),
      seasonal_adjustment: readString(data.seasonal_adjustment),
      series_id: readString(data.series_id),
      source: decodeSeriesSource(data.source),
      statistic: readString(data.statistic),
      status: optional(data.status, readString),
      survey_id: readString(data.survey_id),
      unit: readString(data.unit),
      value: readDecimal(data.value),
    },
    meta,
  );
}
export function decodeBusinessConfidenceSeries(
  value: unknown,
): models.BusinessConfidenceSeries {
  const data = readObject(value);
  return {
    kind: "BusinessConfidenceSeries" as const,
    country: readString(data.country),
    currency: optional(data.currency, readString),
    definition: decodeConfidenceDefinition(data.definition),
    family: readString(data.family),
    first_period: optional(data.first_period, readString),
    frequency: readString(data.frequency),
    is_default: optional(data.is_default, readBool),
    last_period: optional(data.last_period, readString),
    name: readString(data.name),
    series_id: readString(data.series_id),
    unit: readString(data.unit),
  };
}
export function decodeBusinessDays(
  value: unknown,
  meta: ResponseMeta = {},
): models.BusinessDays {
  const data = readObject(value);
  return withMeta(
    {
      add: optional(data.add, readInt),
      business_days: optional(data.business_days, readInt),
      country: readString(data.country),
      date: optional(data.date, readString),
      from: readString(data.from),
      source: readString(data.source),
      to: optional(data.to, readString),
    },
    meta,
  );
}
export function decodeCalculatorIndex(value: unknown): models.CalculatorIndex {
  const data = readObject(value);
  return {
    index_base: readString(data.index_base),
    period: readString(data.period),
    value: readDecimal(data.value),
  };
}
export function decodeCalculatorSource(
  value: unknown,
): models.CalculatorSource {
  const data = readObject(value);
  return {
    distributor: readString(data.distributor),
    publisher: readString(data.publisher),
  };
}
export function decodeCalendarCoverage(
  value: unknown,
): models.CalendarCoverage {
  const data = readObject(value);
  return {
    scope: readString(data.scope),
    subdivision_codes: optional(data.subdivision_codes, (value: unknown) =>
      readArray(value).map((item) => readString(item)),
    ),
  };
}
export function decodeCalendarHoliday(value: unknown): models.CalendarHoliday {
  const data = readObject(value);
  return {
    date: readString(data.date),
    date_status: optional(data.date_status, readString),
    holiday_key: readString(data.holiday_key),
    local_name: optional(data.local_name, readString),
    name: readString(data.name),
    observed: optional(data.observed, readBool),
    scope: readString(data.scope),
    subdivision_codes: optional(data.subdivision_codes, (value: unknown) =>
      readArray(value).map((item) => readString(item)),
    ),
  };
}
export function decodeCalendarHolidays(
  value: unknown,
  meta: ResponseMeta = {},
): models.CalendarHolidays {
  const data = readObject(value);
  return withMeta(
    {
      country: readString(data.country),
      coverage: ((value: unknown) =>
        readArray(value).map((item) => decodeCalendarCoverage(item)))(
        data.coverage,
      ),
      holidays: ((value: unknown) =>
        readArray(value).map((item) => decodeCalendarHoliday(item)))(
        data.holidays,
      ),
    },
    meta,
  );
}
export function decodeCalendarHolidaysOnDate(
  value: unknown,
  meta: ResponseMeta = {},
): models.CalendarHolidaysOnDate {
  const data = readObject(value);
  return withMeta(
    {
      country: readString(data.country),
      coverage: ((value: unknown) =>
        readArray(value).map((item) => decodeCalendarCoverage(item)))(
        data.coverage,
      ),
      holidays: ((value: unknown) =>
        readArray(value).map((item) => decodeCalendarHoliday(item)))(
        data.holidays,
      ),
    },
    meta,
  );
}
export function decodeCalendarNextHoliday(
  value: unknown,
  meta: ResponseMeta = {},
): models.CalendarNextHoliday {
  const data = readObject(value);
  return withMeta(
    {
      country: readString(data.country),
      coverage: ((value: unknown) =>
        readArray(value).map((item) => decodeCalendarCoverage(item)))(
        data.coverage,
      ),
      holiday: optional(data.holiday, decodeCalendarHoliday),
    },
    meta,
  );
}
export function decodeCalendarSource(value: unknown): models.CalendarSource {
  const data = readObject(value);
  return {
    date_basis: optional(data.date_basis, readString),
    last_attempt_failed: readBool(data.last_attempt_failed),
    last_checked_at: optional(data.last_checked_at, readString),
    publisher: optional(data.publisher, readString),
  };
}
export function decodeCalendarSubscriptionCreated(
  value: unknown,
  meta: ResponseMeta = {},
): models.CalendarSubscriptionCreated {
  const data = readObject(value);
  return withMeta(
    {
      expires_at: readString(data.expires_at),
      subscription_id: readString(data.subscription_id),
      url: readString(data.url),
    },
    meta,
  );
}
export function decodeCalendarSubscriptionInput(
  value: unknown,
): models.CalendarSubscriptionInput {
  const data = readObject(value);
  return {
    countries: ((value: unknown) =>
      readArray(value).map((item) => readString(item)))(data.countries),
    end_date: readString(data.end_date),
    families: optional(data.families, (value: unknown) =>
      readArray(value).map((item) => readString(item)),
    ),
    include_holidays: optional(data.include_holidays, readBool),
    include_releases: optional(data.include_releases, readBool),
    scope: optional(data.scope, readString),
    start_date: readString(data.start_date),
  };
}
export function decodeCapitalFlow(
  value: unknown,
  meta: ResponseMeta = {},
): models.CapitalFlow {
  const data = readObject(value);
  return withMeta(
    {
      country: readString(data.country),
      fetched_at: readString(data.fetched_at),
      indicator: readString(data.indicator),
      licence_url: readString(data.licence_url),
      series_id: readString(data.series_id),
      source: readString(data.source),
      source_updated: optional(data.source_updated, readString),
      stale: readBool(data.stale),
      unit: readString(data.unit),
      value: readDecimal(data.value),
      year: readInt(data.year),
    },
    meta,
  );
}
export function decodeCapitalFlowHistory(
  value: unknown,
  meta: ResponseMeta = {},
): models.CapitalFlowHistory {
  const data = readObject(value);
  return withMeta(
    {
      country: readString(data.country),
      fetched_at: readString(data.fetched_at),
      indicator: readString(data.indicator),
      licence_url: readString(data.licence_url),
      observations: ((value: unknown) =>
        readArray(value).map((item) => decodeCapitalFlowValue(item)))(
        data.observations,
      ),
      series_id: readString(data.series_id),
      source: readString(data.source),
      source_updated: optional(data.source_updated, readString),
      stale: readBool(data.stale),
      unit: readString(data.unit),
    },
    meta,
  );
}
export function decodeCapitalFlowValue(
  value: unknown,
): models.CapitalFlowValue {
  const data = readObject(value);
  return {
    value: readDecimal(data.value),
    year: readInt(data.year),
  };
}
export function decodeCatalogueBulkLatest(
  value: unknown,
  meta: ResponseMeta = {},
): models.CatalogueBulkLatest {
  const data = readObject(value);
  return withMeta(
    {
      missing: ((value: unknown) =>
        readArray(value).map((item) => readString(item)))(data.missing),
      observations: ((value: unknown) =>
        readArray(value).map((item) => decodeCatalogueLatest(item)))(
        data.observations,
      ),
    },
    meta,
  );
}
export function decodeCatalogueEntry(value: unknown): models.CatalogueEntry {
  const data = readObject(value);
  return {
    country: optional(data.country, readString),
    first_period: optional(data.first_period, readString),
    frequency: optional(data.frequency, readString),
    id: optional(data.id, readString),
    id_template: optional(data.id_template, readString),
    last_period: optional(data.last_period, readString),
    source: readString(data.source),
    title: readString(data.title),
    unit_label: optional(data.unit_label, readString),
  };
}
export function decodeCatalogueHistory(
  value: unknown,
  meta: ResponseMeta = {},
): models.CatalogueHistory {
  const data = readObject(value);
  return withMeta(
    {
      attribution: readString(data.attribution),
      base_period: optional(data.base_period, readString),
      country: optional(data.country, readString),
      currency: optional(data.currency, readString),
      fetched_at: readString(data.fetched_at),
      frequency: readString(data.frequency),
      id: readString(data.id),
      licence_url: readString(data.licence_url),
      next_cursor: optional(data.next_cursor, readCursor),
      observations: ((value: unknown) =>
        readArray(value).map((item) => decodeResourceObservation(item)))(
        data.observations,
      ),
      scale: optional(data.scale, readString),
      seasonal_adjustment: readString(data.seasonal_adjustment),
      stale: optional(data.stale, readBool),
      title: readString(data.title),
      unit: readString(data.unit),
      unit_label: readString(data.unit_label),
    },
    meta,
  );
}
export function decodeCatalogueLatest(value: unknown): models.CatalogueLatest {
  const data = readObject(value);
  return {
    attribution: readString(data.attribution),
    base_period: optional(data.base_period, readString),
    country: optional(data.country, readString),
    currency: optional(data.currency, readString),
    fetched_at: readString(data.fetched_at),
    first_reported_at: optional(data.first_reported_at, readString),
    frequency: readString(data.frequency),
    id: readString(data.id),
    licence_url: readString(data.licence_url),
    period: readString(data.period),
    released_on: optional(data.released_on, readString),
    scale: optional(data.scale, readString),
    seasonal_adjustment: readString(data.seasonal_adjustment),
    stale: optional(data.stale, readBool),
    status: optional(data.status, readString),
    title: readString(data.title),
    unit: readString(data.unit),
    unit_label: readString(data.unit_label),
    value: readDecimal(data.value),
  };
}
export function decodeCatalogueSearchPage(
  value: unknown,
  meta: ResponseMeta = {},
): models.CatalogueSearchPage {
  const data = readObject(value);
  return withMeta(
    {
      next_cursor: optional(data.next_cursor, readCursor),
      results: ((value: unknown) =>
        readArray(value).map((item) => decodeCatalogueEntry(item)))(
        data.results,
      ),
    },
    meta,
  );
}
export function decodeCatalogueSeries(
  value: unknown,
  meta: ResponseMeta = {},
): models.CatalogueSeries {
  const data = readObject(value);
  return withMeta(
    {
      attribution: readString(data.attribution),
      base_period: optional(data.base_period, readString),
      country: optional(data.country, readString),
      currency: optional(data.currency, readString),
      fetched_at: readString(data.fetched_at),
      first_period: readString(data.first_period),
      frequency: readString(data.frequency),
      id: readString(data.id),
      last_period: readString(data.last_period),
      licence_url: readString(data.licence_url),
      scale: optional(data.scale, readString),
      seasonal_adjustment: readString(data.seasonal_adjustment),
      stale: optional(data.stale, readBool),
      title: readString(data.title),
      unit: readString(data.unit),
      unit_label: readString(data.unit_label),
    },
    meta,
  );
}
export function decodeCentralBankBalanceSheet(
  value: unknown,
  meta: ResponseMeta = {},
): models.CentralBankBalanceSheet {
  const data = readObject(value);
  return withMeta(
    {
      country: readString(data.country),
      currency: readString(data.currency),
      period: readString(data.period),
      released_on: readString(data.released_on),
      scale: readString(data.scale),
      value: readDecimal(data.value),
    },
    meta,
  );
}
export function decodeCentralBankMeeting(
  value: unknown,
): models.CentralBankMeeting {
  const data = readObject(value);
  return {
    ends_on: readString(data.ends_on),
    kind: readString(data.kind),
    starts_on: optional(data.starts_on, readString),
  };
}
export function decodeCentralBankReserves(
  value: unknown,
  meta: ResponseMeta = {},
): models.CentralBankReserves {
  const data = readObject(value);
  return withMeta(
    {
      country: readString(data.country),
      currency: readString(data.currency),
      period: readString(data.period),
      released_on: readString(data.released_on),
      scale: readString(data.scale),
      value: readDecimal(data.value),
    },
    meta,
  );
}
export function decodeCommodityBar(value: unknown): models.CommodityBar {
  const data = readObject(value);
  return {
    close: readDecimal(data.close),
    high: optional(data.high, readDecimal),
    low: optional(data.low, readDecimal),
    open: optional(data.open, readDecimal),
    timestamp: readString(data.timestamp),
  };
}
export function decodeCommodityBars(
  value: unknown,
  meta: ResponseMeta = {},
): models.CommodityBars {
  const data = readObject(value);
  return withMeta(
    {
      bars: ((value: unknown) =>
        readArray(value).map((item) => decodeCommodityBar(item)))(data.bars),
      benchmark: optional(data.benchmark, readString),
      commodity_key: readString(data.commodity_key),
      currency: readString(data.currency),
      end: optional(data.end, readString),
      next_cursor: optional(data.next_cursor, readCursor),
      start: optional(data.start, readString),
      symbol: readString(data.symbol),
      unit: readString(data.unit),
      unit_key: readString(data.unit_key),
    },
    meta,
  );
}
export function decodeCommodityOilPalmFfbAgePrice(
  value: unknown,
): models.CommodityOilPalmFfbAgePrice {
  const data = readObject(value);
  return {
    price: readDecimal(data.price),
    tree_age_max_years: readInt(data.tree_age_max_years),
    tree_age_min_years: readInt(data.tree_age_min_years),
  };
}
export function decodeCommoditySpot(
  value: unknown,
  meta: ResponseMeta = {},
): models.CommoditySpot {
  const data = readObject(value);
  return withMeta(
    {
      benchmark: optional(data.benchmark, readString),
      commodity_key: readString(data.commodity_key),
      currency: readString(data.currency),
      price: readDecimal(data.price),
      stale: readBool(data.stale),
      symbol: readString(data.symbol),
      timestamp: readString(data.timestamp),
      unit: readString(data.unit),
      unit_key: readString(data.unit_key),
    },
    meta,
  );
}
export function decodeCompanyFund(value: unknown): models.CompanyFund {
  const data = readObject(value);
  return {
    amendment: optional(data.amendment, readBool),
    as_of: readString(data.as_of),
    asset_category: readString(data.asset_category),
    asset_class: readString(data.asset_class),
    balance: optional(data.balance, readDecimal),
    balance_unit: optional(data.balance_unit, readString),
    country: optional(data.country, readString),
    currency: optional(data.currency, readString),
    debt: optional(data.debt, decodeDebtTerms),
    derivative_type: optional(data.derivative_type, readString),
    exchange_rate: optional(data.exchange_rate, readDecimal),
    fair_value_level: optional(data.fair_value_level, readString),
    filed: readString(data.filed),
    filing_id: readString(data.filing_id),
    form: readString(data.form),
    fund: optional(data.fund, readString),
    fund_id: readString(data.fund_id),
    isin: optional(data.isin, readString),
    issuer: readString(data.issuer),
    issuer_type: optional(data.issuer_type, readString),
    lei: optional(data.lei, readString),
    net_assets: optional(data.net_assets, readDecimal),
    percent_of_net_assets: optional(data.percent_of_net_assets, readDecimal),
    position: optional(data.position, readString),
    registrant: optional(data.registrant, readString),
    restricted: optional(data.restricted, readBool),
    securities_lending: optional(
      data.securities_lending,
      decodeSecuritiesLending,
    ),
    tickers: ((value: unknown) =>
      readArray(value).map((item) => readString(item)))(data.tickers),
    title: optional(data.title, readString),
    value: optional(data.value, readDecimal),
    value_currency: optional(data.value_currency, readString),
  };
}
export function decodeCompanyFundsPage(
  value: unknown,
  meta: ResponseMeta = {},
): models.CompanyFundsPage {
  const data = readObject(value);
  return withMeta(
    {
      built_at: optional(data.built_at, readString),
      funds: ((value: unknown) =>
        readArray(value).map((item) => decodeCompanyFund(item)))(data.funds),
      id: readString(data.id),
      next_cursor: optional(data.next_cursor, readCursor),
      period: optional(data.period, readString),
      periods: ((value: unknown) =>
        readArray(value).map((item) => readString(item)))(data.periods),
    },
    meta,
  );
}
export function decodeCompanyIndustry(value: unknown): models.CompanyIndustry {
  const data = readObject(value);
  return {
    industry: optional(data.industry, readString),
    isic: optional(data.isic, readString),
    sector: optional(data.sector, readString),
    source_code: optional(data.source_code, readString),
    source_scheme: optional(data.source_scheme, readString),
  };
}
export function decodeCompanyNameSpan(value: unknown): models.CompanyNameSpan {
  const data = readObject(value);
  return {
    from: optional(data.from, readString),
    name: readString(data.name),
    to: optional(data.to, readString),
  };
}
export function decodeCompanyRelation(value: unknown): models.CompanyRelation {
  const data = readObject(value);
  return {
    id: readString(data.id),
    kind: readString(data.kind),
  };
}
export function decodeCompanySearchHit(
  value: unknown,
): models.CompanySearchHit {
  const data = readObject(value);
  return {
    code: optional(data.code, readString),
    country: optional(data.country, readString),
    delisted: optional(data.delisted, readBool),
    former_code: optional(data.former_code, readBool),
    former_name: optional(data.former_name, readString),
    id: readString(data.id),
    matched: optional(data.matched, readString),
    mic: optional(data.mic, readString),
    name: readString(data.name),
  };
}
export function decodeCompanySearchPage(
  value: unknown,
  meta: ResponseMeta = {},
): models.CompanySearchPage {
  const data = readObject(value);
  return withMeta(
    {
      companies: ((value: unknown) =>
        readArray(value).map((item) => decodeCompanySearchHit(item)))(
        data.companies,
      ),
      coverage: optional(data.coverage, (value: unknown) =>
        readArray(value).map((item) => decodeRegistryCoverage(item)),
      ),
    },
    meta,
  );
}
export function decodeCompanySecurity(value: unknown): models.CompanySecurity {
  const data = readObject(value);
  return {
    adr_ratio: optional(data.adr_ratio, readDecimal),
    class: readString(data.class),
    figi: optional(data.figi, readString),
    isin: optional(data.isin, readString),
    listings: ((value: unknown) =>
      readArray(value).map((item) => decodeSecurityListing(item)))(
      data.listings,
    ),
    primary: optional(data.primary, readBool),
    title: optional(data.title, readString),
    type: readString(data.type),
  };
}
export function decodeCompanyWithListings(
  value: unknown,
  meta: ResponseMeta = {},
): models.CompanyWithListings {
  const data = readObject(value);
  return withMeta(
    {
      country: optional(data.country, readString),
      delisted: optional(data.delisted, readBool),
      fiscal_year_end: optional(data.fiscal_year_end, readString),
      id: readString(data.id),
      industry: optional(data.industry, decodeCompanyIndustry),
      jp_corporate_number: optional(data.jp_corporate_number, readString),
      lei: optional(data.lei, readString),
      listings: optional(data.listings, (value: unknown) =>
        readArray(value).map((item) => readString(item)),
      ),
      name: readString(data.name),
      names: ((value: unknown) =>
        readArray(value).map((item) => decodeCompanyNameSpan(item)))(
        data.names,
      ),
      related: ((value: unknown) =>
        readArray(value).map((item) => decodeCompanyRelation(item)))(
        data.related,
      ),
      securities: ((value: unknown) =>
        readArray(value).map((item) => decodeCompanySecurity(item)))(
        data.securities,
      ),
      standard: optional(data.standard, readString),
      standard_variant: optional(data.standard_variant, readString),
      status_date: optional(data.status_date, readString),
    },
    meta,
  );
}
export function decodeComposition(value: unknown): models.Composition {
  const data = readObject(value);
  return {
    asset_class: readString(data.asset_class),
    holdings: readInt(data.holdings),
    percent_of_net_assets: optional(data.percent_of_net_assets, readDecimal),
    value: optional(data.value, readDecimal),
  };
}
export function decodeConfidenceDefinition(
  value: unknown,
): models.ConfidenceDefinition {
  const data = readObject(value);
  return {
    neutral_value: optional(data.neutral_value, readDecimal),
    population_scope: readString(data.population_scope),
    seasonal_adjustment: readString(data.seasonal_adjustment),
    statistic: readString(data.statistic),
    survey_id: readString(data.survey_id),
  };
}
export function decodeConsumerConfidenceHistory(
  value: unknown,
  meta: ResponseMeta = {},
): models.ConsumerConfidenceHistory {
  const data = readObject(value);
  return withMeta(
    {
      country: readString(data.country),
      currency: optional(data.currency, readString),
      neutral_value: optional(data.neutral_value, readDecimal),
      next_cursor: optional(data.next_cursor, readCursor),
      observations: ((value: unknown) =>
        readArray(value).map((item) => decodeSignedDepthObservation(item)))(
        data.observations,
      ),
      population_scope: readString(data.population_scope),
      seasonal_adjustment: readString(data.seasonal_adjustment),
      series_id: readString(data.series_id),
      source: decodeSeriesSource(data.source),
      statistic: readString(data.statistic),
      survey_id: readString(data.survey_id),
      unit: readString(data.unit),
    },
    meta,
  );
}
export function decodeConsumerConfidenceLatest(
  value: unknown,
  meta: ResponseMeta = {},
): models.ConsumerConfidenceLatest {
  const data = readObject(value);
  return withMeta(
    {
      country: readString(data.country),
      currency: optional(data.currency, readString),
      neutral_value: optional(data.neutral_value, readDecimal),
      period: readString(data.period),
      population_scope: readString(data.population_scope),
      release_status: optional(data.release_status, readString),
      released_on: optional(data.released_on, readString),
      seasonal_adjustment: readString(data.seasonal_adjustment),
      series_id: readString(data.series_id),
      source: decodeSeriesSource(data.source),
      statistic: readString(data.statistic),
      status: optional(data.status, readString),
      survey_id: readString(data.survey_id),
      unit: readString(data.unit),
      value: readDecimal(data.value),
    },
    meta,
  );
}
export function decodeConsumerConfidenceSeries(
  value: unknown,
): models.ConsumerConfidenceSeries {
  const data = readObject(value);
  return {
    kind: "ConsumerConfidenceSeries" as const,
    country: readString(data.country),
    currency: optional(data.currency, readString),
    definition: decodeConfidenceDefinition(data.definition),
    family: readString(data.family),
    first_period: optional(data.first_period, readString),
    frequency: readString(data.frequency),
    is_default: optional(data.is_default, readBool),
    last_period: optional(data.last_period, readString),
    name: readString(data.name),
    series_id: readString(data.series_id),
    unit: readString(data.unit),
  };
}
export function decodeConvertDatesResponse(
  value: unknown,
  meta: ResponseMeta = {},
): models.ConvertDatesResponse {
  const data = readObject(value);
  return withMeta(
    {
      bengali: optional(data.bengali, decodeSolarDate),
      chinese: optional(data.chinese, decodeLunisolarDate),
      date: readString(data.date),
      hijri: optional(data.hijri, decodeHijriDate),
      hindu: optional(data.hindu, decodeHinduDate),
      indian_national: optional(data.indian_national, decodeSolarDate),
      japanese: optional(data.japanese, decodeJapaneseDate),
      korean: optional(data.korean, decodeLunisolarDate),
      malayalam: optional(data.malayalam, decodeSolarDate),
      nepali: optional(data.nepali, decodeSolarDate),
      odia: optional(data.odia, decodeSolarDate),
      persian: optional(data.persian, decodePersianDate),
      tamil: optional(data.tamil, decodeSolarDate),
      vietnamese: optional(data.vietnamese, decodeLunisolarDate),
    },
    meta,
  );
}
export function decodeCoreInflation(
  value: unknown,
  meta: ResponseMeta = {},
): models.CoreInflation {
  const data = readObject(value);
  return withMeta(
    {
      calculated: optional(data.calculated, (value: unknown) =>
        readArray(value).map((item) => readString(item)),
      ),
      country: readString(data.country),
      index_base: readString(data.index_base),
      month_over_month: optional(data.month_over_month, readDecimal),
      month_over_month_seasonally_adjusted: optional(
        data.month_over_month_seasonally_adjusted,
        readBool,
      ),
      period: readString(data.period),
      quarter_over_quarter: optional(data.quarter_over_quarter, readDecimal),
      quarter_over_quarter_seasonally_adjusted: optional(
        data.quarter_over_quarter_seasonally_adjusted,
        readBool,
      ),
      released_on: readString(data.released_on),
      seasonally_adjusted_value: optional(
        data.seasonally_adjusted_value,
        readDecimal,
      ),
      source: optional(data.source, decodeSeriesSource),
      value: readDecimal(data.value),
      year_over_year: optional(data.year_over_year, readDecimal),
    },
    meta,
  );
}
export function decodeCoreInflationHistory(
  value: unknown,
  meta: ResponseMeta = {},
): models.CoreInflationHistory {
  const data = readObject(value);
  return withMeta(
    {
      country: readString(data.country),
      index_base: readString(data.index_base),
      next_cursor: optional(data.next_cursor, readCursor),
      observations: ((value: unknown) =>
        readArray(value).map((item) => decodeCoreInflationObservation(item)))(
        data.observations,
      ),
      source: optional(data.source, decodeSeriesSource),
    },
    meta,
  );
}
export function decodeCoreInflationObservation(
  value: unknown,
): models.CoreInflationObservation {
  const data = readObject(value);
  return {
    calculated: optional(data.calculated, (value: unknown) =>
      readArray(value).map((item) => readString(item)),
    ),
    month_over_month: optional(data.month_over_month, readDecimal),
    month_over_month_seasonally_adjusted: optional(
      data.month_over_month_seasonally_adjusted,
      readBool,
    ),
    period: readString(data.period),
    quarter_over_quarter: optional(data.quarter_over_quarter, readDecimal),
    quarter_over_quarter_seasonally_adjusted: optional(
      data.quarter_over_quarter_seasonally_adjusted,
      readBool,
    ),
    seasonally_adjusted_value: optional(
      data.seasonally_adjusted_value,
      readDecimal,
    ),
    value: readDecimal(data.value),
    year_over_year: optional(data.year_over_year, readDecimal),
  };
}
export function decodeCostBenchmark(value: unknown): models.CostBenchmark {
  const data = readObject(value);
  return {
    default: optional(data.default, readBool),
    id: readString(data.id),
  };
}
export function decodeCostBeta(value: unknown): models.CostBeta {
  const data = readObject(value);
  return {
    adjusted: readDecimal(data.adjusted),
    benchmark: decodeCostBenchmark(data.benchmark),
    end: readString(data.end),
    frequency: readString(data.frequency),
    observations: readInt(data.observations),
    r_squared: readDecimal(data.r_squared),
    raw: readDecimal(data.raw),
    start: readString(data.start),
    std_error: readDecimal(data.std_error),
    used: readString(data.used),
    window: readString(data.window),
  };
}
export function decodeCostEquityRiskPremium(
  value: unknown,
): models.CostEquityRiskPremium {
  const data = readObject(value);
  return {
    as_of: optional(data.as_of, readString),
    basis: optional(data.basis, readString),
    country: optional(data.country, readString),
    rate: readDecimal(data.rate),
    source: readString(data.source),
  };
}
export function decodeCostOfDebt(value: unknown): models.CostOfDebt {
  const data = readObject(value);
  return {
    after_tax: optional(data.after_tax, readDecimal),
    average_debt: readDecimal(data.average_debt),
    basis: readString(data.basis),
    closing_debt: readDecimal(data.closing_debt),
    default_spread: optional(data.default_spread, readDecimal),
    interest_coverage: optional(data.interest_coverage, readDecimal),
    interest_expense: readDecimal(data.interest_expense),
    opening_debt: optional(data.opening_debt, readDecimal),
    period: readString(data.period),
    period_end: readString(data.period_end),
    pre_tax: readDecimal(data.pre_tax),
    table: optional(data.table, readString),
    table_update: optional(data.table_update, readString),
    table_url: optional(data.table_url, readString),
  };
}
export function decodeCostRiskFree(value: unknown): models.CostRiskFree {
  const data = readObject(value);
  return {
    as_of: optional(data.as_of, readString),
    basis: readString(data.basis),
    country: optional(data.country, readString),
    curve_type: optional(data.curve_type, readString),
    maturity: optional(data.maturity, readString),
    rate: readDecimal(data.rate),
    source: readString(data.source),
    tenor: optional(data.tenor, readString),
  };
}
export function decodeCostTaxRate(value: unknown): models.CostTaxRate {
  const data = readObject(value);
  return {
    basis: readString(data.basis),
    country: optional(data.country, readString),
    rate: readDecimal(data.rate),
    source: readString(data.source),
    table: optional(data.table, readString),
    table_update: optional(data.table_update, readString),
    table_url: optional(data.table_url, readString),
  };
}
export function decodeCostWarning(value: unknown): models.CostWarning {
  const data = readObject(value);
  return {
    code: readString(data.code),
    message: readString(data.message),
  };
}
export function decodeCostWeights(value: unknown): models.CostWeights {
  const data = readObject(value);
  return {
    debt: readDecimal(data.debt),
    equity: readDecimal(data.equity),
    market_cap: readDecimal(data.market_cap),
    market_cap_as_of: readString(data.market_cap_as_of),
    total_debt: readDecimal(data.total_debt),
    total_debt_as_of: readString(data.total_debt_as_of),
  };
}
export function decodeCountryProfile(
  value: unknown,
  meta: ResponseMeta = {},
): models.CountryProfile {
  const data = readObject(value);
  return withMeta(
    {
      alpha2: readString(data.alpha2),
      corporate_tax_rate: optional(
        data.corporate_tax_rate,
        decodeProfileFigure,
      ),
      country: readString(data.country),
      credit_rating: optional(data.credit_rating, decodeProfileFigure),
      currency: optional(data.currency, decodeProfileCurrency),
      gdp: optional(data.gdp, decodeProfileFigure),
      inflation: optional(data.inflation, decodeProfileFigure),
      minimum_wage: optional(data.minimum_wage, decodeProfileFigure),
      name: readString(data.name),
      numeric: readString(data.numeric),
      policy_rate: optional(data.policy_rate, decodeProfileFigure),
      population: optional(data.population, decodeProfileFigure),
      vat_rate: optional(data.vat_rate, decodeProfileFigure),
    },
    meta,
  );
}
export function decodeCpi(value: unknown, meta: ResponseMeta = {}): models.Cpi {
  const data = readObject(value);
  return withMeta(
    {
      classification: optional(data.classification, readString),
      country: readString(data.country),
      index_base: readString(data.index_base),
      period: readString(data.period),
      released_on: readString(data.released_on),
      source: optional(data.source, decodeSeriesSource),
      value: readDecimal(data.value),
    },
    meta,
  );
}
export function decodeCpiCategories(
  value: unknown,
  meta: ResponseMeta = {},
): models.CpiCategories {
  const data = readObject(value);
  return withMeta(
    {
      categories: ((value: unknown) =>
        readArray(value).map((item) => decodeCpiCategory(item)))(
        data.categories,
      ),
      country: readString(data.country),
      period: readString(data.period),
      released_on: readString(data.released_on),
      source: optional(data.source, decodeSeriesSource),
    },
    meta,
  );
}
export function decodeCpiCategoriesHistory(
  value: unknown,
  meta: ResponseMeta = {},
): models.CpiCategoriesHistory {
  const data = readObject(value);
  return withMeta(
    {
      country: readString(data.country),
      next_cursor: optional(data.next_cursor, readCursor),
      observations: ((value: unknown) =>
        readArray(value).map((item) => decodeCpiCategoriesMonth(item)))(
        data.observations,
      ),
      source: optional(data.source, decodeSeriesSource),
    },
    meta,
  );
}
export function decodeCpiCategoriesMonth(
  value: unknown,
): models.CpiCategoriesMonth {
  const data = readObject(value);
  return {
    categories: ((value: unknown) =>
      readArray(value).map((item) => decodeCpiCategory(item)))(data.categories),
    period: readString(data.period),
  };
}
export function decodeCpiCategory(value: unknown): models.CpiCategory {
  const data = readObject(value);
  return {
    calculated: optional(data.calculated, (value: unknown) =>
      readArray(value).map((item) => readString(item)),
    ),
    category: readString(data.category),
    index_base: readString(data.index_base),
    value: readDecimal(data.value),
    year_over_year: optional(data.year_over_year, readDecimal),
  };
}
export function decodeCpiHistory(
  value: unknown,
  meta: ResponseMeta = {},
): models.CpiHistory {
  const data = readObject(value);
  return withMeta(
    {
      as_of: optional(data.as_of, readString),
      classification: optional(data.classification, readString),
      country: readString(data.country),
      frequency: optional(data.frequency, readString),
      index_base: readString(data.index_base),
      next_cursor: optional(data.next_cursor, readCursor),
      observations: ((value: unknown) =>
        readArray(value).map((item) => decodeCpiHistoryObservation(item)))(
        data.observations,
      ),
      source: optional(data.source, decodeSeriesSource),
      start: optional(data.start, readString),
    },
    meta,
  );
}
export function decodeCpiHistoryObservation(
  value: unknown,
): models.CpiHistoryObservation {
  const data = readObject(value);
  return {
    first_reported_at: optional(data.first_reported_at, readString),
    period: readString(data.period),
    value: readDecimal(data.value),
  };
}
export function decodeCreditRating(
  value: unknown,
  meta: ResponseMeta = {},
): models.CreditRating {
  const data = readObject(value);
  return withMeta(
    {
      agency_ratings: decodeAgencyRatings(data.agency_ratings),
      country: readString(data.country),
      default_spread: readDecimal(data.default_spread),
      rating: optional(data.rating, readString),
      scale: optional(data.scale, readString),
      source: optional(data.source, readString),
      table_update: readString(data.table_update),
    },
    meta,
  );
}
export function decodeCreditRatingList(
  value: unknown,
  meta: ResponseMeta = {},
): models.CreditRatingList {
  const data = readObject(value);
  return withMeta(
    {
      countries: ((value: unknown) =>
        readArray(value).map((item) => decodeCreditRating(item)))(
        data.countries,
      ),
    },
    meta,
  );
}
export function decodeCurrencyEntry(value: unknown): models.CurrencyEntry {
  const data = readObject(value);
  return {
    code: readString(data.code),
    countries: ((value: unknown) =>
      readArray(value).map((item) => readString(item)))(data.countries),
    decimals: readInt(data.decimals),
    name: readString(data.name),
    numeric: readString(data.numeric),
    source: readString(data.source),
    symbol: readString(data.symbol),
  };
}
export function decodeCurrencyList(
  value: unknown,
  meta: ResponseMeta = {},
): models.CurrencyList {
  const data = readObject(value);
  return withMeta(
    {
      currencies: ((value: unknown) =>
        readArray(value).map((item) => decodeCurrencyEntry(item)))(
        data.currencies,
      ),
    },
    meta,
  );
}
export function decodeCurrentAccountDefinition(
  value: unknown,
): models.CurrentAccountDefinition {
  const data = readObject(value);
  return {
    accounting_standard: readString(data.accounting_standard),
    time_basis: optional(data.time_basis, readString),
  };
}
export function decodeCurrentAccountHistory(
  value: unknown,
  meta: ResponseMeta = {},
): models.CurrentAccountHistory {
  const data = readObject(value);
  return withMeta(
    {
      accounting_standard: readString(data.accounting_standard),
      country: readString(data.country),
      currency: optional(data.currency, readString),
      next_cursor: optional(data.next_cursor, readCursor),
      observations: ((value: unknown) =>
        readArray(value).map((item) => decodeSignedDepthObservation(item)))(
        data.observations,
      ),
      series_id: readString(data.series_id),
      source: decodeSeriesSource(data.source),
      time_basis: readString(data.time_basis),
      unit: readString(data.unit),
    },
    meta,
  );
}
export function decodeCurrentAccountLatest(
  value: unknown,
  meta: ResponseMeta = {},
): models.CurrentAccountLatest {
  const data = readObject(value);
  return withMeta(
    {
      accounting_standard: readString(data.accounting_standard),
      country: readString(data.country),
      currency: optional(data.currency, readString),
      period: readString(data.period),
      release_status: optional(data.release_status, readString),
      series_id: readString(data.series_id),
      source: decodeSeriesSource(data.source),
      status: optional(data.status, readString),
      time_basis: readString(data.time_basis),
      unit: readString(data.unit),
      value: readDecimal(data.value),
    },
    meta,
  );
}
export function decodeCurrentAccountSeries(
  value: unknown,
): models.CurrentAccountSeries {
  const data = readObject(value);
  return {
    kind: "CurrentAccountSeries" as const,
    country: readString(data.country),
    currency: optional(data.currency, readString),
    definition: decodeCurrentAccountDefinition(data.definition),
    family: readString(data.family),
    first_period: optional(data.first_period, readString),
    frequency: readString(data.frequency),
    is_default: optional(data.is_default, readBool),
    last_period: optional(data.last_period, readString),
    name: readString(data.name),
    series_id: readString(data.series_id),
    unit: readString(data.unit),
  };
}
export function decodeDebtTerms(value: unknown): models.DebtTerms {
  const data = readObject(value);
  return {
    contingent_convertible: optional(data.contingent_convertible, readBool),
    coupon_kind: optional(data.coupon_kind, readString),
    coupon_rate: optional(data.coupon_rate, readDecimal),
    in_default: optional(data.in_default, readBool),
    interest_in_arrears: optional(data.interest_in_arrears, readBool),
    mandatory_convertible: optional(data.mandatory_convertible, readBool),
    maturity_date: optional(data.maturity_date, readString),
    paid_in_kind: optional(data.paid_in_kind, readBool),
  };
}
export function decodeDecisionFromUnion(
  value: unknown,
): models.DecisionFromUnion {
  const data = readObject(value);
  return {
    member_since: readString(data.member_since),
    note: readString(data.note),
    union: readString(data.union),
  };
}
export function decodeDecisionQuote(value: unknown): models.DecisionQuote {
  const data = readObject(value);
  return {
    text: readString(data.text),
    url: readString(data.url),
  };
}
export function decodeDecisionRate(value: unknown): models.DecisionRate {
  const data = readObject(value);
  return {
    instrument_label: readString(data.instrument_label),
    lower_bound: optional(data.lower_bound, readDecimal),
    rate: optional(data.rate, readDecimal),
    rate_source: readString(data.rate_source),
    role: readString(data.role),
    upper_bound: optional(data.upper_bound, readDecimal),
  };
}
export function decodeDeflatorSeries(value: unknown): models.DeflatorSeries {
  const data = readObject(value);
  return {
    kind: "DeflatorSeries" as const,
    country: readString(data.country),
    currency: optional(data.currency, readString),
    definition: decodeIndexDefinition(data.definition),
    family: readString(data.family),
    first_period: optional(data.first_period, readString),
    frequency: readString(data.frequency),
    is_default: optional(data.is_default, readBool),
    last_period: optional(data.last_period, readString),
    name: readString(data.name),
    series_id: readString(data.series_id),
    unit: readString(data.unit),
  };
}
export function decodeDeliveryEvent(value: unknown): models.DeliveryEvent {
  const data = readObject(value);
  return {
    country: readString(data.country),
    cursor: readString(data.cursor),
    event_id: readString(data.event_id),
    family: readString(data.family),
    holiday_generation: optional(data.holiday_generation, readInt),
    holiday_year: optional(data.holiday_year, readInt),
    recorded_at: readString(data.recorded_at),
    release_id: optional(data.release_id, readString),
    resource_id: optional(data.resource_id, readString),
    resource_version: optional(data.resource_version, readString),
    type: readString(data.type),
  };
}
export function decodeDepthObservation(
  value: unknown,
): models.DepthObservation {
  const data = readObject(value);
  return {
    period: readString(data.period),
    release_status: optional(data.release_status, readString),
    status: optional(data.status, readString),
    value: readDecimal(data.value),
  };
}
export function decodeDividendsCalendar(
  value: unknown,
  meta: ResponseMeta = {},
): models.DividendsCalendar {
  const data = readObject(value);
  return withMeta(
    {
      days_not_loaded: optional(data.days_not_loaded, (value: unknown) =>
        readArray(value).map((item) => readString(item)),
      ),
      entries: ((value: unknown) =>
        readArray(value).map((item) => decodeDividendsCalendarEntry(item)))(
        data.entries,
      ),
      next_cursor: optional(data.next_cursor, readCursor),
    },
    meta,
  );
}
export function decodeDividendsCalendarEntry(
  value: unknown,
): models.DividendsCalendarEntry {
  const data = readObject(value);
  return {
    amount: readDecimal(data.amount),
    currency: readString(data.currency),
    declaration_date: optional(data.declaration_date, readString),
    ex_date: readString(data.ex_date),
    id: readString(data.id),
    name: readString(data.name),
    pay_date: optional(data.pay_date, readString),
    symbol: readString(data.symbol),
    type: optional(data.type, readString),
  };
}
export function decodeEarnings(value: unknown): models.Earnings {
  const data = readObject(value);
  return {
    calculated: optional(data.calculated, (value: unknown) =>
      readArray(value).map((item) => readString(item)),
    ),
    currency: optional(data.currency, readString),
    employees: readString(data.employees),
    index_base: optional(data.index_base, readString),
    month_over_month: optional(data.month_over_month, readDecimal),
    period_basis: readString(data.period_basis),
    quarter_over_quarter: optional(data.quarter_over_quarter, readDecimal),
    seasonally_adjusted: readBool(data.seasonally_adjusted),
    sector: readString(data.sector),
    unit: readString(data.unit),
    value: readDecimal(data.value),
    year_over_year: optional(data.year_over_year, readDecimal),
  };
}
export function decodeEarningsCalendar(
  value: unknown,
  meta: ResponseMeta = {},
): models.EarningsCalendar {
  const data = readObject(value);
  return withMeta(
    {
      days_not_loaded: optional(data.days_not_loaded, (value: unknown) =>
        readArray(value).map((item) => readString(item)),
      ),
      entries: ((value: unknown) =>
        readArray(value).map((item) => decodeEarningsCalendarEntry(item)))(
        data.entries,
      ),
      next_cursor: optional(data.next_cursor, readCursor),
    },
    meta,
  );
}
export function decodeEarningsCalendarEntry(
  value: unknown,
): models.EarningsCalendarEntry {
  const data = readObject(value);
  return {
    date: readString(data.date),
    eps_estimate: optional(data.eps_estimate, readDecimal),
    id: readString(data.id),
    name: readString(data.name),
    revenue_actual: optional(data.revenue_actual, readDecimal),
    revenue_estimate: optional(data.revenue_estimate, readDecimal),
    symbol: readString(data.symbol),
  };
}
export function decodeEarningsSeries(value: unknown): models.EarningsSeries {
  const data = readObject(value);
  return {
    kind: "EarningsSeries" as const,
    country: readString(data.country),
    currency: optional(data.currency, readString),
    definition: decodeEarningsSeriesDefinition(data.definition),
    family: readString(data.family),
    first_period: optional(data.first_period, readString),
    frequency: readString(data.frequency),
    is_default: optional(data.is_default, readBool),
    last_period: optional(data.last_period, readString),
    name: readString(data.name),
    series_id: readString(data.series_id),
    unit: readString(data.unit),
  };
}
export function decodeEarningsSeriesDefinition(
  value: unknown,
): models.EarningsSeriesDefinition {
  const data = readObject(value);
  return {
    aggregation: optional(data.aggregation, readString),
    base_period: optional(data.base_period, readString),
    base_value: optional(data.base_value, readDecimal),
    earnings_basis: readString(data.earnings_basis),
    population_scope: readString(data.population_scope),
    price_basis: optional(data.price_basis, readString),
    reference_period: optional(data.reference_period, readString),
    seasonal_adjustment: readString(data.seasonal_adjustment),
    statistic: readString(data.statistic),
    time_basis: optional(data.time_basis, readString),
  };
}
export function decodeEconomicCalendar(
  value: unknown,
  meta: ResponseMeta = {},
): models.EconomicCalendar {
  const data = readObject(value);
  return withMeta(
    {
      next_cursor: optional(data.next_cursor, readCursor),
      releases: ((value: unknown) =>
        readArray(value).map((item) => decodeEconomicReleaseSummary(item)))(
        data.releases,
      ),
      sources: optional(data.sources, (value: unknown) =>
        readArray(value).map((item) => decodeCalendarSource(item)),
      ),
    },
    meta,
  );
}
export function decodeEconomicReleaseDetail(
  value: unknown,
  meta: ResponseMeta = {},
): models.EconomicReleaseDetail {
  const data = readObject(value);
  return withMeta(
    {
      at: optional(data.at, readString),
      between: optional(data.between, (value: unknown) =>
        readArray(value).map((item) => readString(item)),
      ),
      by: optional(data.by, readString),
      country: readString(data.country),
      date: optional(data.date, readString),
      date_basis: optional(data.date_basis, readString),
      family: readString(data.family),
      importance: readString(data.importance),
      last_checked_at: optional(data.last_checked_at, readString),
      meeting: optional(data.meeting, decodeCentralBankMeeting),
      name: readString(data.name),
      notice: optional(data.notice, readString),
      observed_at: optional(data.observed_at, readString),
      overdue: optional(data.overdue, readBool),
      period: optional(data.period, readString),
      publication: optional(data.publication, readString),
      release_id: readString(data.release_id),
      rescheduled_from: optional(
        data.rescheduled_from,
        decodeEconomicReleaseRescheduledFrom,
      ),
      revision: readInt(data.revision),
      series_id: optional(data.series_id, readString),
      stage: optional(data.stage, readString),
      status: readString(data.status),
      timezone: optional(data.timezone, readString),
      topic: optional(data.topic, readString),
      values: ((value: unknown) =>
        readArray(value).map((item) => decodeEconomicReleaseValue(item)))(
        data.values,
      ),
      version: readString(data.version),
    },
    meta,
  );
}
export function decodeEconomicReleaseIndicator(
  value: unknown,
): models.EconomicReleaseIndicator {
  const data = readObject(value);
  return {
    actual: optional(data.actual, readDecimal),
    actual_as_of: optional(data.actual_as_of, readString),
    annualization: optional(data.annualization, readString),
    concept: optional(data.concept, readString),
    consensus: optional(data.consensus, readDecimal),
    currency: optional(data.currency, readString),
    index_base: optional(data.index_base, readString),
    measure: readString(data.measure),
    period: readString(data.period),
    previous: optional(data.previous, readDecimal),
    previous_as_of: optional(data.previous_as_of, readString),
    previous_before_revision: optional(
      data.previous_before_revision,
      readDecimal,
    ),
    previous_period: readString(data.previous_period),
    provisional: optional(data.provisional, readBool),
    scale: optional(data.scale, readString),
    seasonal_adjustment: optional(data.seasonal_adjustment, readString),
    title: readString(data.title),
    transformation: readString(data.transformation),
    unit: readString(data.unit),
    value_status: readString(data.value_status),
  };
}
export function decodeEconomicReleaseRescheduledFrom(
  value: unknown,
): models.EconomicReleaseRescheduledFrom {
  const data = readObject(value);
  return {
    at: optional(data.at, readString),
    between: optional(data.between, (value: unknown) =>
      readArray(value).map((item) => readString(item)),
    ),
    by: optional(data.by, readString),
    date: optional(data.date, readString),
    timezone: optional(data.timezone, readString),
  };
}
export function decodeEconomicReleaseSchedule(
  value: unknown,
): models.EconomicReleaseSchedule {
  const data = readObject(value);
  return {
    at: optional(data.at, readString),
    date: optional(data.date, readString),
    local_date: optional(data.local_date, readString),
    precision: readString(data.precision),
    time_basis: optional(data.time_basis, readString),
    timezone: optional(data.timezone, readString),
    until: optional(data.until, readString),
    until_date: optional(data.until_date, readString),
  };
}
export function decodeEconomicReleaseSummary(
  value: unknown,
): models.EconomicReleaseSummary {
  const data = readObject(value);
  return {
    at: optional(data.at, readString),
    between: optional(data.between, (value: unknown) =>
      readArray(value).map((item) => readString(item)),
    ),
    by: optional(data.by, readString),
    country: readString(data.country),
    date: optional(data.date, readString),
    date_basis: optional(data.date_basis, readString),
    family: readString(data.family),
    importance: readString(data.importance),
    last_checked_at: optional(data.last_checked_at, readString),
    meeting: optional(data.meeting, decodeCentralBankMeeting),
    name: readString(data.name),
    notice: optional(data.notice, readString),
    overdue: optional(data.overdue, readBool),
    period: optional(data.period, readString),
    publication: optional(data.publication, readString),
    release_id: readString(data.release_id),
    rescheduled_from: optional(
      data.rescheduled_from,
      decodeEconomicReleaseRescheduledFrom,
    ),
    revision: readInt(data.revision),
    series_id: optional(data.series_id, readString),
    stage: optional(data.stage, readString),
    status: readString(data.status),
    timezone: optional(data.timezone, readString),
    topic: optional(data.topic, readString),
    values: ((value: unknown) =>
      readArray(value).map((item) => decodeEconomicReleaseValue(item)))(
      data.values,
    ),
  };
}
export function decodeEconomicReleaseValue(
  value: unknown,
): models.EconomicReleaseValue {
  const data = readObject(value);
  return {
    actual: optional(data.actual, readDecimal),
    annualized: optional(data.annualized, readBool),
    concept: optional(data.concept, readString),
    consensus: optional(data.consensus, readDecimal),
    currency: optional(data.currency, readString),
    index_base: optional(data.index_base, readString),
    measure: readString(data.measure),
    not_seasonally_adjusted: optional(data.not_seasonally_adjusted, readBool),
    period: optional(data.period, readString),
    previous: optional(data.previous, readDecimal),
    previous_revised_from: optional(data.previous_revised_from, readDecimal),
    provisional: optional(data.provisional, readBool),
    scale: optional(data.scale, readString),
    transformation: optional(data.transformation, readString),
    unit: readString(data.unit),
    value_status: optional(data.value_status, readString),
  };
}
export function decodeEffectiveRate(
  value: unknown,
  meta: ResponseMeta = {},
): models.EffectiveRate {
  const data = readObject(value);
  return withMeta(
    {
      basket: readString(data.basket),
      country: readString(data.country),
      frequency: readString(data.frequency),
      period: readString(data.period),
      previous: optional(data.previous, decodeEffectiveRatePoint),
      source: optional(data.source, readString),
      type: readString(data.type),
      unit: readString(data.unit),
      value: readDecimal(data.value),
    },
    meta,
  );
}
export function decodeEffectiveRateHistory(
  value: unknown,
  meta: ResponseMeta = {},
): models.EffectiveRateHistory {
  const data = readObject(value);
  return withMeta(
    {
      basket: readString(data.basket),
      country: readString(data.country),
      frequency: readString(data.frequency),
      next_cursor: optional(data.next_cursor, readCursor),
      observations: ((value: unknown) =>
        readArray(value).map((item) => decodeEffectiveRatePoint(item)))(
        data.observations,
      ),
      source: optional(data.source, readString),
      type: readString(data.type),
      unit: readString(data.unit),
    },
    meta,
  );
}
export function decodeEffectiveRatePoint(
  value: unknown,
): models.EffectiveRatePoint {
  const data = readObject(value);
  return {
    period: readString(data.period),
    value: readDecimal(data.value),
  };
}
export function decodeEmployment(
  value: unknown,
  meta: ResponseMeta = {},
): models.Employment {
  const data = readObject(value);
  return withMeta(
    {
      calculated: optional(data.calculated, (value: unknown) =>
        readArray(value).map((item) => readString(item)),
      ),
      country: readString(data.country),
      employed_persons: optional(data.employed_persons, readDecimal),
      employment_change: optional(data.employment_change, readDecimal),
      employment_rate: optional(data.employment_rate, readDecimal),
      employment_rate_age_band: optional(
        data.employment_rate_age_band,
        readString,
      ),
      employment_year_over_year: optional(
        data.employment_year_over_year,
        readDecimal,
      ),
      full_time_employment: optional(data.full_time_employment, readDecimal),
      nonfarm_payrolls: optional(data.nonfarm_payrolls, decodePayrolls),
      part_time_employment: optional(data.part_time_employment, readDecimal),
      payrolls_survey: optional(data.payrolls_survey, readString),
      period: readString(data.period),
      released_on: optional(data.released_on, readString),
      seasonally_adjusted: readBool(data.seasonally_adjusted),
      source: optional(data.source, decodeSeriesSource),
      survey: optional(data.survey, readString),
      unemployed_persons: optional(data.unemployed_persons, readDecimal),
    },
    meta,
  );
}
export function decodeEmploymentDefinition(
  value: unknown,
): models.EmploymentDefinition {
  const data = readObject(value);
  return {
    employment_basis: readString(data.employment_basis),
    population_scope: readString(data.population_scope),
    seasonal_adjustment: readString(data.seasonal_adjustment),
    survey_basis: readString(data.survey_basis),
    time_basis: readString(data.time_basis),
  };
}
export function decodeEmploymentHistory(
  value: unknown,
  meta: ResponseMeta = {},
): models.EmploymentHistory {
  const data = readObject(value);
  return withMeta(
    {
      country: readString(data.country),
      employment_rate_age_band: optional(
        data.employment_rate_age_band,
        readString,
      ),
      next_cursor: optional(data.next_cursor, readCursor),
      observations: ((value: unknown) =>
        readArray(value).map((item) => decodeEmploymentObservation(item)))(
        data.observations,
      ),
      payrolls_survey: optional(data.payrolls_survey, readString),
      seasonally_adjusted: readBool(data.seasonally_adjusted),
      source: optional(data.source, decodeSeriesSource),
      survey: optional(data.survey, readString),
    },
    meta,
  );
}
export function decodeEmploymentObservation(
  value: unknown,
): models.EmploymentObservation {
  const data = readObject(value);
  return {
    calculated: optional(data.calculated, (value: unknown) =>
      readArray(value).map((item) => readString(item)),
    ),
    employed_persons: optional(data.employed_persons, readDecimal),
    employment_change: optional(data.employment_change, readDecimal),
    employment_rate: optional(data.employment_rate, readDecimal),
    employment_year_over_year: optional(
      data.employment_year_over_year,
      readDecimal,
    ),
    full_time_employment: optional(data.full_time_employment, readDecimal),
    nonfarm_payrolls: optional(data.nonfarm_payrolls, decodePayrolls),
    part_time_employment: optional(data.part_time_employment, readDecimal),
    period: readString(data.period),
    unemployed_persons: optional(data.unemployed_persons, readDecimal),
  };
}
export function decodeEmploymentSeries(
  value: unknown,
): models.EmploymentSeries {
  const data = readObject(value);
  return {
    kind: "EmploymentSeries" as const,
    country: readString(data.country),
    currency: optional(data.currency, readString),
    definition: decodeEmploymentDefinition(data.definition),
    family: readString(data.family),
    first_period: optional(data.first_period, readString),
    frequency: readString(data.frequency),
    is_default: optional(data.is_default, readBool),
    last_period: optional(data.last_period, readString),
    name: readString(data.name),
    series_id: readString(data.series_id),
    unit: readString(data.unit),
  };
}
export function decodeEquityBar(value: unknown): models.EquityBar {
  const data = readObject(value);
  return {
    close: readDecimal(data.close),
    date: optional(data.date, readString),
    high: readDecimal(data.high),
    low: readDecimal(data.low),
    open: readDecimal(data.open),
    timestamp: readString(data.timestamp),
    volume: optional(data.volume, readDecimal),
  };
}
export function decodeEquityBars(
  value: unknown,
  meta: ResponseMeta = {},
): models.EquityBars {
  const data = readObject(value);
  return withMeta(
    {
      adjusted: readBool(data.adjusted),
      bars: ((value: unknown) =>
        readArray(value).map((item) => decodeEquityBar(item)))(data.bars),
      currency: readString(data.currency),
      end: optional(data.end, readString),
      id: readString(data.id),
      next_cursor: optional(data.next_cursor, readCursor),
      split_adjusted: optional(data.split_adjusted, readBool),
      start: optional(data.start, readString),
    },
    meta,
  );
}
export function decodeEquityCostOfCapital(
  value: unknown,
  meta: ResponseMeta = {},
): models.EquityCostOfCapital {
  const data = readObject(value);
  return withMeta(
    {
      beta: decodeCostBeta(data.beta),
      company_id: readString(data.company_id),
      cost_of_debt: optional(data.cost_of_debt, decodeCostOfDebt),
      cost_of_equity: readDecimal(data.cost_of_equity),
      currency: readString(data.currency),
      equity_risk_premium: decodeCostEquityRiskPremium(
        data.equity_risk_premium,
      ),
      id: readString(data.id),
      methodology_url: readString(data.methodology_url),
      risk_free: decodeCostRiskFree(data.risk_free),
      tax_rate: optional(data.tax_rate, decodeCostTaxRate),
      wacc: optional(data.wacc, readDecimal),
      warnings: ((value: unknown) =>
        readArray(value).map((item) => decodeCostWarning(item)))(data.warnings),
      weights: decodeCostWeights(data.weights),
    },
    meta,
  );
}
export function decodeEquityDividend(value: unknown): models.EquityDividend {
  const data = readObject(value);
  return {
    amount: readDecimal(data.amount),
    currency: readString(data.currency),
    declaration_date: optional(data.declaration_date, readString),
    ex_date: readString(data.ex_date),
    pay_date: optional(data.pay_date, readString),
    record_date: optional(data.record_date, readString),
    type: optional(data.type, readString),
  };
}
export function decodeEquityDividends(
  value: unknown,
  meta: ResponseMeta = {},
): models.EquityDividends {
  const data = readObject(value);
  return withMeta(
    {
      dividends: ((value: unknown) =>
        readArray(value).map((item) => decodeEquityDividend(item)))(
        data.dividends,
      ),
      frequency: optional(data.frequency, readString),
      id: readString(data.id),
      next_cursor: optional(data.next_cursor, readCursor),
      start: optional(data.start, readString),
    },
    meta,
  );
}
export function decodeEquityEarning(value: unknown): models.EquityEarning {
  const data = readObject(value);
  return {
    date: readString(data.date),
    eps_actual: optional(data.eps_actual, readDecimal),
    eps_estimate: optional(data.eps_estimate, readDecimal),
    filing_id: optional(data.filing_id, readString),
    surprise: optional(data.surprise, readDecimal),
    surprise_percent: optional(data.surprise_percent, readDecimal),
    time: optional(data.time, readString),
  };
}
export function decodeEquityEarnings(
  value: unknown,
  meta: ResponseMeta = {},
): models.EquityEarnings {
  const data = readObject(value);
  return withMeta(
    {
      earnings: ((value: unknown) =>
        readArray(value).map((item) => decodeEquityEarning(item)))(
        data.earnings,
      ),
      id: readString(data.id),
      next_cursor: optional(data.next_cursor, readCursor),
      start: optional(data.start, readString),
    },
    meta,
  );
}
export function decodeEquityFailsToDeliverPoint(
  value: unknown,
): models.EquityFailsToDeliverPoint {
  const data = readObject(value);
  return {
    cusip: readString(data.cusip),
    description: readString(data.description),
    price: optional(data.price, readDecimal),
    quantity: readDecimal(data.quantity),
    settlement_date: readString(data.settlement_date),
  };
}
export function decodeEquityMover(value: unknown): models.EquityMover {
  const data = readObject(value);
  return {
    change_percent: readDecimal(data.change_percent),
    id: readString(data.id),
    name: readString(data.name),
    price: readDecimal(data.price),
    symbol: readString(data.symbol),
    volume: readDecimal(data.volume),
  };
}
export function decodeEquityMovers(
  value: unknown,
  meta: ResponseMeta = {},
): models.EquityMovers {
  const data = readObject(value);
  return withMeta(
    {
      direction: readString(data.direction),
      market: readString(data.market),
      movers: ((value: unknown) =>
        readArray(value).map((item) => decodeEquityMover(item)))(data.movers),
      timestamp: readString(data.timestamp),
    },
    meta,
  );
}
export function decodeEquityPeer(value: unknown): models.EquityPeer {
  const data = readObject(value);
  return {
    id: readString(data.id),
    name: readString(data.name),
    symbol: readString(data.symbol),
  };
}
export function decodeEquityPrice(
  value: unknown,
  meta: ResponseMeta = {},
): models.EquityPrice {
  const data = readObject(value);
  return withMeta(
    {
      avg_volume_30d: optional(data.avg_volume_30d, readDecimal),
      change: optional(data.change, readDecimal),
      change_percent: optional(data.change_percent, readDecimal),
      currency: readString(data.currency),
      day_high: optional(data.day_high, readDecimal),
      day_low: optional(data.day_low, readDecimal),
      day_open: optional(data.day_open, readDecimal),
      high_52w: optional(data.high_52w, readDecimal),
      id: readString(data.id),
      low_52w: optional(data.low_52w, readDecimal),
      market_session: readString(data.market_session),
      previous_close: optional(data.previous_close, readDecimal),
      price: readDecimal(data.price),
      stale: readBool(data.stale),
      symbol: readString(data.symbol),
      timestamp: readString(data.timestamp),
      volume: optional(data.volume, readDecimal),
    },
    meta,
  );
}
export function decodeEquityPriceError(
  value: unknown,
): models.EquityPriceError {
  const data = readObject(value);
  return {
    code: readString(data.code),
    id: readString(data.id),
  };
}
export function decodeEquityPrices(
  value: unknown,
  meta: ResponseMeta = {},
): models.EquityPrices {
  const data = readObject(value);
  return withMeta(
    {
      errors: ((value: unknown) =>
        readArray(value).map((item) => decodeEquityPriceError(item)))(
        data.errors,
      ),
      prices: ((value: unknown) =>
        readArray(value).map((item) => decodeEquityPrice(item)))(data.prices),
    },
    meta,
  );
}
export function decodeEquityProfile(
  value: unknown,
  meta: ResponseMeta = {},
): models.EquityProfile {
  const data = readObject(value);
  return withMeta(
    {
      address: optional(data.address, decodeBusinessAddress),
      cik: optional(data.cik, readString),
      company_id: optional(data.company_id, readString),
      composite_figi: optional(data.composite_figi, readString),
      country: optional(data.country, readString),
      currency: readString(data.currency),
      figi: optional(data.figi, readString),
      id: readString(data.id),
      industry: optional(data.industry, readString),
      isin: optional(data.isin, readString),
      last_listed_on: optional(data.last_listed_on, readString),
      logo_url: optional(data.logo_url, readString),
      mic: readString(data.mic),
      name: readString(data.name),
      peers: optional(data.peers, (value: unknown) =>
        readArray(value).map((item) => decodeEquityPeer(item)),
      ),
      sector: optional(data.sector, readString),
      share_class_figi: optional(data.share_class_figi, readString),
      sic_code: optional(data.sic_code, readString),
      sic_description: optional(data.sic_description, readString),
      sic_sector: optional(data.sic_sector, readString),
      status: optional(data.status, readString),
      symbol: readString(data.symbol),
      type: readString(data.type),
      website: optional(data.website, readString),
    },
    meta,
  );
}
export function decodeEquityRiskPremium(
  value: unknown,
  meta: ResponseMeta = {},
): models.EquityRiskPremium {
  const data = readObject(value);
  return withMeta(
    {
      as_of: readString(data.as_of),
      basis: decodeEquityRiskPremiumBasis(data.basis),
      country: readString(data.country),
      country_default_spread: readDecimal(data.country_default_spread),
      country_risk_premium: readDecimal(data.country_risk_premium),
      mature_erp: readDecimal(data.mature_erp),
      methodology_url: optional(data.methodology_url, readString),
      total_erp: readDecimal(data.total_erp),
      unit: readString(data.unit),
      volatility_ratio: optional(data.volatility_ratio, readDecimal),
    },
    meta,
  );
}
export function decodeEquityRiskPremiumBasis(
  value: unknown,
): models.EquityRiskPremiumBasis {
  const data = readObject(value);
  return {
    country_default_spread: readString(data.country_default_spread),
    country_risk_premium: readString(data.country_risk_premium),
    mature_erp: readString(data.mature_erp),
    total_erp: readString(data.total_erp),
    volatility_ratio: readString(data.volatility_ratio),
  };
}
export function decodeEquityRiskPremiumHistoryResponse(
  value: unknown,
  meta: ResponseMeta = {},
): models.EquityRiskPremiumHistoryResponse {
  const data = readObject(value);
  return withMeta(
    {
      country: readString(data.country),
      next_cursor: optional(data.next_cursor, readCursor),
      observations: ((value: unknown) =>
        readArray(value).map((item) => decodeEquityRiskPremium(item)))(
        data.observations,
      ),
    },
    meta,
  );
}
export function decodeEquityRiskPremiumList(
  value: unknown,
  meta: ResponseMeta = {},
): models.EquityRiskPremiumList {
  const data = readObject(value);
  return withMeta(
    {
      countries: ((value: unknown) =>
        readArray(value).map((item) => decodeEquityRiskPremium(item)))(
        data.countries,
      ),
    },
    meta,
  );
}
export function decodeEquitySearchResult(
  value: unknown,
): models.EquitySearchResult {
  const data = readObject(value);
  return {
    cik: optional(data.cik, readString),
    company_id: optional(data.company_id, readString),
    composite_figi: optional(data.composite_figi, readString),
    country: optional(data.country, readString),
    currency: readString(data.currency),
    figi: optional(data.figi, readString),
    id: readString(data.id),
    isin: optional(data.isin, readString),
    mic: readString(data.mic),
    name: readString(data.name),
    share_class_figi: optional(data.share_class_figi, readString),
    status: optional(data.status, readString),
    symbol: readString(data.symbol),
    type: readString(data.type),
  };
}
export function decodeEquitySearchResults(
  value: unknown,
  meta: ResponseMeta = {},
): models.EquitySearchResults {
  const data = readObject(value);
  return withMeta(
    {
      next_cursor: optional(data.next_cursor, readCursor),
      results: ((value: unknown) =>
        readArray(value).map((item) => decodeEquitySearchResult(item)))(
        data.results,
      ),
    },
    meta,
  );
}
export function decodeEquityShortHistory(
  value: unknown,
  meta: ResponseMeta = {},
): models.EquityShortHistory {
  const data = readObject(value);
  return withMeta(
    {
      dataset: optional(data.dataset, readString),
      fails_to_deliver: optional(data.fails_to_deliver, (value: unknown) =>
        readArray(value).map((item) => decodeEquityFailsToDeliverPoint(item)),
      ),
      id: readString(data.id),
      next_cursor: optional(data.next_cursor, readCursor),
      short_interest: optional(data.short_interest, (value: unknown) =>
        readArray(value).map((item) => decodeEquityShortInterestPoint(item)),
      ),
      short_volume: optional(data.short_volume, (value: unknown) =>
        readArray(value).map((item) => decodeEquityShortVolumePoint(item)),
      ),
      source: optional(data.source, readString),
    },
    meta,
  );
}
export function decodeEquityShortInterest(
  value: unknown,
  meta: ResponseMeta = {},
): models.EquityShortInterest {
  const data = readObject(value);
  return withMeta(
    {
      average_daily_volume: optional(data.average_daily_volume, readDecimal),
      change_percent: optional(data.change_percent, readDecimal),
      days_to_cover: optional(data.days_to_cover, readDecimal),
      id: readString(data.id),
      previous_short_shares: readDecimal(data.previous_short_shares),
      revised: readBool(data.revised),
      settlement_date: readString(data.settlement_date),
      short_shares: readDecimal(data.short_shares),
      source: optional(data.source, readString),
    },
    meta,
  );
}
export function decodeEquityShortInterestPoint(
  value: unknown,
): models.EquityShortInterestPoint {
  const data = readObject(value);
  return {
    average_daily_volume: optional(data.average_daily_volume, readDecimal),
    change_percent: optional(data.change_percent, readDecimal),
    days_to_cover: optional(data.days_to_cover, readDecimal),
    previous_short_shares: readDecimal(data.previous_short_shares),
    revised: readBool(data.revised),
    settlement_date: readString(data.settlement_date),
    short_shares: readDecimal(data.short_shares),
  };
}
export function decodeEquityShortVolumePoint(
  value: unknown,
): models.EquityShortVolumePoint {
  const data = readObject(value);
  return {
    markets: readString(data.markets),
    short_exempt_volume: readDecimal(data.short_exempt_volume),
    short_volume: readDecimal(data.short_volume),
    short_volume_percent: optional(data.short_volume_percent, readDecimal),
    total_volume: readDecimal(data.total_volume),
    trade_date: readString(data.trade_date),
  };
}
export function decodeEquitySplit(value: unknown): models.EquitySplit {
  const data = readObject(value);
  return {
    date: readString(data.date),
    factor: optional(data.factor, readDecimal),
    ratio: readString(data.ratio),
  };
}
export function decodeEquitySplits(
  value: unknown,
  meta: ResponseMeta = {},
): models.EquitySplits {
  const data = readObject(value);
  return withMeta(
    {
      id: readString(data.id),
      splits: ((value: unknown) =>
        readArray(value).map((item) => decodeEquitySplit(item)))(data.splits),
      start: optional(data.start, readString),
    },
    meta,
  );
}
export function decodeEquitySymbolList(
  value: unknown,
  meta: ResponseMeta = {},
): models.EquitySymbolList {
  const data = readObject(value);
  return withMeta(
    {
      mic: readString(data.mic),
      next_cursor: optional(data.next_cursor, readCursor),
      symbols: ((value: unknown) =>
        readArray(value).map((item) => decodeListedSecurity(item)))(
        data.symbols,
      ),
    },
    meta,
  );
}
export function decodeEquityTechnicals(
  value: unknown,
  meta: ResponseMeta = {},
): models.EquityTechnicals {
  const data = readObject(value);
  return withMeta(
    {
      acceleration: optional(data.acceleration, readString),
      adjusted: readBool(data.adjusted),
      fast_dperiod: optional(data.fast_dperiod, readInt),
      fast_kperiod: optional(data.fast_kperiod, readInt),
      fast_period: optional(data.fast_period, readInt),
      function: readString(data.function),
      id: readString(data.id),
      maximum: optional(data.maximum, readString),
      methodology_url: optional(data.methodology_url, readString),
      next_cursor: optional(data.next_cursor, readCursor),
      period: optional(data.period, readInt),
      signal_period: optional(data.signal_period, readInt),
      slow_dperiod: optional(data.slow_dperiod, readInt),
      slow_kperiod: optional(data.slow_kperiod, readInt),
      slow_period: optional(data.slow_period, readInt),
      start: optional(data.start, readString),
      values: ((value: unknown) =>
        readArray(value).map((item) => decodeTechnicalValue(item)))(
        data.values,
      ),
    },
    meta,
  );
}
export function decodeEquityValuation(
  value: unknown,
  meta: ResponseMeta = {},
): models.EquityValuation {
  const data = readObject(value);
  return withMeta(
    {
      cash: optional(data.cash, readDecimal),
      company_id: readString(data.company_id),
      currency: readString(data.currency),
      debt_as_of: optional(data.debt_as_of, readString),
      dividend_per_share_ttm: optional(
        data.dividend_per_share_ttm,
        readDecimal,
      ),
      dividend_yield: optional(data.dividend_yield, readDecimal),
      dividends_period_end: optional(data.dividends_period_end, readString),
      enterprise_value: optional(data.enterprise_value, readDecimal),
      eps_period_end: optional(data.eps_period_end, readString),
      eps_ttm: optional(data.eps_ttm, readDecimal),
      equity_as_of: optional(data.equity_as_of, readString),
      id: readString(data.id),
      market_cap: optional(data.market_cap, readDecimal),
      pb_ratio: optional(data.pb_ratio, readDecimal),
      pe_ratio: optional(data.pe_ratio, readDecimal),
      ps_ratio: optional(data.ps_ratio, readDecimal),
      revenue_period_end: optional(data.revenue_period_end, readString),
      revenue_ttm: optional(data.revenue_ttm, readDecimal),
      shares_as_of: optional(data.shares_as_of, readString),
      shares_outstanding: optional(data.shares_outstanding, readDecimal),
      timestamp: readString(data.timestamp),
      total_debt: optional(data.total_debt, readDecimal),
      total_equity: optional(data.total_equity, readDecimal),
    },
    meta,
  );
}
export function decodeEquityValuationHistory(
  value: unknown,
  meta: ResponseMeta = {},
): models.EquityValuationHistory {
  const data = readObject(value);
  return withMeta(
    {
      company_id: readString(data.company_id),
      currency: readString(data.currency),
      id: readString(data.id),
      points: ((value: unknown) =>
        readArray(value).map((item) => decodeEquityValuationPoint(item)))(
        data.points,
      ),
      start: optional(data.start, readString),
    },
    meta,
  );
}
export function decodeEquityValuationPoint(
  value: unknown,
): models.EquityValuationPoint {
  const data = readObject(value);
  return {
    date: readString(data.date),
    dividend_yield: optional(data.dividend_yield, readDecimal),
    market_cap: optional(data.market_cap, readDecimal),
    pb_ratio: optional(data.pb_ratio, readDecimal),
    pe_ratio: optional(data.pe_ratio, readDecimal),
    price: optional(data.price, readDecimal),
    price_date: optional(data.price_date, readString),
    ps_ratio: optional(data.ps_ratio, readDecimal),
  };
}
export function decodeEventDetail(
  value: unknown,
  meta: ResponseMeta = {},
): models.EventDetail {
  const data = readObject(value);
  return withMeta(
    {
      country: readString(data.country),
      cursor: readString(data.cursor),
      event_id: readString(data.event_id),
      family: readString(data.family),
      holiday_generation: optional(data.holiday_generation, readInt),
      holiday_year: optional(data.holiday_year, readInt),
      recorded_at: readString(data.recorded_at),
      release_id: optional(data.release_id, readString),
      resource_id: optional(data.resource_id, readString),
      resource_version: optional(data.resource_version, readString),
      type: readString(data.type),
    },
    meta,
  );
}
export function decodeEventsPage(
  value: unknown,
  meta: ResponseMeta = {},
): models.EventsPage {
  const data = readObject(value);
  return withMeta(
    {
      cursor: readString(data.cursor),
      events: ((value: unknown) =>
        readArray(value).map((item) => decodeDeliveryEvent(item)))(data.events),
      next_cursor: optional(data.next_cursor, readCursor),
    },
    meta,
  );
}
export function decodeExchangeClosure(value: unknown): models.ExchangeClosure {
  const data = readObject(value);
  return {
    closes_at: optional(data.closes_at, readString),
    date: readString(data.date),
    day_type: readString(data.day_type),
    holiday_key: readString(data.holiday_key),
    local_name: optional(data.local_name, readString),
    mic: readString(data.mic),
    name: readString(data.name),
    opens_at: optional(data.opens_at, readString),
    segment: optional(data.segment, readString),
    status: readString(data.status),
    type: optional(data.type, readString),
  };
}
export function decodeExchangeClosures(
  value: unknown,
  meta: ResponseMeta = {},
): models.ExchangeClosures {
  const data = readObject(value);
  return withMeta(
    {
      closures: ((value: unknown) =>
        readArray(value).map((item) => decodeExchangeClosure(item)))(
        data.closures,
      ),
      mic: readString(data.mic),
      name: readString(data.name),
      sessions: ((value: unknown) =>
        readArray(value).map((item) => decodeExchangeSession(item)))(
        data.sessions,
      ),
      timezone: readString(data.timezone),
    },
    meta,
  );
}
export function decodeExchangeList(
  value: unknown,
  meta: ResponseMeta = {},
): models.ExchangeList {
  const data = readObject(value);
  return withMeta(
    {
      exchanges: ((value: unknown) =>
        readArray(value).map((item) => decodeExchangeListing(item)))(
        data.exchanges,
      ),
      source: readString(data.source),
    },
    meta,
  );
}
export function decodeExchangeListing(value: unknown): models.ExchangeListing {
  const data = readObject(value);
  return {
    calendar_years: ((value: unknown) =>
      readArray(value).map((item) => readInt(item)))(data.calendar_years),
    mic: readString(data.mic),
    name: readString(data.name),
    sessions: ((value: unknown) =>
      readArray(value).map((item) => decodeExchangeSession(item)))(
      data.sessions,
    ),
    timezone: readString(data.timezone),
  };
}
export function decodeExchangeSession(value: unknown): models.ExchangeSession {
  const data = readObject(value);
  return {
    closes_at: readString(data.closes_at),
    days: ((value: unknown) =>
      readArray(value).map((item) => readString(item)))(data.days),
    name: readString(data.name),
    opens_at: readString(data.opens_at),
    phase: readString(data.phase),
    valid_from: readString(data.valid_from),
  };
}
export function decodeExchangeStatusAnswer(
  value: unknown,
  meta: ResponseMeta = {},
): models.ExchangeStatusAnswer {
  const data = readObject(value);
  return withMeta(
    {
      at: optional(data.at, readString),
      closes_at: optional(data.closes_at, readString),
      day_type: optional(data.day_type, readString),
      exchanges: optional(data.exchanges, (value: unknown) =>
        readArray(value).map((item) => decodeExchangeStatusItem(item)),
      ),
      holiday_calendar: optional(data.holiday_calendar, readString),
      holiday_key: optional(data.holiday_key, readString),
      mic: optional(data.mic, readString),
      name: optional(data.name, readString),
      next_open_at: optional(data.next_open_at, readString),
      reason: optional(data.reason, readString),
      session: optional(data.session, readString),
      source: readString(data.source),
      status: optional(data.status, readString),
      timezone: optional(data.timezone, readString),
    },
    meta,
  );
}
export function decodeExchangeStatusItem(
  value: unknown,
): models.ExchangeStatusItem {
  const data = readObject(value);
  return {
    at: readString(data.at),
    closes_at: optional(data.closes_at, readString),
    day_type: readString(data.day_type),
    holiday_calendar: readString(data.holiday_calendar),
    holiday_key: optional(data.holiday_key, readString),
    mic: readString(data.mic),
    name: readString(data.name),
    next_open_at: optional(data.next_open_at, readString),
    reason: optional(data.reason, readString),
    session: optional(data.session, readString),
    status: readString(data.status),
    timezone: readString(data.timezone),
  };
}
export function decodeExtremeEvent(
  value: unknown,
  meta: ResponseMeta = {},
): models.ExtremeEvent {
  const data = readObject(value);
  return withMeta(
    {
      as_of: optional(data.as_of, readString),
      benchmark: optional(data.benchmark, readString),
      closes_at: optional(data.closes_at, readString),
      commodity_key: optional(data.commodity_key, readString),
      down: ((value: unknown) =>
        readArray(value).map((item) => decodeExtremeLevel(item)))(data.down),
      event_id: readString(data.event_id),
      observation: readString(data.observation),
      price_currency: optional(data.price_currency, readString),
      question: readString(data.question),
      release_id: optional(data.release_id, readString),
      resolution: readString(data.resolution),
      resolves_at: optional(data.resolves_at, readString),
      resolves_with: optional(data.resolves_with, readString),
      result: optional(data.result, decodePredictionResult),
      stale: optional(data.stale, readBool),
      status: readString(data.status),
      topic_id: readString(data.topic_id),
      unit: optional(data.unit, readString),
      unit_key: optional(data.unit_key, readString),
      up: ((value: unknown) =>
        readArray(value).map((item) => decodeExtremeLevel(item)))(data.up),
      venues: ((value: unknown) =>
        readArray(value).map((item) => decodePredictionVenue(item)))(
        data.venues,
      ),
      window: decodeExtremeWindow(data.window),
    },
    meta,
  );
}
export function decodeExtremeLevel(value: unknown): models.ExtremeLevel {
  const data = readObject(value);
  return {
    key: readString(data.key),
    level: readDecimal(data.level),
    probability: optional(data.probability, readString),
    quotes: ((value: unknown) =>
      readArray(value).map((item) => decodeQuote(item)))(data.quotes),
  };
}
export function decodeExtremeWindow(value: unknown): models.ExtremeWindow {
  const data = readObject(value);
  return {
    end: readString(data.end),
    start: readString(data.start),
  };
}
export function decodeFedProjection(value: unknown): models.FedProjection {
  const data = readObject(value);
  return {
    central_tendency_high: readDecimal(data.central_tendency_high),
    central_tendency_low: readDecimal(data.central_tendency_low),
    median: readDecimal(data.median),
    period: readString(data.period),
    range_high: readDecimal(data.range_high),
    range_low: readDecimal(data.range_low),
    variable: readString(data.variable),
  };
}
export function decodeFedProjectionMeeting(
  value: unknown,
): models.FedProjectionMeeting {
  const data = readObject(value);
  return {
    meeting_date: readString(data.meeting_date),
    projections: ((value: unknown) =>
      readArray(value).map((item) => decodeFedProjection(item)))(
      data.projections,
    ),
    source_url: readString(data.source_url),
  };
}
export function decodeFedProjections(
  value: unknown,
  meta: ResponseMeta = {},
): models.FedProjections {
  const data = readObject(value);
  return withMeta(
    {
      country: readString(data.country),
      meeting_date: readString(data.meeting_date),
      projections: ((value: unknown) =>
        readArray(value).map((item) => decodeFedProjection(item)))(
        data.projections,
      ),
      source: readString(data.source),
      source_url: readString(data.source_url),
      unit: readString(data.unit),
    },
    meta,
  );
}
export function decodeFedProjectionsHistory(
  value: unknown,
  meta: ResponseMeta = {},
): models.FedProjectionsHistory {
  const data = readObject(value);
  return withMeta(
    {
      country: readString(data.country),
      meetings: ((value: unknown) =>
        readArray(value).map((item) => decodeFedProjectionMeeting(item)))(
        data.meetings,
      ),
      source: readString(data.source),
      unit: readString(data.unit),
    },
    meta,
  );
}
export function decodeFinancialRow(value: unknown): models.FinancialRow {
  const data = readObject(value);
  return {
    currency: optional(data.currency, readString),
    derived: optional(data.derived, (value: unknown) =>
      readArray(value).map((item) => readString(item)),
    ),
    end: readString(data.end),
    fh: optional(data.fh, readInt),
    filed: optional(data.filed, readString),
    form: optional(data.form, readString),
    fq: optional(data.fq, readInt),
    fy: readInt(data.fy),
    growth: optional(data.growth, (value: unknown) =>
      Object.fromEntries(
        Object.entries(readObject(value)).map(([key, item]) => [
          key,
          readString(item),
        ]),
      ),
    ),
    restated: optional(data.restated, (value: unknown) =>
      Object.fromEntries(
        Object.entries(readObject(value)).map(([key, item]) => [
          key,
          decodeRestatedFigure(item),
        ]),
      ),
    ),
    units: optional(data.units, (value: unknown) =>
      Object.fromEntries(
        Object.entries(readObject(value)).map(([key, item]) => [
          key,
          readString(item),
        ]),
      ),
    ),
    items: readDecimalItems(data, [
      "currency",
      "derived",
      "end",
      "fh",
      "filed",
      "form",
      "fq",
      "fy",
      "growth",
      "restated",
      "units",
    ]),
  };
}
export function decodeFinancials(
  value: unknown,
  meta: ResponseMeta = {},
): models.Financials {
  const data = readObject(value);
  return withMeta(
    {
      annual: optional(data.annual, (value: unknown) =>
        readArray(value).map((item) => decodeFinancialRow(item)),
      ),
      as_of: optional(data.as_of, readString),
      basis: optional(data.basis, readString),
      currency: optional(data.currency, readString),
      from_fy: optional(data.from_fy, readInt),
      id: readString(data.id),
      quarterly: optional(data.quarterly, (value: unknown) =>
        readArray(value).map((item) => decodeFinancialRow(item)),
      ),
      segments: optional(data.segments, (value: unknown) =>
        readArray(value).map((item) => decodeSegmentValue(item)),
      ),
      segments_unread: optional(data.segments_unread, (value: unknown) =>
        readArray(value).map((item) => readString(item)),
      ),
      semiannual: optional(data.semiannual, (value: unknown) =>
        readArray(value).map((item) => decodeFinancialRow(item)),
      ),
      ttm: optional(data.ttm, (value: unknown) =>
        readArray(value).map((item) => decodeFinancialRow(item)),
      ),
    },
    meta,
  );
}
export function decodeFindDatesOfficial(
  value: unknown,
): models.FindDatesOfficial {
  const data = readObject(value);
  return {
    country: readString(data.country),
    dates: ((value: unknown) =>
      readArray(value).map((item) => readString(item)))(data.dates),
    status: readString(data.status),
  };
}
export function decodeFindDatesResponse(
  value: unknown,
  meta: ResponseMeta = {},
): models.FindDatesResponse {
  const data = readObject(value);
  return withMeta(
    {
      calendar: readString(data.calendar),
      dates: ((value: unknown) =>
        readArray(value).map((item) => readString(item)))(data.dates),
      kshaya: optional(data.kshaya, readBool),
      method: readString(data.method),
      official: optional(data.official, decodeFindDatesOfficial),
    },
    meta,
  );
}
export function decodeForecastValue(value: unknown): models.ForecastValue {
  const data = readObject(value);
  return {
    value: readDecimal(data.value),
    year: readInt(data.year),
  };
}
export function decodeForecasts(
  value: unknown,
  meta: ResponseMeta = {},
): models.Forecasts {
  const data = readObject(value);
  return withMeta(
    {
      country: readString(data.country),
      edition: readString(data.edition),
      indicator: readString(data.indicator),
      publisher: optional(data.publisher, readString),
      unit: readString(data.unit),
      values: ((value: unknown) =>
        readArray(value).map((item) => decodeForecastValue(item)))(data.values),
    },
    meta,
  );
}
export function decodeFundAssetClassWeight(
  value: unknown,
): models.FundAssetClassWeight {
  const data = readObject(value);
  return {
    asset_class: readString(data.asset_class),
    percent_of_net_assets: readDecimal(data.percent_of_net_assets),
  };
}
export function decodeFundCountryWeight(
  value: unknown,
): models.FundCountryWeight {
  const data = readObject(value);
  return {
    country: readString(data.country),
    percent_of_net_assets: readDecimal(data.percent_of_net_assets),
  };
}
export function decodeFundDistribution(
  value: unknown,
): models.FundDistribution {
  const data = readObject(value);
  return {
    amount: readDecimal(data.amount),
    currency: readString(data.currency),
    derived: optional(data.derived, (value: unknown) =>
      readArray(value).map((item) => readString(item)),
    ),
    ex_date: readString(data.ex_date),
    kind: optional(data.kind, readString),
    pay_date: optional(data.pay_date, readString),
    record_date: optional(data.record_date, readString),
  };
}
export function decodeFundDistributions(
  value: unknown,
  meta: ResponseMeta = {},
): models.FundDistributions {
  const data = readObject(value);
  return withMeta(
    {
      distributions: ((value: unknown) =>
        readArray(value).map((item) => decodeFundDistribution(item)))(
        data.distributions,
      ),
      frequency: optional(data.frequency, readString),
      id: readString(data.id),
      next_cursor: optional(data.next_cursor, readCursor),
      start: optional(data.start, readString),
    },
    meta,
  );
}
export function decodeFundEtfPrice(
  value: unknown,
  meta: ResponseMeta = {},
): models.FundEtfPrice {
  const data = readObject(value);
  return withMeta(
    {
      kind: "FundEtfPrice" as const,
      change: optional(data.change, readDecimal),
      change_percent: optional(data.change_percent, readDecimal),
      currency: readString(data.currency),
      id: readString(data.id),
      market_session: readString(data.market_session),
      previous_close: optional(data.previous_close, readDecimal),
      price: readDecimal(data.price),
      stale: readBool(data.stale),
      symbol: readString(data.symbol),
      timestamp: readString(data.timestamp),
      type: readString(data.type),
      volume: optional(data.volume, readDecimal),
    },
    meta,
  );
}
export function decodeFundHolding(value: unknown): models.FundHolding {
  const data = readObject(value);
  return {
    amendment: optional(data.amendment, readBool),
    as_of: readString(data.as_of),
    asset_category: readString(data.asset_category),
    asset_class: readString(data.asset_class),
    balance: optional(data.balance, readDecimal),
    balance_unit: optional(data.balance_unit, readString),
    company: optional(data.company, readString),
    company_id: optional(data.company_id, readString),
    country: optional(data.country, readString),
    currency: optional(data.currency, readString),
    debt: optional(data.debt, decodeDebtTerms),
    derivative_type: optional(data.derivative_type, readString),
    exchange_rate: optional(data.exchange_rate, readDecimal),
    fair_value_level: optional(data.fair_value_level, readString),
    filed: readString(data.filed),
    filing_id: readString(data.filing_id),
    form: readString(data.form),
    isin: optional(data.isin, readString),
    issuer: readString(data.issuer),
    issuer_type: optional(data.issuer_type, readString),
    lei: optional(data.lei, readString),
    percent_of_net_assets: optional(data.percent_of_net_assets, readDecimal),
    position: optional(data.position, readString),
    restricted: optional(data.restricted, readBool),
    securities_lending: optional(
      data.securities_lending,
      decodeSecuritiesLending,
    ),
    ticker: optional(data.ticker, readString),
    title: optional(data.title, readString),
    value: optional(data.value, readDecimal),
    value_currency: optional(data.value_currency, readString),
  };
}
export function decodeFundHoldingsPage(
  value: unknown,
  meta: ResponseMeta = {},
): models.FundHoldingsPage {
  const data = readObject(value);
  return withMeta(
    {
      as_of: optional(data.as_of, readString),
      built_at: optional(data.built_at, readString),
      composition: ((value: unknown) =>
        readArray(value).map((item) => decodeComposition(item)))(
        data.composition,
      ),
      currency: optional(data.currency, readString),
      fund: optional(data.fund, decodeFundTotals),
      holdings: ((value: unknown) =>
        readArray(value).map((item) => decodeFundHolding(item)))(data.holdings),
      id: readString(data.id),
      listings: ((value: unknown) =>
        readArray(value).map((item) => readString(item)))(data.listings),
      name: optional(data.name, readString),
      net_assets: optional(data.net_assets, readDecimal),
      next_cursor: optional(data.next_cursor, readCursor),
      period: optional(data.period, readString),
      periods: ((value: unknown) =>
        readArray(value).map((item) => readString(item)))(data.periods),
      registrant: optional(data.registrant, readString),
      registrant_id: optional(data.registrant_id, readString),
      returned: readInt(data.returned),
      tickers: ((value: unknown) =>
        readArray(value).map((item) => readString(item)))(data.tickers),
      total_holdings: optional(data.total_holdings, readInt),
      truncated: optional(data.truncated, readBool),
    },
    meta,
  );
}
export function decodeFundNavPrice(
  value: unknown,
  meta: ResponseMeta = {},
): models.FundNavPrice {
  const data = readObject(value);
  return withMeta(
    {
      kind: "FundNavPrice" as const,
      change: optional(data.change, readDecimal),
      change_percent: optional(data.change_percent, readDecimal),
      currency: readString(data.currency),
      date: readString(data.date),
      id: readString(data.id),
      nav: readDecimal(data.nav),
      previous_nav: optional(data.previous_nav, readDecimal),
      stale: readBool(data.stale),
      symbol: readString(data.symbol),
      type: readString(data.type),
    },
    meta,
  );
}
export function decodeFundPerformance(value: unknown): models.FundPerformance {
  const data = readObject(value);
  return {
    as_of: readString(data.as_of),
    currency: readString(data.currency),
    derived: ((value: unknown) =>
      readArray(value).map((item) => readString(item)))(data.derived),
    five_year_annualized: optional(data.five_year_annualized, readDecimal),
    one_month: optional(data.one_month, readDecimal),
    one_year: optional(data.one_year, readDecimal),
    start_dates: ((value: unknown) =>
      Object.fromEntries(
        Object.entries(readObject(value)).map(([key, item]) => [
          key,
          readString(item),
        ]),
      ))(data.start_dates),
    three_month: optional(data.three_month, readDecimal),
    three_year_annualized: optional(data.three_year_annualized, readDecimal),
    year_to_date: optional(data.year_to_date, readDecimal),
  };
}
export function decodeFundPortfolio(value: unknown): models.FundPortfolio {
  const data = readObject(value);
  return {
    as_of: readString(data.as_of),
    asset_class_weights: optional(data.asset_class_weights, (value: unknown) =>
      readArray(value).map((item) => decodeFundAssetClassWeight(item)),
    ),
    country_weights: optional(data.country_weights, (value: unknown) =>
      readArray(value).map((item) => decodeFundCountryWeight(item)),
    ),
    currency: optional(data.currency, readString),
    derived: ((value: unknown) =>
      readArray(value).map((item) => readString(item)))(data.derived),
    filed: readString(data.filed),
    filing_id: readString(data.filing_id),
    holdings_count: readInt(data.holdings_count),
    net_assets: optional(data.net_assets, readDecimal),
    sector_unclassified_percent: optional(
      data.sector_unclassified_percent,
      readDecimal,
    ),
    sector_weights: optional(data.sector_weights, (value: unknown) =>
      readArray(value).map((item) => decodeFundSectorWeight(item)),
    ),
    top_holdings: ((value: unknown) =>
      readArray(value).map((item) => decodeFundTopHolding(item)))(
      data.top_holdings,
    ),
  };
}
export function decodeFundPriceError(value: unknown): models.FundPriceError {
  const data = readObject(value);
  return {
    code: readString(data.code),
    id: readString(data.id),
  };
}
export function decodeFundPrices(
  value: unknown,
  meta: ResponseMeta = {},
): models.FundPrices {
  const data = readObject(value);
  return withMeta(
    {
      errors: ((value: unknown) =>
        readArray(value).map((item) => decodeFundPriceError(item)))(
        data.errors,
      ),
      prices: ((value: unknown) =>
        readArray(value).map((item) => decodeFundPriceItem(item)))(data.prices),
    },
    meta,
  );
}
export function decodeFundProfile(
  value: unknown,
  meta: ResponseMeta = {},
): models.FundProfile {
  const data = readObject(value);
  return withMeta(
    {
      country: optional(data.country, readString),
      currency: readString(data.currency),
      id: readString(data.id),
      mic: optional(data.mic, readString),
      name: readString(data.name),
      performance: optional(data.performance, decodeFundPerformance),
      portfolio: optional(data.portfolio, decodeFundPortfolio),
      prospectus: optional(data.prospectus, decodeFundProspectus),
      registration: optional(data.registration, decodeFundRegistration),
      symbol: readString(data.symbol),
      type: readString(data.type),
    },
    meta,
  );
}
export function decodeFundProspectus(value: unknown): models.FundProspectus {
  const data = readObject(value);
  return {
    acquired_fund_fees: optional(data.acquired_fund_fees, readDecimal),
    as_of: readString(data.as_of),
    distribution_fee: optional(data.distribution_fee, readDecimal),
    expense_ratio: readDecimal(data.expense_ratio),
    fee_waiver: optional(data.fee_waiver, readDecimal),
    filing_id: readString(data.filing_id),
    inception_date: optional(data.inception_date, readString),
    management_fee: optional(data.management_fee, readDecimal),
    max_deferred_sales_charge: optional(
      data.max_deferred_sales_charge,
      readDecimal,
    ),
    max_sales_charge: optional(data.max_sales_charge, readDecimal),
    net_expense_ratio: optional(data.net_expense_ratio, readDecimal),
    other_expenses: optional(data.other_expenses, readDecimal),
    portfolio_turnover: optional(data.portfolio_turnover, readDecimal),
    redemption_fee: optional(data.redemption_fee, readDecimal),
  };
}
export function decodeFundRegistration(
  value: unknown,
): models.FundRegistration {
  const data = readObject(value);
  return {
    as_of: readString(data.as_of),
    categories: ((value: unknown) =>
      readArray(value).map((item) => readString(item)))(data.categories),
    family: optional(data.family, readString),
    filing_id: readString(data.filing_id),
  };
}
export function decodeFundReturn(value: unknown): models.FundReturn {
  const data = readObject(value);
  return {
    class_id: readString(data.class_id),
    month_1: optional(data.month_1, readDecimal),
    month_2: optional(data.month_2, readDecimal),
    month_3: optional(data.month_3, readDecimal),
  };
}
export function decodeFundSearchResult(
  value: unknown,
): models.FundSearchResult {
  const data = readObject(value);
  return {
    country: optional(data.country, readString),
    currency: readString(data.currency),
    id: readString(data.id),
    mic: optional(data.mic, readString),
    name: readString(data.name),
    symbol: readString(data.symbol),
    type: readString(data.type),
  };
}
export function decodeFundSearchResults(
  value: unknown,
  meta: ResponseMeta = {},
): models.FundSearchResults {
  const data = readObject(value);
  return withMeta(
    {
      next_cursor: optional(data.next_cursor, readCursor),
      results: ((value: unknown) =>
        readArray(value).map((item) => decodeFundSearchResult(item)))(
        data.results,
      ),
    },
    meta,
  );
}
export function decodeFundSectorWeight(
  value: unknown,
): models.FundSectorWeight {
  const data = readObject(value);
  return {
    isic_section: readString(data.isic_section),
    percent_of_net_assets: readDecimal(data.percent_of_net_assets),
    sector: readString(data.sector),
  };
}
export function decodeFundSplits(
  value: unknown,
  meta: ResponseMeta = {},
): models.FundSplits {
  const data = readObject(value);
  return withMeta(
    {
      id: readString(data.id),
      splits: ((value: unknown) =>
        readArray(value).map((item) => decodeEquitySplit(item)))(data.splits),
      start: optional(data.start, readString),
    },
    meta,
  );
}
export function decodeFundTopHolding(value: unknown): models.FundTopHolding {
  const data = readObject(value);
  return {
    asset_class: readString(data.asset_class),
    company_id: optional(data.company_id, readString),
    country: optional(data.country, readString),
    coupon_rate: optional(data.coupon_rate, readDecimal),
    issuer: readString(data.issuer),
    maturity_date: optional(data.maturity_date, readString),
    percent_of_net_assets: readDecimal(data.percent_of_net_assets),
    ticker: optional(data.ticker, readString),
    title: optional(data.title, readString),
    value: optional(data.value, readDecimal),
  };
}
export function decodeFundTotals(value: unknown): models.FundTotals {
  const data = readObject(value);
  return {
    borrowings_after_year: optional(data.borrowings_after_year, readDecimal),
    borrowings_within_year: optional(data.borrowings_within_year, readDecimal),
    cash_not_in_holdings: optional(data.cash_not_in_holdings, readDecimal),
    credit_spread_risk_investment_grade: optional(
      data.credit_spread_risk_investment_grade,
      decodeTenors,
    ),
    credit_spread_risk_non_investment_grade: optional(
      data.credit_spread_risk_non_investment_grade,
      decodeTenors,
    ),
    delayed_delivery_payables: optional(
      data.delayed_delivery_payables,
      readDecimal,
    ),
    interest_rate_risk: ((value: unknown) =>
      readArray(value).map((item) => decodeRateRisk(item)))(
      data.interest_rate_risk,
    ),
    liquidation_preference: optional(data.liquidation_preference, readDecimal),
    net_assets: optional(data.net_assets, readDecimal),
    returns: ((value: unknown) =>
      readArray(value).map((item) => decodeFundReturn(item)))(data.returns),
    securities_lending_borrowers: ((value: unknown) =>
      readArray(value).map((item) => decodeLendingBorrower(item)))(
      data.securities_lending_borrowers,
    ),
    standby_commitment_payables: optional(
      data.standby_commitment_payables,
      readDecimal,
    ),
    total_assets: optional(data.total_assets, readDecimal),
    total_liabilities: optional(data.total_liabilities, readDecimal),
  };
}
export function decodeFxBar(value: unknown): models.FxBar {
  const data = readObject(value);
  return {
    close: readDecimal(data.close),
    high: optional(data.high, readDecimal),
    indicator: optional(data.indicator, decodeBarIndicator),
    low: optional(data.low, readDecimal),
    open: optional(data.open, readDecimal),
    timestamp: readString(data.timestamp),
  };
}
export function decodeFxBars(
  value: unknown,
  meta: ResponseMeta = {},
): models.FxBars {
  const data = readObject(value);
  return withMeta(
    {
      bars: ((value: unknown) =>
        readArray(value).map((item) => decodeFxBar(item)))(data.bars),
      base: readString(data.base),
      currency: readString(data.currency),
      end: optional(data.end, readString),
      indicator_parameters: optional(
        data.indicator_parameters,
        decodeBarIndicatorParameters,
      ),
      next_cursor: optional(data.next_cursor, readCursor),
      start: optional(data.start, readString),
    },
    meta,
  );
}
export function decodeFxConversion(
  value: unknown,
  meta: ResponseMeta = {},
): models.FxConversion {
  const data = readObject(value);
  return withMeta(
    {
      converted: readDecimal(data.converted),
      from: readString(data.from),
      market_session: readString(data.market_session),
      rate: readDecimal(data.rate),
      stale: readBool(data.stale),
      timestamp: readString(data.timestamp),
      to: readString(data.to),
    },
    meta,
  );
}
export function decodeFxHistoricalObservation(
  value: unknown,
): models.FxHistoricalObservation {
  const data = readObject(value);
  return {
    date: readString(data.date),
    rates: ((value: unknown) =>
      readArray(value).map((item) => decodeFxHistoricalRate(item)))(data.rates),
  };
}
export function decodeFxHistoricalRate(
  value: unknown,
): models.FxHistoricalRate {
  const data = readObject(value);
  return {
    currency: readString(data.currency),
    rate: readDecimal(data.rate),
  };
}
export function decodeFxHistory(
  value: unknown,
  meta: ResponseMeta = {},
): models.FxHistory {
  const data = readObject(value);
  return withMeta(
    {
      base: readString(data.base),
      end_date: optional(data.end_date, readString),
      next_cursor: optional(data.next_cursor, readCursor),
      observations: ((value: unknown) =>
        readArray(value).map((item) => decodeFxHistoricalObservation(item)))(
        data.observations,
      ),
      start_date: optional(data.start_date, readString),
    },
    meta,
  );
}
export function decodeFxRate(value: unknown): models.FxRate {
  const data = readObject(value);
  return {
    currency: readString(data.currency),
    rate: readDecimal(data.rate),
    stale: readBool(data.stale),
    timestamp: readString(data.timestamp),
  };
}
export function decodeFxRates(
  value: unknown,
  meta: ResponseMeta = {},
): models.FxRates {
  const data = readObject(value);
  return withMeta(
    {
      base: readString(data.base),
      market_session: readString(data.market_session),
      rates: ((value: unknown) =>
        readArray(value).map((item) => decodeFxRate(item)))(data.rates),
    },
    meta,
  );
}
export function decodeGdp(value: unknown, meta: ResponseMeta = {}): models.Gdp {
  const data = readObject(value);
  return withMeta(
    {
      annualized: optional(data.annualized, readBool),
      country: readString(data.country),
      currency: readString(data.currency),
      not_seasonally_adjusted: optional(data.not_seasonally_adjusted, readBool),
      period: readString(data.period),
      price_basis: optional(data.price_basis, readString),
      released_on: readString(data.released_on),
      seasonal_adjustment: optional(data.seasonal_adjustment, readString),
      source: optional(data.source, decodeSeriesSource),
      value: readDecimal(data.value),
    },
    meta,
  );
}
export function decodeGdpDeflatorHistory(
  value: unknown,
  meta: ResponseMeta = {},
): models.GdpDeflatorHistory {
  const data = readObject(value);
  return withMeta(
    {
      country: readString(data.country),
      currency: optional(data.currency, readString),
      next_cursor: optional(data.next_cursor, readCursor),
      observations: ((value: unknown) =>
        readArray(value).map((item) => decodeDepthObservation(item)))(
        data.observations,
      ),
      series_id: readString(data.series_id),
      source: decodeSeriesSource(data.source),
      unit: readString(data.unit),
    },
    meta,
  );
}
export function decodeGdpDeflatorLatest(
  value: unknown,
  meta: ResponseMeta = {},
): models.GdpDeflatorLatest {
  const data = readObject(value);
  return withMeta(
    {
      country: readString(data.country),
      currency: optional(data.currency, readString),
      period: readString(data.period),
      release_status: optional(data.release_status, readString),
      released_on: optional(data.released_on, readString),
      series_id: readString(data.series_id),
      source: decodeSeriesSource(data.source),
      status: optional(data.status, readString),
      unit: readString(data.unit),
      value: readDecimal(data.value),
    },
    meta,
  );
}
export function decodeGdpGrowth(
  value: unknown,
  meta: ResponseMeta = {},
): models.GdpGrowth {
  const data = readObject(value);
  return withMeta(
    {
      annualization: optional(data.annualization, readString),
      annualized: optional(data.annualized, readBool),
      calculated: optional(data.calculated, (value: unknown) =>
        readArray(value).map((item) => readString(item)),
      ),
      country: readString(data.country),
      not_seasonally_adjusted: optional(data.not_seasonally_adjusted, readBool),
      period: readString(data.period),
      provisional: optional(data.provisional, readBool),
      published_at: optional(data.published_at, readString),
      quarter_over_quarter: optional(data.quarter_over_quarter, readDecimal),
      quarter_over_quarter_not_seasonally_adjusted: optional(
        data.quarter_over_quarter_not_seasonally_adjusted,
        readBool,
      ),
      quarter_over_quarter_seasonal_adjustment: optional(
        data.quarter_over_quarter_seasonal_adjustment,
        readString,
      ),
      quarter_over_quarter_seasonally_adjusted: optional(
        data.quarter_over_quarter_seasonally_adjusted,
        readBool,
      ),
      released_on: readString(data.released_on),
      seasonal_adjustment: optional(data.seasonal_adjustment, readString),
      seasonally_adjusted: optional(data.seasonally_adjusted, readBool),
      source: optional(data.source, decodeSeriesSource),
      stage: optional(data.stage, readString),
      year_over_year: readDecimal(data.year_over_year),
      year_over_year_not_seasonally_adjusted: optional(
        data.year_over_year_not_seasonally_adjusted,
        readBool,
      ),
      year_over_year_seasonal_adjustment: optional(
        data.year_over_year_seasonal_adjustment,
        readString,
      ),
      year_over_year_seasonally_adjusted: optional(
        data.year_over_year_seasonally_adjusted,
        readBool,
      ),
      year_to_date: optional(data.year_to_date, readDecimal),
    },
    meta,
  );
}
export function decodeGdpGrowthHistory(
  value: unknown,
  meta: ResponseMeta = {},
): models.GdpGrowthHistory {
  const data = readObject(value);
  return withMeta(
    {
      annualization: optional(data.annualization, readString),
      annualized: optional(data.annualized, readBool),
      as_of: optional(data.as_of, readString),
      country: readString(data.country),
      frequency: optional(data.frequency, readString),
      next_cursor: optional(data.next_cursor, readCursor),
      not_seasonally_adjusted: optional(data.not_seasonally_adjusted, readBool),
      observations: ((value: unknown) =>
        readArray(value).map((item) =>
          decodeGdpGrowthHistoryObservation(item),
        ))(data.observations),
      quarter_over_quarter_not_seasonally_adjusted: optional(
        data.quarter_over_quarter_not_seasonally_adjusted,
        readBool,
      ),
      quarter_over_quarter_seasonal_adjustment: optional(
        data.quarter_over_quarter_seasonal_adjustment,
        readString,
      ),
      quarter_over_quarter_seasonally_adjusted: optional(
        data.quarter_over_quarter_seasonally_adjusted,
        readBool,
      ),
      seasonal_adjustment: optional(data.seasonal_adjustment, readString),
      seasonally_adjusted: optional(data.seasonally_adjusted, readBool),
      source: optional(data.source, decodeSeriesSource),
      start: optional(data.start, readString),
      year_over_year_not_seasonally_adjusted: optional(
        data.year_over_year_not_seasonally_adjusted,
        readBool,
      ),
      year_over_year_seasonal_adjustment: optional(
        data.year_over_year_seasonal_adjustment,
        readString,
      ),
      year_over_year_seasonally_adjusted: optional(
        data.year_over_year_seasonally_adjusted,
        readBool,
      ),
    },
    meta,
  );
}
export function decodeGdpGrowthHistoryObservation(
  value: unknown,
): models.GdpGrowthHistoryObservation {
  const data = readObject(value);
  return {
    annualization: optional(data.annualization, readString),
    annualized: optional(data.annualized, readBool),
    calculated: optional(data.calculated, (value: unknown) =>
      readArray(value).map((item) => readString(item)),
    ),
    first_reported_at: optional(data.first_reported_at, readString),
    not_seasonally_adjusted: optional(data.not_seasonally_adjusted, readBool),
    period: readString(data.period),
    provisional: optional(data.provisional, readBool),
    quarter_over_quarter: optional(data.quarter_over_quarter, readDecimal),
    quarter_over_quarter_not_seasonally_adjusted: optional(
      data.quarter_over_quarter_not_seasonally_adjusted,
      readBool,
    ),
    quarter_over_quarter_seasonal_adjustment: optional(
      data.quarter_over_quarter_seasonal_adjustment,
      readString,
    ),
    quarter_over_quarter_seasonally_adjusted: optional(
      data.quarter_over_quarter_seasonally_adjusted,
      readBool,
    ),
    seasonal_adjustment: optional(data.seasonal_adjustment, readString),
    seasonally_adjusted: optional(data.seasonally_adjusted, readBool),
    source: optional(data.source, decodeSeriesSource),
    stage: optional(data.stage, readString),
    year_over_year: optional(data.year_over_year, readDecimal),
    year_over_year_not_seasonally_adjusted: optional(
      data.year_over_year_not_seasonally_adjusted,
      readBool,
    ),
    year_over_year_seasonal_adjustment: optional(
      data.year_over_year_seasonal_adjustment,
      readString,
    ),
    year_over_year_seasonally_adjusted: optional(
      data.year_over_year_seasonally_adjusted,
      readBool,
    ),
    year_to_date: optional(data.year_to_date, readDecimal),
  };
}
export function decodeGdpHistory(
  value: unknown,
  meta: ResponseMeta = {},
): models.GdpHistory {
  const data = readObject(value);
  return withMeta(
    {
      annualized: optional(data.annualized, readBool),
      as_of: optional(data.as_of, readString),
      country: readString(data.country),
      currency: readString(data.currency),
      frequency: optional(data.frequency, readString),
      next_cursor: optional(data.next_cursor, readCursor),
      not_seasonally_adjusted: optional(data.not_seasonally_adjusted, readBool),
      observations: ((value: unknown) =>
        readArray(value).map((item) => decodeGdpHistoryObservation(item)))(
        data.observations,
      ),
      price_basis: optional(data.price_basis, readString),
      seasonal_adjustment: optional(data.seasonal_adjustment, readString),
      source: optional(data.source, decodeSeriesSource),
      start: optional(data.start, readString),
    },
    meta,
  );
}
export function decodeGdpHistoryObservation(
  value: unknown,
): models.GdpHistoryObservation {
  const data = readObject(value);
  return {
    first_reported_at: optional(data.first_reported_at, readString),
    period: readString(data.period),
    value: readDecimal(data.value),
  };
}
export function decodeGovernmentConsumptionHistory(
  value: unknown,
  meta: ResponseMeta = {},
): models.GovernmentConsumptionHistory {
  const data = readObject(value);
  return withMeta(
    {
      country: readString(data.country),
      currency: optional(data.currency, readString),
      next_cursor: optional(data.next_cursor, readCursor),
      observations: ((value: unknown) =>
        readArray(value).map((item) => decodeDepthObservation(item)))(
        data.observations,
      ),
      price_basis: readString(data.price_basis),
      series_id: readString(data.series_id),
      source: decodeSeriesSource(data.source),
      unit: readString(data.unit),
    },
    meta,
  );
}
export function decodeGovernmentConsumptionLatest(
  value: unknown,
  meta: ResponseMeta = {},
): models.GovernmentConsumptionLatest {
  const data = readObject(value);
  return withMeta(
    {
      country: readString(data.country),
      currency: optional(data.currency, readString),
      period: readString(data.period),
      price_basis: readString(data.price_basis),
      release_status: optional(data.release_status, readString),
      released_on: optional(data.released_on, readString),
      series_id: readString(data.series_id),
      source: decodeSeriesSource(data.source),
      status: optional(data.status, readString),
      unit: readString(data.unit),
      value: readDecimal(data.value),
    },
    meta,
  );
}
export function decodeGovernmentDefinition(
  value: unknown,
): models.GovernmentDefinition {
  const data = readObject(value);
  return {
    annualization: readString(data.annualization),
    government_scope: readString(data.government_scope),
    price_basis: readString(data.price_basis),
    reference_period: optional(data.reference_period, readString),
    seasonal_adjustment: readString(data.seasonal_adjustment),
  };
}
export function decodeGovernmentFinance(
  value: unknown,
  meta: ResponseMeta = {},
): models.GovernmentFinance {
  const data = readObject(value);
  return withMeta(
    {
      country: readString(data.country),
      edition: readString(data.edition),
      indicator: readString(data.indicator),
      kind: readString(data.kind),
      source: optional(data.source, readString),
      unit: readString(data.unit),
      value: readDecimal(data.value),
      year: readInt(data.year),
    },
    meta,
  );
}
export function decodeGovernmentFinanceHistory(
  value: unknown,
  meta: ResponseMeta = {},
): models.GovernmentFinanceHistory {
  const data = readObject(value);
  return withMeta(
    {
      country: readString(data.country),
      edition: readString(data.edition),
      indicator: readString(data.indicator),
      observations: ((value: unknown) =>
        readArray(value).map((item) => decodeGovernmentFinanceValue(item)))(
        data.observations,
      ),
      source: optional(data.source, readString),
      unit: readString(data.unit),
    },
    meta,
  );
}
export function decodeGovernmentFinanceValue(
  value: unknown,
): models.GovernmentFinanceValue {
  const data = readObject(value);
  return {
    kind: readString(data.kind),
    value: readDecimal(data.value),
    year: readInt(data.year),
  };
}
export function decodeGovernmentSeries(
  value: unknown,
): models.GovernmentSeries {
  const data = readObject(value);
  return {
    kind: "GovernmentSeries" as const,
    country: readString(data.country),
    currency: optional(data.currency, readString),
    definition: decodeGovernmentDefinition(data.definition),
    family: readString(data.family),
    first_period: optional(data.first_period, readString),
    frequency: readString(data.frequency),
    is_default: optional(data.is_default, readBool),
    last_period: optional(data.last_period, readString),
    name: readString(data.name),
    series_id: readString(data.series_id),
    unit: readString(data.unit),
  };
}
export function decodeHarmonisedDefinition(
  value: unknown,
): models.HarmonisedDefinition {
  const data = readObject(value);
  return {
    annualization: optional(data.annualization, readString),
    base_period: optional(data.base_period, readString),
    base_value: optional(data.base_value, readDecimal),
    classification: readString(data.classification),
    measure: readString(data.measure),
    seasonal_adjustment: readString(data.seasonal_adjustment),
  };
}
export function decodeHarmonisedInflationHistory(
  value: unknown,
  meta: ResponseMeta = {},
): models.HarmonisedInflationHistory {
  const data = readObject(value);
  return withMeta(
    {
      base_period: optional(data.base_period, readString),
      base_value: optional(data.base_value, readDecimal),
      classification: readString(data.classification),
      country: readString(data.country),
      currency: optional(data.currency, readString),
      measure: readString(data.measure),
      next_cursor: optional(data.next_cursor, readCursor),
      observations: ((value: unknown) =>
        readArray(value).map((item) => decodeSignedDepthObservation(item)))(
        data.observations,
      ),
      seasonal_adjustment: readString(data.seasonal_adjustment),
      series_id: readString(data.series_id),
      source: decodeSeriesSource(data.source),
      unit: readString(data.unit),
    },
    meta,
  );
}
export function decodeHarmonisedInflationLatest(
  value: unknown,
  meta: ResponseMeta = {},
): models.HarmonisedInflationLatest {
  const data = readObject(value);
  return withMeta(
    {
      base_period: optional(data.base_period, readString),
      base_value: optional(data.base_value, readDecimal),
      classification: readString(data.classification),
      country: readString(data.country),
      currency: optional(data.currency, readString),
      measure: readString(data.measure),
      period: readString(data.period),
      release_status: optional(data.release_status, readString),
      seasonal_adjustment: readString(data.seasonal_adjustment),
      series_id: readString(data.series_id),
      source: decodeSeriesSource(data.source),
      status: optional(data.status, readString),
      unit: readString(data.unit),
      value: readDecimal(data.value),
    },
    meta,
  );
}
export function decodeHarmonisedInflationSeries(
  value: unknown,
): models.HarmonisedInflationSeries {
  const data = readObject(value);
  return {
    kind: "HarmonisedInflationSeries" as const,
    country: readString(data.country),
    currency: optional(data.currency, readString),
    definition: decodeHarmonisedDefinition(data.definition),
    family: readString(data.family),
    first_period: optional(data.first_period, readString),
    frequency: readString(data.frequency),
    is_default: optional(data.is_default, readBool),
    last_period: optional(data.last_period, readString),
    name: readString(data.name),
    series_id: readString(data.series_id),
    unit: readString(data.unit),
  };
}
export function decodeHijriDate(value: unknown): models.HijriDate {
  const data = readObject(value);
  return {
    adjustment: readInt(data.adjustment),
    after_sunset: readBool(data.after_sunset),
    day: readInt(data.day),
    days_in_month: readInt(data.days_in_month),
    method: readString(data.method),
    month: readInt(data.month),
    official: optional(data.official, decodeHijriOfficial),
    year: readInt(data.year),
  };
}
export function decodeHijriOfficial(value: unknown): models.HijriOfficial {
  const data = readObject(value);
  return {
    country: readString(data.country),
    day: optional(data.day, readInt),
    status: readString(data.status),
  };
}
export function decodeHijriOfficialMonth(
  value: unknown,
): models.HijriOfficialMonth {
  const data = readObject(value);
  return {
    announced_on: optional(data.announced_on, readString),
    authority: optional(data.authority, readString),
    calculated_start: readString(data.calculated_start),
    decision_expected_on: optional(data.decision_expected_on, readString),
    month: readInt(data.month),
    no_feed: optional(data.no_feed, readBool),
    official_start: optional(data.official_start, readString),
    revised: readBool(data.revised),
    source: optional(data.source, readString),
    source_url: optional(data.source_url, readString),
    status: readString(data.status),
    updated_at: readString(data.updated_at),
  };
}
export function decodeHijriYearResponse(
  value: unknown,
  meta: ResponseMeta = {},
): models.HijriYearResponse {
  const data = readObject(value);
  return withMeta(
    {
      country: readString(data.country),
      months: ((value: unknown) =>
        readArray(value).map((item) => decodeHijriOfficialMonth(item)))(
        data.months,
      ),
      year: readInt(data.year),
    },
    meta,
  );
}
export function decodeHinduDate(value: unknown): models.HinduDate {
  const data = readObject(value);
  return {
    adhika: readBool(data.adhika),
    days_in_month: readInt(data.days_in_month),
    location: decodeHinduLocation(data.location),
    method: readString(data.method),
    month: readString(data.month),
    month_number: readInt(data.month_number),
    paksha: readString(data.paksha),
    scheme: readString(data.scheme),
    shaka_samvat: readInt(data.shaka_samvat),
    tithi: readInt(data.tithi),
    vikram_samvat: readInt(data.vikram_samvat),
  };
}
export function decodeHinduLocation(value: unknown): models.HinduLocation {
  const data = readObject(value);
  return {
    lat: readDecimalNumber(data.lat),
    lon: readDecimalNumber(data.lon),
    timezone: readString(data.timezone),
  };
}
export function decodeHouseholdConsumptionHistory(
  value: unknown,
  meta: ResponseMeta = {},
): models.HouseholdConsumptionHistory {
  const data = readObject(value);
  return withMeta(
    {
      country: readString(data.country),
      currency: optional(data.currency, readString),
      household_scope: readString(data.household_scope),
      next_cursor: optional(data.next_cursor, readCursor),
      observations: ((value: unknown) =>
        readArray(value).map((item) => decodeDepthObservation(item)))(
        data.observations,
      ),
      price_basis: readString(data.price_basis),
      series_id: readString(data.series_id),
      source: decodeSeriesSource(data.source),
      unit: readString(data.unit),
    },
    meta,
  );
}
export function decodeHouseholdConsumptionLatest(
  value: unknown,
  meta: ResponseMeta = {},
): models.HouseholdConsumptionLatest {
  const data = readObject(value);
  return withMeta(
    {
      country: readString(data.country),
      currency: optional(data.currency, readString),
      household_scope: readString(data.household_scope),
      period: readString(data.period),
      price_basis: readString(data.price_basis),
      release_status: optional(data.release_status, readString),
      released_on: optional(data.released_on, readString),
      series_id: readString(data.series_id),
      source: decodeSeriesSource(data.source),
      status: optional(data.status, readString),
      unit: readString(data.unit),
      value: readDecimal(data.value),
    },
    meta,
  );
}
export function decodeHouseholdDefinition(
  value: unknown,
): models.HouseholdDefinition {
  const data = readObject(value);
  return {
    annualization: readString(data.annualization),
    household_scope: readString(data.household_scope),
    price_basis: readString(data.price_basis),
    reference_period: optional(data.reference_period, readString),
    seasonal_adjustment: readString(data.seasonal_adjustment),
  };
}
export function decodeHouseholdSeries(value: unknown): models.HouseholdSeries {
  const data = readObject(value);
  return {
    kind: "HouseholdSeries" as const,
    country: readString(data.country),
    currency: optional(data.currency, readString),
    definition: decodeHouseholdDefinition(data.definition),
    family: readString(data.family),
    first_period: optional(data.first_period, readString),
    frequency: readString(data.frequency),
    is_default: optional(data.is_default, readBool),
    last_period: optional(data.last_period, readString),
    name: readString(data.name),
    series_id: readString(data.series_id),
    unit: readString(data.unit),
  };
}
export function decodeHsCode(value: unknown): models.HsCode {
  const data = readObject(value);
  return {
    code: readString(data.code),
    label: readString(data.label),
    level: readInt(data.level),
    parent: optional(data.parent, readString),
  };
}
export function decodeHsCodeDetail(
  value: unknown,
  meta: ResponseMeta = {},
): models.HsCodeDetail {
  const data = readObject(value);
  return withMeta(
    {
      children: ((value: unknown) =>
        readArray(value).map((item) => decodeHsCode(item)))(data.children),
      classification: readString(data.classification),
      code: readString(data.code),
      edition: readString(data.edition),
      label: readString(data.label),
      level: readInt(data.level),
      parent: optional(data.parent, readString),
    },
    meta,
  );
}
export function decodeHsCodeList(
  value: unknown,
  meta: ResponseMeta = {},
): models.HsCodeList {
  const data = readObject(value);
  return withMeta(
    {
      classification: readString(data.classification),
      codes: ((value: unknown) =>
        readArray(value).map((item) => decodeHsCode(item)))(data.codes),
      edition: readString(data.edition),
      next_cursor: optional(data.next_cursor, readCursor),
      total: readInt(data.total),
    },
    meta,
  );
}
export function decodeIndexDefinition(value: unknown): models.IndexDefinition {
  const data = readObject(value);
  return {
    base_period: readString(data.base_period),
    base_value: readDecimal(data.base_value),
    seasonal_adjustment: readString(data.seasonal_adjustment),
  };
}
export function decodeIndustrialDefinition(
  value: unknown,
): models.IndustrialDefinition {
  const data = readObject(value);
  return {
    base_period: readString(data.base_period),
    base_value: readDecimal(data.base_value),
    classification: readString(data.classification),
    industry_scope: readString(data.industry_scope),
    seasonal_adjustment: readString(data.seasonal_adjustment),
  };
}
export function decodeIndustrialObservation(
  value: unknown,
): models.IndustrialObservation {
  const data = readObject(value);
  return {
    calculated: optional(data.calculated, (value: unknown) =>
      readArray(value).map((item) => readString(item)),
    ),
    month_over_month: optional(data.month_over_month, readDecimal),
    period: readString(data.period),
    release_status: optional(data.release_status, readString),
    status: optional(data.status, readString),
    value: readDecimal(data.value),
    year_over_year: optional(data.year_over_year, readDecimal),
  };
}
export function decodeIndustrialProductionHistory(
  value: unknown,
  meta: ResponseMeta = {},
): models.IndustrialProductionHistory {
  const data = readObject(value);
  return withMeta(
    {
      base_period: readString(data.base_period),
      base_value: readDecimal(data.base_value),
      country: readString(data.country),
      currency: optional(data.currency, readString),
      next_cursor: optional(data.next_cursor, readCursor),
      observations: ((value: unknown) =>
        readArray(value).map((item) => decodeIndustrialObservation(item)))(
        data.observations,
      ),
      seasonal_adjustment: readString(data.seasonal_adjustment),
      series_id: readString(data.series_id),
      source: decodeSeriesSource(data.source),
      unit: readString(data.unit),
    },
    meta,
  );
}
export function decodeIndustrialProductionLatest(
  value: unknown,
  meta: ResponseMeta = {},
): models.IndustrialProductionLatest {
  const data = readObject(value);
  return withMeta(
    {
      base_period: readString(data.base_period),
      base_value: readDecimal(data.base_value),
      calculated: optional(data.calculated, (value: unknown) =>
        readArray(value).map((item) => readString(item)),
      ),
      country: readString(data.country),
      currency: optional(data.currency, readString),
      month_over_month: optional(data.month_over_month, readDecimal),
      period: readString(data.period),
      release_status: optional(data.release_status, readString),
      seasonal_adjustment: readString(data.seasonal_adjustment),
      series_id: readString(data.series_id),
      source: decodeSeriesSource(data.source),
      status: optional(data.status, readString),
      unit: readString(data.unit),
      value: readDecimal(data.value),
      year_over_year: optional(data.year_over_year, readDecimal),
    },
    meta,
  );
}
export function decodeIndustrialSeries(
  value: unknown,
): models.IndustrialSeries {
  const data = readObject(value);
  return {
    kind: "IndustrialSeries" as const,
    country: readString(data.country),
    currency: optional(data.currency, readString),
    definition: decodeIndustrialDefinition(data.definition),
    family: readString(data.family),
    first_period: optional(data.first_period, readString),
    frequency: readString(data.frequency),
    is_default: optional(data.is_default, readBool),
    last_period: optional(data.last_period, readString),
    name: readString(data.name),
    series_id: readString(data.series_id),
    unit: readString(data.unit),
  };
}
export function decodeInflation(
  value: unknown,
  meta: ResponseMeta = {},
): models.Inflation {
  const data = readObject(value);
  return withMeta(
    {
      calculated: optional(data.calculated, (value: unknown) =>
        readArray(value).map((item) => readString(item)),
      ),
      country: readString(data.country),
      month_over_month: optional(data.month_over_month, readDecimal),
      month_over_month_seasonally_adjusted: optional(
        data.month_over_month_seasonally_adjusted,
        readBool,
      ),
      note: optional(data.note, readString),
      period: readString(data.period),
      provisional: optional(data.provisional, readBool),
      published_at: optional(data.published_at, readString),
      quarter_over_quarter: optional(data.quarter_over_quarter, readDecimal),
      released_on: readString(data.released_on),
      source: optional(data.source, decodeSeriesSource),
      stage: optional(data.stage, readString),
      year_over_year: optional(data.year_over_year, readDecimal),
      year_to_date: optional(data.year_to_date, readDecimal),
    },
    meta,
  );
}
export function decodeInflationCalculator(
  value: unknown,
  meta: ResponseMeta = {},
): models.InflationCalculator {
  const data = readObject(value);
  return withMeta(
    {
      amount: readDecimal(data.amount),
      country: readString(data.country),
      cumulative_inflation_percent: readDecimal(
        data.cumulative_inflation_percent,
      ),
      from: readString(data.from),
      from_index: decodeCalculatorIndex(data.from_index),
      result: readDecimal(data.result),
      source: optional(data.source, decodeCalculatorSource),
      to: readString(data.to),
      to_index: decodeCalculatorIndex(data.to_index),
    },
    meta,
  );
}
export function decodeInflationExpectation(
  value: unknown,
  meta: ResponseMeta = {},
): models.InflationExpectation {
  const data = readObject(value);
  return withMeta(
    {
      country: readString(data.country),
      horizon_years: readInt(data.horizon_years),
      kind: readString(data.kind),
      measure: readString(data.measure),
      method: readString(data.method),
      nominal_yield_percent: optional(data.nominal_yield_percent, readDecimal),
      period: readString(data.period),
      real_yield_percent: optional(data.real_yield_percent, readDecimal),
      source: readString(data.source),
      value_percent: readDecimal(data.value_percent),
    },
    meta,
  );
}
export function decodeInflationExpectationHistory(
  value: unknown,
  meta: ResponseMeta = {},
): models.InflationExpectationHistory {
  const data = readObject(value);
  return withMeta(
    {
      country: readString(data.country),
      horizon_years: readInt(data.horizon_years),
      kind: readString(data.kind),
      measure: readString(data.measure),
      method: readString(data.method),
      next_cursor: optional(data.next_cursor, readCursor),
      observations: ((value: unknown) =>
        readArray(value).map((item) => decodeInflationExpectationPoint(item)))(
        data.observations,
      ),
      source: readString(data.source),
    },
    meta,
  );
}
export function decodeInflationExpectationPoint(
  value: unknown,
): models.InflationExpectationPoint {
  const data = readObject(value);
  return {
    nominal_yield_percent: optional(data.nominal_yield_percent, readDecimal),
    period: readString(data.period),
    real_yield_percent: optional(data.real_yield_percent, readDecimal),
    value_percent: readDecimal(data.value_percent),
  };
}
export function decodeInflationHistory(
  value: unknown,
  meta: ResponseMeta = {},
): models.InflationHistory {
  const data = readObject(value);
  return withMeta(
    {
      as_of: optional(data.as_of, readString),
      country: readString(data.country),
      frequency: optional(data.frequency, readString),
      month_over_month_seasonally_adjusted: optional(
        data.month_over_month_seasonally_adjusted,
        readBool,
      ),
      next_cursor: optional(data.next_cursor, readCursor),
      observations: ((value: unknown) =>
        readArray(value).map((item) =>
          decodeInflationHistoryObservation(item),
        ))(data.observations),
      source: optional(data.source, decodeSeriesSource),
      start: optional(data.start, readString),
    },
    meta,
  );
}
export function decodeInflationHistoryObservation(
  value: unknown,
): models.InflationHistoryObservation {
  const data = readObject(value);
  return {
    calculated: optional(data.calculated, (value: unknown) =>
      readArray(value).map((item) => readString(item)),
    ),
    first_reported_at: optional(data.first_reported_at, readString),
    month_over_month: optional(data.month_over_month, readDecimal),
    month_over_month_seasonally_adjusted: optional(
      data.month_over_month_seasonally_adjusted,
      readBool,
    ),
    period: readString(data.period),
    provisional: optional(data.provisional, readBool),
    quarter_over_quarter: optional(data.quarter_over_quarter, readDecimal),
    source: optional(data.source, decodeSeriesSource),
    stage: optional(data.stage, readString),
    year_over_year: optional(data.year_over_year, readDecimal),
    year_to_date: optional(data.year_to_date, readDecimal),
  };
}
export function decodeInvestmentHistory(
  value: unknown,
  meta: ResponseMeta = {},
): models.InvestmentHistory {
  const data = readObject(value);
  return withMeta(
    {
      country: readString(data.country),
      currency: optional(data.currency, readString),
      next_cursor: optional(data.next_cursor, readCursor),
      observations: ((value: unknown) =>
        readArray(value).map((item) => decodeDepthObservation(item)))(
        data.observations,
      ),
      price_basis: readString(data.price_basis),
      series_id: readString(data.series_id),
      source: decodeSeriesSource(data.source),
      unit: readString(data.unit),
    },
    meta,
  );
}
export function decodeInvestmentLatest(
  value: unknown,
  meta: ResponseMeta = {},
): models.InvestmentLatest {
  const data = readObject(value);
  return withMeta(
    {
      country: readString(data.country),
      currency: optional(data.currency, readString),
      period: readString(data.period),
      price_basis: readString(data.price_basis),
      release_status: optional(data.release_status, readString),
      released_on: optional(data.released_on, readString),
      series_id: readString(data.series_id),
      source: decodeSeriesSource(data.source),
      status: optional(data.status, readString),
      unit: readString(data.unit),
      value: readDecimal(data.value),
    },
    meta,
  );
}
export function decodeInvestmentSeries(
  value: unknown,
): models.InvestmentSeries {
  const data = readObject(value);
  return {
    kind: "InvestmentSeries" as const,
    country: readString(data.country),
    currency: optional(data.currency, readString),
    definition: decodeMoneyDefinition(data.definition),
    family: readString(data.family),
    first_period: optional(data.first_period, readString),
    frequency: readString(data.frequency),
    is_default: optional(data.is_default, readBool),
    last_period: optional(data.last_period, readString),
    name: readString(data.name),
    series_id: readString(data.series_id),
    unit: readString(data.unit),
  };
}
export function decodeJapaneseDate(value: unknown): models.JapaneseDate {
  const data = readObject(value);
  return {
    day: readInt(data.day),
    day_pillar: readString(data.day_pillar),
    days_in_month: readInt(data.days_in_month),
    era: decodeJapaneseEra(data.era),
    leap_month: readBool(data.leap_month),
    method: readString(data.method),
    month: readInt(data.month),
    year: readInt(data.year),
    year_pillar: readString(data.year_pillar),
    zodiac: readString(data.zodiac),
  };
}
export function decodeJapaneseEra(value: unknown): models.JapaneseEra {
  const data = readObject(value);
  return {
    key: readString(data.key),
    year: readInt(data.year),
  };
}
export function decodeJobVacancies(
  value: unknown,
  meta: ResponseMeta = {},
): models.JobVacancies {
  const data = readObject(value);
  return withMeta(
    {
      calculated: optional(data.calculated, (value: unknown) =>
        readArray(value).map((item) => readString(item)),
      ),
      country: readString(data.country),
      month_over_month: optional(data.month_over_month, readDecimal),
      new_openings: optional(data.new_openings, readDecimal),
      new_openings_not_seasonally_adjusted: optional(
        data.new_openings_not_seasonally_adjusted,
        readDecimal,
      ),
      openings: optional(data.openings, readDecimal),
      openings_not_seasonally_adjusted: optional(
        data.openings_not_seasonally_adjusted,
        readDecimal,
      ),
      openings_per_applicant: optional(
        data.openings_per_applicant,
        readDecimal,
      ),
      openings_per_applicant_not_seasonally_adjusted: optional(
        data.openings_per_applicant_not_seasonally_adjusted,
        readDecimal,
      ),
      openings_rate: optional(data.openings_rate, readDecimal),
      openings_rate_not_seasonally_adjusted: optional(
        data.openings_rate_not_seasonally_adjusted,
        readDecimal,
      ),
      period: readString(data.period),
      quarter_over_quarter: optional(data.quarter_over_quarter, readDecimal),
      released_on: optional(data.released_on, readString),
      seasonally_adjusted: readBool(data.seasonally_adjusted),
      sector: readString(data.sector),
      source: optional(data.source, decodeSeriesSource),
      year_over_year: optional(data.year_over_year, readDecimal),
    },
    meta,
  );
}
export function decodeJobVacanciesHistory(
  value: unknown,
  meta: ResponseMeta = {},
): models.JobVacanciesHistory {
  const data = readObject(value);
  return withMeta(
    {
      country: readString(data.country),
      next_cursor: optional(data.next_cursor, readCursor),
      observations: ((value: unknown) =>
        readArray(value).map((item) => decodeJobVacanciesObservation(item)))(
        data.observations,
      ),
      seasonally_adjusted: readBool(data.seasonally_adjusted),
      sector: readString(data.sector),
      source: optional(data.source, decodeSeriesSource),
    },
    meta,
  );
}
export function decodeJobVacanciesObservation(
  value: unknown,
): models.JobVacanciesObservation {
  const data = readObject(value);
  return {
    calculated: optional(data.calculated, (value: unknown) =>
      readArray(value).map((item) => readString(item)),
    ),
    month_over_month: optional(data.month_over_month, readDecimal),
    new_openings: optional(data.new_openings, readDecimal),
    new_openings_not_seasonally_adjusted: optional(
      data.new_openings_not_seasonally_adjusted,
      readDecimal,
    ),
    openings: optional(data.openings, readDecimal),
    openings_not_seasonally_adjusted: optional(
      data.openings_not_seasonally_adjusted,
      readDecimal,
    ),
    openings_per_applicant: optional(data.openings_per_applicant, readDecimal),
    openings_per_applicant_not_seasonally_adjusted: optional(
      data.openings_per_applicant_not_seasonally_adjusted,
      readDecimal,
    ),
    openings_rate: optional(data.openings_rate, readDecimal),
    openings_rate_not_seasonally_adjusted: optional(
      data.openings_rate_not_seasonally_adjusted,
      readDecimal,
    ),
    period: readString(data.period),
    quarter_over_quarter: optional(data.quarter_over_quarter, readDecimal),
    year_over_year: optional(data.year_over_year, readDecimal),
  };
}
export function decodeLabourCosts(
  value: unknown,
  meta: ResponseMeta = {},
): models.LabourCosts {
  const data = readObject(value);
  return withMeta(
    {
      country: readString(data.country),
      labour_cost_index: optional(data.labour_cost_index, decodeLabourIndex),
      labour_productivity: optional(
        data.labour_productivity,
        decodeLabourIndex,
      ),
      period: readString(data.period),
      released_on: optional(data.released_on, readString),
      source: optional(data.source, decodeSeriesSource),
      unit_labour_costs: optional(data.unit_labour_costs, decodeLabourIndex),
    },
    meta,
  );
}
export function decodeLabourCostsHistory(
  value: unknown,
  meta: ResponseMeta = {},
): models.LabourCostsHistory {
  const data = readObject(value);
  return withMeta(
    {
      country: readString(data.country),
      next_cursor: optional(data.next_cursor, readCursor),
      observations: ((value: unknown) =>
        readArray(value).map((item) => decodeLabourCostsObservation(item)))(
        data.observations,
      ),
      source: optional(data.source, decodeSeriesSource),
    },
    meta,
  );
}
export function decodeLabourCostsObservation(
  value: unknown,
): models.LabourCostsObservation {
  const data = readObject(value);
  return {
    labour_cost_index: optional(data.labour_cost_index, decodeLabourIndex),
    labour_productivity: optional(data.labour_productivity, decodeLabourIndex),
    period: readString(data.period),
    unit_labour_costs: optional(data.unit_labour_costs, decodeLabourIndex),
  };
}
export function decodeLabourForceParticipation(
  value: unknown,
  meta: ResponseMeta = {},
): models.LabourForceParticipation {
  const data = readObject(value);
  return withMeta(
    {
      country: readString(data.country),
      period: readString(data.period),
      rate: readDecimal(data.rate),
      released_on: readString(data.released_on),
      source: optional(data.source, decodeSeriesSource),
    },
    meta,
  );
}
export function decodeLabourIndex(value: unknown): models.LabourIndex {
  const data = readObject(value);
  return {
    annualized_change: optional(data.annualized_change, readDecimal),
    calculated: optional(data.calculated, (value: unknown) =>
      readArray(value).map((item) => readString(item)),
    ),
    index_base: readString(data.index_base),
    month_over_month: optional(data.month_over_month, readDecimal),
    quarter_over_quarter: optional(data.quarter_over_quarter, readDecimal),
    seasonally_adjusted: readBool(data.seasonally_adjusted),
    sector: readString(data.sector),
    value: readDecimal(data.value),
    year_over_year: optional(data.year_over_year, readDecimal),
  };
}
export function decodeLendingBorrower(value: unknown): models.LendingBorrower {
  const data = readObject(value);
  return {
    lei: optional(data.lei, readString),
    name: readString(data.name),
    value: optional(data.value, readDecimal),
  };
}
export function decodeLineItemsInput(value: unknown): models.LineItemsInput {
  const data = readObject(value);
  return {
    end_date: optional(data.end_date, readString),
    limit: optional(data.limit, readInt),
    line_items: ((value: unknown) =>
      readArray(value).map((item) => readString(item)))(data.line_items),
    period: optional(data.period, readString),
    start_date: optional(data.start_date, readString),
    tickers: ((value: unknown) =>
      readArray(value).map((item) => readString(item)))(data.tickers),
  };
}
export function decodeLineItemsPage(
  value: unknown,
  meta: ResponseMeta = {},
): models.LineItemsPage {
  const data = readObject(value);
  return withMeta(
    {
      not_found: optional(data.not_found, (value: unknown) =>
        readArray(value).map((item) => readString(item)),
      ),
      results: ((value: unknown) =>
        readArray(value).map((item) => decodeLineItemsResult(item)))(
        data.results,
      ),
    },
    meta,
  );
}
export function decodeLineItemsResult(value: unknown): models.LineItemsResult {
  const data = readObject(value);
  return {
    annual: optional(data.annual, (value: unknown) =>
      readArray(value).map((item) => decodeFinancialRow(item)),
    ),
    as_of: optional(data.as_of, readString),
    basis: optional(data.basis, readString),
    currency: optional(data.currency, readString),
    from_fy: optional(data.from_fy, readInt),
    id: readString(data.id),
    quarterly: optional(data.quarterly, (value: unknown) =>
      readArray(value).map((item) => decodeFinancialRow(item)),
    ),
    semiannual: optional(data.semiannual, (value: unknown) =>
      readArray(value).map((item) => decodeFinancialRow(item)),
    ),
    ttm: optional(data.ttm, (value: unknown) =>
      readArray(value).map((item) => decodeFinancialRow(item)),
    ),
  };
}
export function decodeListedSecurity(value: unknown): models.ListedSecurity {
  const data = readObject(value);
  return {
    cik: optional(data.cik, readString),
    composite_figi: optional(data.composite_figi, readString),
    country: optional(data.country, readString),
    currency: readString(data.currency),
    figi: optional(data.figi, readString),
    id: readString(data.id),
    isin: optional(data.isin, readString),
    last_listed_on: optional(data.last_listed_on, readString),
    mic: readString(data.mic),
    name: readString(data.name),
    share_class_figi: optional(data.share_class_figi, readString),
    symbol: readString(data.symbol),
    type: readString(data.type),
  };
}
export function decodeLunisolarDate(value: unknown): models.LunisolarDate {
  const data = readObject(value);
  return {
    day: readInt(data.day),
    day_pillar: readString(data.day_pillar),
    days_in_month: readInt(data.days_in_month),
    leap_month: readBool(data.leap_month),
    method: readString(data.method),
    month: readInt(data.month),
    year: readInt(data.year),
    year_pillar: readString(data.year_pillar),
    zodiac: readString(data.zodiac),
  };
}
export function decodeMoneyDefinition(value: unknown): models.MoneyDefinition {
  const data = readObject(value);
  return {
    annualization: readString(data.annualization),
    price_basis: readString(data.price_basis),
    reference_period: optional(data.reference_period, readString),
    seasonal_adjustment: readString(data.seasonal_adjustment),
  };
}
export function decodeMoneySupplyDefinition(
  value: unknown,
): models.MoneySupplyDefinition {
  const data = readObject(value);
  return {
    aggregate: readString(data.aggregate),
    definition_label: readString(data.definition_label),
    seasonal_adjustment: readString(data.seasonal_adjustment),
  };
}
export function decodeMoneySupplyHistory(
  value: unknown,
  meta: ResponseMeta = {},
): models.MoneySupplyHistory {
  const data = readObject(value);
  return withMeta(
    {
      aggregate: readString(data.aggregate),
      country: readString(data.country),
      currency: optional(data.currency, readString),
      definition_label: readString(data.definition_label),
      next_cursor: optional(data.next_cursor, readCursor),
      observations: ((value: unknown) =>
        readArray(value).map((item) => decodeDepthObservation(item)))(
        data.observations,
      ),
      seasonal_adjustment: readString(data.seasonal_adjustment),
      series_id: readString(data.series_id),
      source: decodeSeriesSource(data.source),
      unit: readString(data.unit),
    },
    meta,
  );
}
export function decodeMoneySupplyLatest(
  value: unknown,
  meta: ResponseMeta = {},
): models.MoneySupplyLatest {
  const data = readObject(value);
  return withMeta(
    {
      aggregate: readString(data.aggregate),
      country: readString(data.country),
      currency: optional(data.currency, readString),
      definition_label: readString(data.definition_label),
      period: readString(data.period),
      release_status: optional(data.release_status, readString),
      seasonal_adjustment: readString(data.seasonal_adjustment),
      series_id: readString(data.series_id),
      source: decodeSeriesSource(data.source),
      status: optional(data.status, readString),
      unit: readString(data.unit),
      value: readDecimal(data.value),
    },
    meta,
  );
}
export function decodeMoneySupplySeries(
  value: unknown,
): models.MoneySupplySeries {
  const data = readObject(value);
  return {
    kind: "MoneySupplySeries" as const,
    country: readString(data.country),
    currency: optional(data.currency, readString),
    definition: decodeMoneySupplyDefinition(data.definition),
    family: readString(data.family),
    first_period: optional(data.first_period, readString),
    frequency: readString(data.frequency),
    is_default: optional(data.is_default, readBool),
    last_period: optional(data.last_period, readString),
    name: readString(data.name),
    series_id: readString(data.series_id),
    unit: readString(data.unit),
  };
}
export function decodeNoContent(
  value: unknown,
  meta: ResponseMeta = {},
): models.NoContent {
  readObject(value);
  return withMeta({}, meta);
}
export function decodePalmoilFfbMarketHistory(
  value: unknown,
  meta: ResponseMeta = {},
): models.PalmoilFfbMarketHistory {
  const data = readObject(value);
  return withMeta(
    {
      kind: "PalmoilFfbMarketHistory" as const,
      currency: readString(data.currency),
      next_cursor: optional(data.next_cursor, readCursor),
      observations: ((value: unknown) =>
        readArray(value).map((item) => decodePalmoilFfbObservation(item)))(
        data.observations,
      ),
      series_id: readString(data.series_id),
      unit: readString(data.unit),
      unit_key: readString(data.unit_key),
    },
    meta,
  );
}
export function decodePalmoilFfbMarketPrice(
  value: unknown,
  meta: ResponseMeta = {},
): models.PalmoilFfbMarketPrice {
  const data = readObject(value);
  return withMeta(
    {
      kind: "PalmoilFfbMarketPrice" as const,
      currency: readString(data.currency),
      period_end: readString(data.period_end),
      period_start: readString(data.period_start),
      price: readDecimal(data.price),
      revision: readInt(data.revision),
      series_id: readString(data.series_id),
      unit: readString(data.unit),
      unit_key: readString(data.unit_key),
    },
    meta,
  );
}
export function decodePalmoilFfbObservation(
  value: unknown,
): models.PalmoilFfbObservation {
  const data = readObject(value);
  return {
    kind: "PalmoilFfbObservation" as const,
    period_end: readString(data.period_end),
    period_start: readString(data.period_start),
    price: readDecimal(data.price),
    revision: readInt(data.revision),
  };
}
export function decodePalmoilMarketHistory(
  value: unknown,
  meta: ResponseMeta = {},
): models.PalmoilMarketHistory {
  const data = readObject(value);
  return withMeta(
    {
      kind: "PalmoilMarketHistory" as const,
      currency: readString(data.currency),
      next_cursor: optional(data.next_cursor, readCursor),
      observations: ((value: unknown) =>
        readArray(value).map((item) => decodePalmoilMarketObservation(item)))(
        data.observations,
      ),
      series_id: readString(data.series_id),
      unit: readString(data.unit),
      unit_key: readString(data.unit_key),
    },
    meta,
  );
}
export function decodePalmoilMarketObservation(
  value: unknown,
): models.PalmoilMarketObservation {
  const data = readObject(value);
  return {
    kind: "PalmoilMarketObservation" as const,
    period_end: readString(data.period_end),
    period_start: readString(data.period_start),
    price: readDecimal(data.price),
    price_month: readString(data.price_month),
    revision: readInt(data.revision),
  };
}
export function decodePalmoilMarketPrice(
  value: unknown,
  meta: ResponseMeta = {},
): models.PalmoilMarketPrice {
  const data = readObject(value);
  return withMeta(
    {
      kind: "PalmoilMarketPrice" as const,
      currency: readString(data.currency),
      period_end: readString(data.period_end),
      period_start: readString(data.period_start),
      price: readDecimal(data.price),
      price_month: readString(data.price_month),
      revision: readInt(data.revision),
      series_id: readString(data.series_id),
      unit: readString(data.unit),
      unit_key: readString(data.unit_key),
    },
    meta,
  );
}
export function decodePalmoilScalarHistory(
  value: unknown,
  meta: ResponseMeta = {},
): models.PalmoilScalarHistory {
  const data = readObject(value);
  return withMeta(
    {
      kind: "PalmoilScalarHistory" as const,
      currency: readString(data.currency),
      next_cursor: optional(data.next_cursor, readCursor),
      observations: ((value: unknown) =>
        readArray(value).map((item) => decodePalmoilScalarObservation(item)))(
        data.observations,
      ),
      series_id: readString(data.series_id),
      unit: readString(data.unit),
      unit_key: readString(data.unit_key),
    },
    meta,
  );
}
export function decodePalmoilScalarObservation(
  value: unknown,
): models.PalmoilScalarObservation {
  const data = readObject(value);
  return {
    kind: "PalmoilScalarObservation" as const,
    period_end: readString(data.period_end),
    period_start: readString(data.period_start),
    price: readDecimal(data.price),
    revision: readInt(data.revision),
  };
}
export function decodePalmoilScalarPrice(
  value: unknown,
  meta: ResponseMeta = {},
): models.PalmoilScalarPrice {
  const data = readObject(value);
  return withMeta(
    {
      kind: "PalmoilScalarPrice" as const,
      currency: readString(data.currency),
      period_end: readString(data.period_end),
      period_start: readString(data.period_start),
      price: readDecimal(data.price),
      revision: readInt(data.revision),
      series_id: readString(data.series_id),
      unit: readString(data.unit),
      unit_key: readString(data.unit_key),
    },
    meta,
  );
}
export function decodePalmoilScalarSeries(
  value: unknown,
): models.PalmoilScalarSeries {
  const data = readObject(value);
  return {
    kind: "PalmoilScalarSeries" as const,
    area: optional(data.area, readString),
    country: readString(data.country),
    coverage_end: readString(data.coverage_end),
    coverage_start: readString(data.coverage_start),
    currency: readString(data.currency),
    frequency: readString(data.frequency),
    observation_type: readString(data.observation_type),
    period_type: readString(data.period_type),
    price_type: readString(data.price_type),
    product: readString(data.product),
    series_id: readString(data.series_id),
    status: readString(data.status),
    unit: readString(data.unit),
    unit_key: readString(data.unit_key),
  };
}
export function decodePalmoilScheduleHistory(
  value: unknown,
  meta: ResponseMeta = {},
): models.PalmoilScheduleHistory {
  const data = readObject(value);
  return withMeta(
    {
      kind: "PalmoilScheduleHistory" as const,
      currency: readString(data.currency),
      next_cursor: optional(data.next_cursor, readCursor),
      observations: ((value: unknown) =>
        readArray(value).map((item) => decodePalmoilScheduleObservation(item)))(
        data.observations,
      ),
      series_id: readString(data.series_id),
      unit: readString(data.unit),
      unit_key: readString(data.unit_key),
    },
    meta,
  );
}
export function decodePalmoilScheduleObservation(
  value: unknown,
): models.PalmoilScheduleObservation {
  const data = readObject(value);
  return {
    kind: "PalmoilScheduleObservation" as const,
    period_end: readString(data.period_end),
    period_start: readString(data.period_start),
    prices: ((value: unknown) =>
      readArray(value).map((item) => decodeCommodityOilPalmFfbAgePrice(item)))(
      data.prices,
    ),
    revision: readInt(data.revision),
  };
}
export function decodePalmoilSchedulePrice(
  value: unknown,
  meta: ResponseMeta = {},
): models.PalmoilSchedulePrice {
  const data = readObject(value);
  return withMeta(
    {
      kind: "PalmoilSchedulePrice" as const,
      currency: readString(data.currency),
      period_end: readString(data.period_end),
      period_start: readString(data.period_start),
      prices: ((value: unknown) =>
        readArray(value).map((item) =>
          decodeCommodityOilPalmFfbAgePrice(item),
        ))(data.prices),
      revision: readInt(data.revision),
      series_id: readString(data.series_id),
      unit: readString(data.unit),
      unit_key: readString(data.unit_key),
    },
    meta,
  );
}
export function decodePalmoilScheduleSeries(
  value: unknown,
): models.PalmoilScheduleSeries {
  const data = readObject(value);
  return {
    kind: "PalmoilScheduleSeries" as const,
    area: optional(data.area, readString),
    country: readString(data.country),
    coverage_end: readString(data.coverage_end),
    coverage_start: readString(data.coverage_start),
    currency: readString(data.currency),
    frequency: readString(data.frequency),
    observation_type: readString(data.observation_type),
    period_type: readString(data.period_type),
    price_type: readString(data.price_type),
    producer_arrangement: optional(data.producer_arrangement, readString),
    product: readString(data.product),
    series_id: readString(data.series_id),
    status: readString(data.status),
    unit: readString(data.unit),
    unit_key: readString(data.unit_key),
  };
}
export function decodePalmoilSeriesDiscovery(
  value: unknown,
  meta: ResponseMeta = {},
): models.PalmoilSeriesDiscovery {
  const data = readObject(value);
  return withMeta(
    {
      next_cursor: optional(data.next_cursor, readCursor),
      series: ((value: unknown) =>
        readArray(value).map((item) => decodePalmoilSeries(item)))(data.series),
    },
    meta,
  );
}
export function decodePayrolls(value: unknown): models.Payrolls {
  const data = readObject(value);
  return {
    calculated: optional(data.calculated, (value: unknown) =>
      readArray(value).map((item) => readString(item)),
    ),
    change: optional(data.change, readDecimal),
    value: readDecimal(data.value),
  };
}
export function decodePersianDate(value: unknown): models.PersianDate {
  const data = readObject(value);
  return {
    day: readInt(data.day),
    days_in_month: readInt(data.days_in_month),
    method: readString(data.method),
    month: readInt(data.month),
    year: readInt(data.year),
  };
}
export function decodePhysicalLatest(
  value: unknown,
  meta: ResponseMeta = {},
): models.PhysicalLatest {
  const data = readObject(value);
  return withMeta(
    {
      attribution: readString(data.attribution),
      currency: readString(data.currency),
      period_end: readString(data.period_end),
      period_start: readString(data.period_start),
      price: readDecimal(data.price),
      published_on: optional(data.published_on, readString),
      revision: readInt(data.revision),
      series_id: readString(data.series_id),
      unit: readString(data.unit),
      unit_key: optional(data.unit_key, readString),
      unit_quantity: readDecimal(data.unit_quantity),
    },
    meta,
  );
}
export function decodePhysicalObservation(
  value: unknown,
): models.PhysicalObservation {
  const data = readObject(value);
  return {
    period_end: readString(data.period_end),
    period_start: readString(data.period_start),
    price: readDecimal(data.price),
    published_on: optional(data.published_on, readString),
    revision: readInt(data.revision),
  };
}
export function decodePhysicalObservations(
  value: unknown,
  meta: ResponseMeta = {},
): models.PhysicalObservations {
  const data = readObject(value);
  return withMeta(
    {
      attribution: readString(data.attribution),
      currency: readString(data.currency),
      next_cursor: optional(data.next_cursor, readCursor),
      observations: ((value: unknown) =>
        readArray(value).map((item) => decodePhysicalObservation(item)))(
        data.observations,
      ),
      series_id: readString(data.series_id),
      unit: readString(data.unit),
      unit_key: optional(data.unit_key, readString),
      unit_quantity: readDecimal(data.unit_quantity),
    },
    meta,
  );
}
export function decodePhysicalSeries(
  value: unknown,
  meta: ResponseMeta = {},
): models.PhysicalSeries {
  const data = readObject(value);
  return withMeta(
    {
      area: optional(data.area, readString),
      attribution: readString(data.attribution),
      basis: optional(data.basis, readString),
      benchmark: optional(data.benchmark, readString),
      category: readString(data.category),
      commodity: readString(data.commodity),
      commodity_key: optional(data.commodity_key, readString),
      country: readString(data.country),
      coverage_end: readString(data.coverage_end),
      coverage_start: readString(data.coverage_start),
      currency: readString(data.currency),
      description: readString(data.description),
      frequency: readString(data.frequency),
      price_type: readString(data.price_type),
      product: readString(data.product),
      series_id: readString(data.series_id),
      status: readString(data.status),
      tax_included: optional(data.tax_included, readBool),
      unit: readString(data.unit),
      unit_key: optional(data.unit_key, readString),
      unit_quantity: readDecimal(data.unit_quantity),
    },
    meta,
  );
}
export function decodePhysicalSeriesPage(
  value: unknown,
  meta: ResponseMeta = {},
): models.PhysicalSeriesPage {
  const data = readObject(value);
  return withMeta(
    {
      next_cursor: optional(data.next_cursor, readCursor),
      series: ((value: unknown) =>
        readArray(value).map((item) => decodePhysicalSeries(item)))(
        data.series,
      ),
    },
    meta,
  );
}
export function decodePointPolicyRate(
  value: unknown,
  meta: ResponseMeta = {},
): models.PointPolicyRate {
  const data = readObject(value);
  return withMeta(
    {
      kind: "PointPolicyRate" as const,
      announced_on: optional(data.announced_on, readString),
      authority: readString(data.authority),
      country: readString(data.country),
      currency: readString(data.currency),
      effective_on: optional(data.effective_on, readString),
      instrument: readString(data.instrument),
      observed_on: optional(data.observed_on, readString),
      qualifier: readString(data.qualifier),
      rate: readDecimal(data.rate),
      rate_type: readString(data.rate_type),
      unit: readString(data.unit),
    },
    meta,
  );
}
export function decodePolicyPath(
  value: unknown,
  meta: ResponseMeta = {},
): models.PolicyPath {
  const data = readObject(value);
  return withMeta(
    {
      as_of: optional(data.as_of, readString),
      meetings: ((value: unknown) =>
        readArray(value).map((item) => decodePolicyPathMeeting(item)))(
        data.meetings,
      ),
    },
    meta,
  );
}
export function decodePolicyPathDay(value: unknown): models.PolicyPathDay {
  const data = readObject(value);
  return {
    date: readString(data.date),
    meetings: ((value: unknown) =>
      readArray(value).map((item) => decodePolicyPathOdds(item)))(
      data.meetings,
    ),
  };
}
export function decodePolicyPathHistory(
  value: unknown,
  meta: ResponseMeta = {},
): models.PolicyPathHistory {
  const data = readObject(value);
  return withMeta(
    {
      days: ((value: unknown) =>
        readArray(value).map((item) => decodePolicyPathDay(item)))(data.days),
      meeting_dates: ((value: unknown) =>
        readArray(value).map((item) => decodePolicyPathMeetingDate(item)))(
        data.meeting_dates,
      ),
    },
    meta,
  );
}
export function decodePolicyPathMeeting(
  value: unknown,
): models.PolicyPathMeeting {
  const data = readObject(value);
  return {
    cumulative_change_bps: readDecimal(data.cumulative_change_bps),
    event_id: readString(data.event_id),
    expected_change_bps: readDecimal(data.expected_change_bps),
    p_cut: readString(data.p_cut),
    p_hike: readString(data.p_hike),
    p_hold: readString(data.p_hold),
    resolves_at: optional(data.resolves_at, readString),
  };
}
export function decodePolicyPathMeetingDate(
  value: unknown,
): models.PolicyPathMeetingDate {
  const data = readObject(value);
  return {
    event_id: readString(data.event_id),
    resolves_at: optional(data.resolves_at, readString),
  };
}
export function decodePolicyPathOdds(value: unknown): models.PolicyPathOdds {
  const data = readObject(value);
  return {
    cumulative_change_bps: readDecimal(data.cumulative_change_bps),
    event_id: readString(data.event_id),
    expected_change_bps: readDecimal(data.expected_change_bps),
    p_cut: readString(data.p_cut),
    p_hike: readString(data.p_hike),
    p_hold: readString(data.p_hold),
  };
}
export function decodePolicyRateHistoryResponse(
  value: unknown,
  meta: ResponseMeta = {},
): models.PolicyRateHistoryResponse {
  const data = readObject(value);
  return withMeta(
    {
      country: readString(data.country),
      next_cursor: optional(data.next_cursor, readCursor),
      observations: ((value: unknown) =>
        readArray(value).map((item) => decodePolicyRateObservation(item)))(
        data.observations,
      ),
    },
    meta,
  );
}
export function decodePopulationHistory(
  value: unknown,
  meta: ResponseMeta = {},
): models.PopulationHistory {
  const data = readObject(value);
  return withMeta(
    {
      as_of: optional(data.as_of, readString),
      country: readString(data.country),
      frequency: readString(data.frequency),
      next_cursor: optional(data.next_cursor, readCursor),
      observations: ((value: unknown) =>
        readArray(value).map((item) =>
          decodePopulationHistoryObservation(item),
        ))(data.observations),
      source: optional(data.source, decodeSeriesSource),
      start: optional(data.start, readString),
      unit: readString(data.unit),
    },
    meta,
  );
}
export function decodePopulationHistoryObservation(
  value: unknown,
): models.PopulationHistoryObservation {
  const data = readObject(value);
  return {
    first_reported_at: optional(data.first_reported_at, readString),
    period: readString(data.period),
    value: readDecimal(data.value),
  };
}
export function decodePositionsHistory(
  value: unknown,
  meta: ResponseMeta = {},
): models.PositionsHistory {
  const data = readObject(value);
  return withMeta(
    {
      commodity: optional(data.commodity, readString),
      contract_units: optional(data.contract_units, readString),
      currency: optional(data.currency, readString),
      group: optional(data.group, readString),
      market: readString(data.market),
      name: readString(data.name),
      next_cursor: optional(data.next_cursor, readCursor),
      report: readString(data.report),
      source: optional(data.source, readString),
      weeks: ((value: unknown) =>
        readArray(value).map((item) => decodePositionsWeek(item)))(data.weeks),
    },
    meta,
  );
}
export function decodePositionsMarket(
  value: unknown,
  meta: ResponseMeta = {},
): models.PositionsMarket {
  const data = readObject(value);
  return withMeta(
    {
      commodity: optional(data.commodity, readString),
      contract_units: optional(data.contract_units, readString),
      currency: optional(data.currency, readString),
      group: optional(data.group, readString),
      market: readString(data.market),
      name: readString(data.name),
      report_date: readString(data.report_date),
      reports: ((value: unknown) =>
        readArray(value).map((item) => decodePositionsReportWeek(item)))(
        data.reports,
      ),
      source: optional(data.source, readString),
    },
    meta,
  );
}
export function decodePositionsMarketEntry(
  value: unknown,
): models.PositionsMarketEntry {
  const data = readObject(value);
  return {
    commodity: optional(data.commodity, readString),
    contract_units: optional(data.contract_units, readString),
    currency: optional(data.currency, readString),
    group: optional(data.group, readString),
    market: readString(data.market),
    name: readString(data.name),
    report_date: readString(data.report_date),
    reports: ((value: unknown) =>
      readArray(value).map((item) => readString(item)))(data.reports),
  };
}
export function decodePositionsMarkets(
  value: unknown,
  meta: ResponseMeta = {},
): models.PositionsMarkets {
  const data = readObject(value);
  return withMeta(
    {
      markets: ((value: unknown) =>
        readArray(value).map((item) => decodePositionsMarketEntry(item)))(
        data.markets,
      ),
      source: optional(data.source, readString),
    },
    meta,
  );
}
export function decodePositionsReportWeek(
  value: unknown,
): models.PositionsReportWeek {
  const data = readObject(value);
  return {
    open_interest: readInt(data.open_interest),
    open_interest_change: optional(data.open_interest_change, readInt),
    report: readString(data.report),
    report_date: readString(data.report_date),
    traders: ((value: unknown) =>
      readArray(value).map((item) => decodeTraderPositions(item)))(
      data.traders,
    ),
  };
}
export function decodePositionsWeek(value: unknown): models.PositionsWeek {
  const data = readObject(value);
  return {
    open_interest: readInt(data.open_interest),
    open_interest_change: optional(data.open_interest_change, readInt),
    report_date: readString(data.report_date),
    traders: ((value: unknown) =>
      readArray(value).map((item) => decodeTraderPositions(item)))(
      data.traders,
    ),
  };
}
export function decodePredictionAccuracy(
  value: unknown,
  meta: ResponseMeta = {},
): models.PredictionAccuracy {
  const data = readObject(value);
  return withMeta(
    {
      events_settled: readInt(data.events_settled),
      leads: ((value: unknown) =>
        readArray(value).map((item) => decodePredictionAccuracyLead(item)))(
        data.leads,
      ),
      measure: optional(data.measure, readString),
      shape: readString(data.shape),
      topic_id: readString(data.topic_id),
      unit: optional(data.unit, readString),
      unit_key: optional(data.unit_key, readString),
    },
    meta,
  );
}
export function decodePredictionAccuracyLead(
  value: unknown,
): models.PredictionAccuracyLead {
  const data = readObject(value);
  return {
    events: readInt(data.events),
    favourite_won_rate: optional(data.favourite_won_rate, readDecimal),
    lead: readString(data.lead),
    mean_abs_error: optional(data.mean_abs_error, readDecimal),
    median_abs_error: optional(data.median_abs_error, readDecimal),
    reason: optional(data.reason, readString),
  };
}
export function decodePredictionAccuracyList(
  value: unknown,
  meta: ResponseMeta = {},
): models.PredictionAccuracyList {
  const data = readObject(value);
  return withMeta(
    {
      topics: ((value: unknown) =>
        readArray(value).map((item) => decodePredictionAccuracy(item)))(
        data.topics,
      ),
    },
    meta,
  );
}
export function decodePredictionBar(value: unknown): models.PredictionBar {
  const data = readObject(value);
  return {
    close: readString(data.close),
    high: optional(data.high, readString),
    low: optional(data.low, readString),
    open: optional(data.open, readString),
    timestamp: readString(data.timestamp),
  };
}
export function decodePredictionEventSummary(
  value: unknown,
): models.PredictionEventSummary {
  const data = readObject(value);
  return {
    benchmark: optional(data.benchmark, readString),
    closes_at: optional(data.closes_at, readString),
    commodity_key: optional(data.commodity_key, readString),
    event_id: readString(data.event_id),
    question: readString(data.question),
    release_id: optional(data.release_id, readString),
    resolves_at: optional(data.resolves_at, readString),
    result: optional(data.result, decodePredictionResultSummary),
    shape: readString(data.shape),
    status: readString(data.status),
    topic_id: readString(data.topic_id),
  };
}
export function decodePredictionEventsPage(
  value: unknown,
  meta: ResponseMeta = {},
): models.PredictionEventsPage {
  const data = readObject(value);
  return withMeta(
    {
      events: ((value: unknown) =>
        readArray(value).map((item) => decodePredictionEventSummary(item)))(
        data.events,
      ),
      next_cursor: optional(data.next_cursor, readCursor),
    },
    meta,
  );
}
export function decodePredictionHistory(
  value: unknown,
  meta: ResponseMeta = {},
): models.PredictionHistory {
  const data = readObject(value);
  return withMeta(
    {
      backfill_venue: optional(data.backfill_venue, readString),
      end: optional(data.end, readString),
      next_cursor: optional(data.next_cursor, readCursor),
      series: ((value: unknown) =>
        readArray(value).map((item) => decodePredictionSeries(item)))(
        data.series,
      ),
    },
    meta,
  );
}
export function decodePredictionResult(
  value: unknown,
): models.PredictionResult {
  const data = readObject(value);
  return {
    amended_at: optional(data.amended_at, readString),
    final: readBool(data.final),
    settled_at: optional(data.settled_at, readString),
    venues: ((value: unknown) =>
      readArray(value).map((item) => decodePredictionResultVenue(item)))(
      data.venues,
    ),
  };
}
export function decodePredictionResultMarket(
  value: unknown,
): models.PredictionResultMarket {
  const data = readObject(value);
  return {
    market_id: readString(data.market_id),
    outcome: readString(data.outcome),
    value: optional(data.value, readDecimal),
  };
}
export function decodePredictionResultSummary(
  value: unknown,
): models.PredictionResultSummary {
  const data = readObject(value);
  return {
    amended_at: optional(data.amended_at, readString),
    final: readBool(data.final),
    settled_at: optional(data.settled_at, readString),
  };
}
export function decodePredictionResultVenue(
  value: unknown,
): models.PredictionResultVenue {
  const data = readObject(value);
  return {
    amended_at: optional(data.amended_at, readString),
    final: optional(data.final, readBool),
    markets: ((value: unknown) =>
      readArray(value).map((item) => decodePredictionResultMarket(item)))(
      data.markets,
    ),
    settled_at: optional(data.settled_at, readString),
    unavailable: optional(data.unavailable, readBool),
    venue: readString(data.venue),
  };
}
export function decodePredictionSeries(
  value: unknown,
): models.PredictionSeries {
  const data = readObject(value);
  return {
    active_from: readString(data.active_from),
    active_to: optional(data.active_to, readString),
    bars: ((value: unknown) =>
      readArray(value).map((item) => decodePredictionBar(item)))(data.bars),
    key: readString(data.key),
  };
}
export function decodePredictionTopic(value: unknown): models.PredictionTopic {
  const data = readObject(value);
  return {
    benchmark: optional(data.benchmark, readString),
    calendar: optional(data.calendar, decodeTopicCalendar),
    commodity_key: optional(data.commodity_key, readString),
    ended: optional(data.ended, readString),
    group: readString(data.group),
    next_event_id: optional(data.next_event_id, readString),
    price_currency: optional(data.price_currency, readString),
    resolution_kind: readString(data.resolution_kind),
    shape: readString(data.shape),
    title: readString(data.title),
    topic_id: readString(data.topic_id),
    unit: optional(data.unit, readString),
    unit_key: optional(data.unit_key, readString),
    venues: ((value: unknown) =>
      readArray(value).map((item) => readString(item)))(data.venues),
  };
}
export function decodePredictionTopicDetail(
  value: unknown,
  meta: ResponseMeta = {},
): models.PredictionTopicDetail {
  const data = readObject(value);
  return withMeta(
    {
      benchmark: optional(data.benchmark, readString),
      calendar: optional(data.calendar, decodeTopicCalendar),
      commodity_key: optional(data.commodity_key, readString),
      ended: optional(data.ended, readString),
      events: ((value: unknown) =>
        readArray(value).map((item) => decodePredictionTopicEvent(item)))(
        data.events,
      ),
      group: readString(data.group),
      price_currency: optional(data.price_currency, readString),
      resolution_kind: readString(data.resolution_kind),
      shape: readString(data.shape),
      title: readString(data.title),
      topic_id: readString(data.topic_id),
      unit: optional(data.unit, readString),
      unit_key: optional(data.unit_key, readString),
      venues: ((value: unknown) =>
        readArray(value).map((item) => readString(item)))(data.venues),
    },
    meta,
  );
}
export function decodePredictionTopicEvent(
  value: unknown,
): models.PredictionTopicEvent {
  const data = readObject(value);
  return {
    closes_at: optional(data.closes_at, readString),
    event_id: readString(data.event_id),
    question: readString(data.question),
    release_id: optional(data.release_id, readString),
    resolves_at: optional(data.resolves_at, readString),
    result: optional(data.result, decodePredictionResultSummary),
    status: readString(data.status),
  };
}
export function decodePredictionTopics(
  value: unknown,
  meta: ResponseMeta = {},
): models.PredictionTopics {
  const data = readObject(value);
  return withMeta(
    {
      topics: ((value: unknown) =>
        readArray(value).map((item) => decodePredictionTopic(item)))(
        data.topics,
      ),
    },
    meta,
  );
}
export function decodePredictionVenue(value: unknown): models.PredictionVenue {
  const data = readObject(value);
  return {
    excluded_reason: optional(data.excluded_reason, readString),
    match: optional(data.match, decodeVenueMatch),
    open_interest_usd: optional(data.open_interest_usd, readDecimal),
    rules_text: optional(data.rules_text, readString),
    rules_url: optional(data.rules_url, readString),
    settlement: optional(data.settlement, readString),
    settlement_source: optional(data.settlement_source, readString),
    url: readString(data.url),
    venue: readString(data.venue),
    volume_24h_usd: optional(data.volume_24h_usd, readDecimal),
    weight: optional(data.weight, readString),
  };
}
export function decodePredictionWebhookEvent(
  value: unknown,
): models.PredictionWebhookEvent {
  const data = readObject(value);
  return {
    closes_at: optional(data.closes_at, readString),
    prediction_event_id: readString(data.prediction_event_id),
    release_id: optional(data.release_id, readString),
    resolves_at: optional(data.resolves_at, readString),
    settlements: ((value: unknown) =>
      readArray(value).map((item) => decodePredictionWebhookSettlement(item)))(
      data.settlements,
    ),
    shape: readString(data.shape),
    status: readString(data.status),
    topic_id: readString(data.topic_id),
  };
}
export function decodePredictionWebhookSettlement(
  value: unknown,
): models.PredictionWebhookSettlement {
  const data = readObject(value);
  return {
    status: readString(data.status),
    venue: readString(data.venue),
  };
}
export function decodeProblem(value: unknown): models.Problem {
  const data = readObject(value);
  return {
    code: readString(data.code),
    detail: readString(data.detail),
    request_id: readString(data.request_id),
    status: readInt(data.status),
    title: readString(data.title),
    type: readString(data.type),
  };
}
export function decodeProducerPricesDefinition(
  value: unknown,
): models.ProducerPricesDefinition {
  const data = readObject(value);
  return {
    base_period: readString(data.base_period),
    base_value: readDecimal(data.base_value),
    market: readString(data.market),
    producer_scope: readString(data.producer_scope),
    seasonal_adjustment: readString(data.seasonal_adjustment),
  };
}
export function decodeProducerPricesHistory(
  value: unknown,
  meta: ResponseMeta = {},
): models.ProducerPricesHistory {
  const data = readObject(value);
  return withMeta(
    {
      base_period: readString(data.base_period),
      base_value: readDecimal(data.base_value),
      country: readString(data.country),
      currency: optional(data.currency, readString),
      market: readString(data.market),
      next_cursor: optional(data.next_cursor, readCursor),
      observations: ((value: unknown) =>
        readArray(value).map((item) => decodeIndustrialObservation(item)))(
        data.observations,
      ),
      producer_scope: readString(data.producer_scope),
      seasonal_adjustment: readString(data.seasonal_adjustment),
      series_id: readString(data.series_id),
      source: decodeSeriesSource(data.source),
      unit: readString(data.unit),
    },
    meta,
  );
}
export function decodeProducerPricesLatest(
  value: unknown,
  meta: ResponseMeta = {},
): models.ProducerPricesLatest {
  const data = readObject(value);
  return withMeta(
    {
      base_period: readString(data.base_period),
      base_value: readDecimal(data.base_value),
      calculated: optional(data.calculated, (value: unknown) =>
        readArray(value).map((item) => readString(item)),
      ),
      country: readString(data.country),
      currency: optional(data.currency, readString),
      market: readString(data.market),
      month_over_month: optional(data.month_over_month, readDecimal),
      period: readString(data.period),
      producer_scope: readString(data.producer_scope),
      release_status: optional(data.release_status, readString),
      seasonal_adjustment: readString(data.seasonal_adjustment),
      series_id: readString(data.series_id),
      source: decodeSeriesSource(data.source),
      status: optional(data.status, readString),
      unit: readString(data.unit),
      value: readDecimal(data.value),
      year_over_year: optional(data.year_over_year, readDecimal),
    },
    meta,
  );
}
export function decodeProducerSeries(value: unknown): models.ProducerSeries {
  const data = readObject(value);
  return {
    kind: "ProducerSeries" as const,
    country: readString(data.country),
    currency: optional(data.currency, readString),
    definition: decodeProducerPricesDefinition(data.definition),
    family: readString(data.family),
    first_period: optional(data.first_period, readString),
    frequency: readString(data.frequency),
    is_default: optional(data.is_default, readBool),
    last_period: optional(data.last_period, readString),
    name: readString(data.name),
    series_id: readString(data.series_id),
    unit: readString(data.unit),
  };
}
export function decodeProfileCurrency(value: unknown): models.ProfileCurrency {
  const data = readObject(value);
  return {
    code: readString(data.code),
    decimals: readInt(data.decimals),
    name: readString(data.name),
    symbol: readString(data.symbol),
  };
}
export function decodeProfileFigure(value: unknown): models.ProfileFigure {
  const data = readObject(value);
  return {
    date: readString(data.date),
    lower_bound: optional(data.lower_bound, readDecimal),
    note: optional(data.note, readString),
    source: optional(data.source, decodeProfileSource),
    unit: readString(data.unit),
    upper_bound: optional(data.upper_bound, readDecimal),
    value: optional(data.value, readString),
  };
}
export function decodeProfileSource(value: unknown): models.ProfileSource {
  const data = readObject(value);
  return {
    distributor: optional(data.distributor, readString),
    publisher: readString(data.publisher),
  };
}
export function decodePropertyDefinition(
  value: unknown,
): models.PropertyDefinition {
  const data = readObject(value);
  return {
    base_period: optional(data.base_period, readString),
    base_value: optional(data.base_value, readDecimal),
    derivation: optional(data.derivation, readString),
    dwelling_scope: readString(data.dwelling_scope),
    geographic_scope: readString(data.geographic_scope),
    measure: readString(data.measure),
    price_basis: readString(data.price_basis),
    property_type: readString(data.property_type),
    seasonal_adjustment: readString(data.seasonal_adjustment),
  };
}
export function decodePropertyPricesHistory(
  value: unknown,
  meta: ResponseMeta = {},
): models.PropertyPricesHistory {
  const data = readObject(value);
  return withMeta(
    {
      base_period: optional(data.base_period, readString),
      base_value: optional(data.base_value, readDecimal),
      calculated: optional(data.calculated, readBool),
      country: readString(data.country),
      currency: optional(data.currency, readString),
      dwelling_scope: readString(data.dwelling_scope),
      geographic_scope: readString(data.geographic_scope),
      measure: readString(data.measure),
      next_cursor: optional(data.next_cursor, readCursor),
      observations: ((value: unknown) =>
        readArray(value).map((item) => decodeSignedDepthObservation(item)))(
        data.observations,
      ),
      price_basis: readString(data.price_basis),
      property_type: readString(data.property_type),
      seasonal_adjustment: readString(data.seasonal_adjustment),
      series_id: readString(data.series_id),
      source: decodeSeriesSource(data.source),
      unit: readString(data.unit),
    },
    meta,
  );
}
export function decodePropertyPricesLatest(
  value: unknown,
  meta: ResponseMeta = {},
): models.PropertyPricesLatest {
  const data = readObject(value);
  return withMeta(
    {
      base_period: optional(data.base_period, readString),
      base_value: optional(data.base_value, readDecimal),
      calculated: optional(data.calculated, readBool),
      country: readString(data.country),
      currency: optional(data.currency, readString),
      dwelling_scope: readString(data.dwelling_scope),
      geographic_scope: readString(data.geographic_scope),
      measure: readString(data.measure),
      period: readString(data.period),
      price_basis: readString(data.price_basis),
      property_type: readString(data.property_type),
      release_status: optional(data.release_status, readString),
      seasonal_adjustment: readString(data.seasonal_adjustment),
      series_id: readString(data.series_id),
      source: decodeSeriesSource(data.source),
      status: optional(data.status, readString),
      unit: readString(data.unit),
      value: readDecimal(data.value),
    },
    meta,
  );
}
export function decodePropertyPricesSeries(
  value: unknown,
): models.PropertyPricesSeries {
  const data = readObject(value);
  return {
    kind: "PropertyPricesSeries" as const,
    country: readString(data.country),
    currency: optional(data.currency, readString),
    definition: decodePropertyDefinition(data.definition),
    family: readString(data.family),
    first_period: optional(data.first_period, readString),
    frequency: readString(data.frequency),
    is_default: optional(data.is_default, readBool),
    last_period: optional(data.last_period, readString),
    name: readString(data.name),
    series_id: readString(data.series_id),
    unit: readString(data.unit),
  };
}
export function decodeQuote(value: unknown): models.Quote {
  const data = readObject(value);
  return {
    market_ids: ((value: unknown) =>
      readArray(value).map((item) => readString(item)))(data.market_ids),
    probability: readString(data.probability),
    venue: readString(data.venue),
  };
}
export function decodeRangePolicyRate(
  value: unknown,
  meta: ResponseMeta = {},
): models.RangePolicyRate {
  const data = readObject(value);
  return withMeta(
    {
      kind: "RangePolicyRate" as const,
      announced_on: optional(data.announced_on, readString),
      authority: readString(data.authority),
      country: readString(data.country),
      currency: readString(data.currency),
      effective_on: optional(data.effective_on, readString),
      instrument: readString(data.instrument),
      lower_bound: readDecimal(data.lower_bound),
      observed_on: optional(data.observed_on, readString),
      rate_type: readString(data.rate_type),
      unit: readString(data.unit),
      upper_bound: readDecimal(data.upper_bound),
    },
    meta,
  );
}
export function decodeRateCoverage(value: unknown): models.RateCoverage {
  const data = readObject(value);
  return {
    follows_country: optional(data.follows_country, readString),
    last_checked: optional(data.last_checked, readString),
    reason: optional(data.reason, readString),
    since: optional(data.since, readString),
    status: readString(data.status),
  };
}
export function decodeRateDecision(value: unknown): models.RateDecision {
  const data = readObject(value);
  return {
    action: optional(data.action, readString),
    announced_on: optional(data.announced_on, readString),
    any_rate_moved: optional(data.any_rate_moved, readBool),
    authority: readString(data.authority),
    authority_id: readString(data.authority_id),
    country: readString(data.country),
    currency: optional(data.currency, readString),
    date_basis: readString(data.date_basis),
    decided_on: readString(data.decided_on),
    decision_basis: optional(data.decision_basis, readString),
    decision_id: readString(data.decision_id),
    effective_on: optional(data.effective_on, readString),
    evidence_kind: readString(data.evidence_kind),
    from_union: optional(data.from_union, decodeDecisionFromUnion),
    quotes: ((value: unknown) =>
      readArray(value).map((item) => decodeDecisionQuote(item)))(data.quotes),
    rates: ((value: unknown) =>
      readArray(value).map((item) => decodeDecisionRate(item)))(data.rates),
    served_state: readString(data.served_state),
    source_published_on: optional(data.source_published_on, readString),
    source_publisher: optional(data.source_publisher, readString),
    source_tier: readString(data.source_tier),
    unchanged_since: optional(data.unchanged_since, readString),
    votes_status: readString(data.votes_status),
  };
}
export function decodeRateDecisions(
  value: unknown,
  meta: ResponseMeta = {},
): models.RateDecisions {
  const data = readObject(value);
  return withMeta(
    {
      country: readString(data.country),
      coverage: decodeRateCoverage(data.coverage),
      decisions: ((value: unknown) =>
        readArray(value).map((item) => decodeRateDecision(item)))(
        data.decisions,
      ),
    },
    meta,
  );
}
export function decodeRateHistory(
  value: unknown,
  meta: ResponseMeta = {},
): models.RateHistory {
  const data = readObject(value);
  return withMeta(
    {
      as_of: optional(data.as_of, readString),
      country: readString(data.country),
      frequency: optional(data.frequency, readString),
      next_cursor: optional(data.next_cursor, readCursor),
      observations: ((value: unknown) =>
        readArray(value).map((item) => decodeRateHistoryObservation(item)))(
        data.observations,
      ),
      source: optional(data.source, decodeSeriesSource),
      start: optional(data.start, readString),
    },
    meta,
  );
}
export function decodeRateHistoryObservation(
  value: unknown,
): models.RateHistoryObservation {
  const data = readObject(value);
  return {
    first_reported_at: optional(data.first_reported_at, readString),
    period: readString(data.period),
    rate: readDecimal(data.rate),
  };
}
export function decodeRateRisk(value: unknown): models.RateRisk {
  const data = readObject(value);
  return {
    currency: readString(data.currency),
    dv01: optional(data.dv01, decodeTenors),
    dv100: optional(data.dv100, decodeTenors),
  };
}
export function decodeRealGdpDefinition(
  value: unknown,
): models.RealGdpDefinition {
  const data = readObject(value);
  return {
    annualization: readString(data.annualization),
    price_basis: readString(data.price_basis),
    reference_period: optional(data.reference_period, readString),
    seasonal_adjustment: readString(data.seasonal_adjustment),
  };
}
export function decodeRealGdpHistory(
  value: unknown,
  meta: ResponseMeta = {},
): models.RealGdpHistory {
  const data = readObject(value);
  return withMeta(
    {
      country: readString(data.country),
      currency: optional(data.currency, readString),
      next_cursor: optional(data.next_cursor, readCursor),
      observations: ((value: unknown) =>
        readArray(value).map((item) => decodeDepthObservation(item)))(
        data.observations,
      ),
      series_id: readString(data.series_id),
      source: decodeSeriesSource(data.source),
      unit: readString(data.unit),
    },
    meta,
  );
}
export function decodeRealGdpLatest(
  value: unknown,
  meta: ResponseMeta = {},
): models.RealGdpLatest {
  const data = readObject(value);
  return withMeta(
    {
      country: readString(data.country),
      currency: optional(data.currency, readString),
      period: readString(data.period),
      release_status: optional(data.release_status, readString),
      released_on: optional(data.released_on, readString),
      series_id: readString(data.series_id),
      source: decodeSeriesSource(data.source),
      status: optional(data.status, readString),
      unit: readString(data.unit),
      value: readDecimal(data.value),
    },
    meta,
  );
}
export function decodeRealGdpSeries(value: unknown): models.RealGdpSeries {
  const data = readObject(value);
  return {
    kind: "RealGdpSeries" as const,
    country: readString(data.country),
    currency: optional(data.currency, readString),
    definition: decodeRealGdpDefinition(data.definition),
    family: readString(data.family),
    first_period: optional(data.first_period, readString),
    frequency: readString(data.frequency),
    is_default: optional(data.is_default, readBool),
    last_period: optional(data.last_period, readString),
    name: readString(data.name),
    series_id: readString(data.series_id),
    unit: readString(data.unit),
  };
}
export function decodeReferenceRate(value: unknown): models.ReferenceRate {
  const data = readObject(value);
  return {
    date: readString(data.date),
    name: readString(data.name),
    published_at: optional(data.published_at, readString),
    rate: readString(data.rate),
    rate_percent: readDecimal(data.rate_percent),
    source: readString(data.source),
    tenor: readString(data.tenor),
    volume_bn: optional(data.volume_bn, readDecimal),
  };
}
export function decodeReferenceRates(
  value: unknown,
  meta: ResponseMeta = {},
): models.ReferenceRates {
  const data = readObject(value);
  return withMeta(
    {
      country: readString(data.country),
      rates: ((value: unknown) =>
        readArray(value).map((item) => decodeReferenceRate(item)))(data.rates),
    },
    meta,
  );
}
export function decodeRegionalCpi(
  value: unknown,
  meta: ResponseMeta = {},
): models.RegionalCpi {
  const data = readObject(value);
  return withMeta(
    {
      classification: optional(data.classification, readString),
      country: readString(data.country),
      index_base: readString(data.index_base),
      period: readString(data.period),
      region: readString(data.region),
      region_name: readString(data.region_name),
      released_on: readString(data.released_on),
      source: optional(data.source, decodeSeriesSource),
      value: readDecimal(data.value),
    },
    meta,
  );
}
export function decodeRegionalGdp(
  value: unknown,
  meta: ResponseMeta = {},
): models.RegionalGdp {
  const data = readObject(value);
  return withMeta(
    {
      annualized: optional(data.annualized, readBool),
      base_period: optional(data.base_period, readString),
      country: readString(data.country),
      currency: readString(data.currency),
      not_seasonally_adjusted: optional(data.not_seasonally_adjusted, readBool),
      period: readString(data.period),
      region: readString(data.region),
      region_name: readString(data.region_name),
      released_on: readString(data.released_on),
      source: optional(data.source, decodeSeriesSource),
      value: readDecimal(data.value),
    },
    meta,
  );
}
export function decodeRegistration(value: unknown): models.Registration {
  const data = readObject(value);
  return {
    cik: optional(data.cik, readString),
    class: readString(data.class),
    company_id: optional(data.company_id, readString),
    currency: optional(data.currency, readString),
    exchange: optional(data.exchange, readString),
    file_number: optional(data.file_number, readString),
    filed: readString(data.filed),
    filing_id: readString(data.filing_id),
    financials: optional(data.financials, decodeRegistrationFinancials),
    form: readString(data.form),
    law_firms: optional(data.law_firms, (value: unknown) =>
      readArray(value).map((item) => readString(item)),
    ),
    management: optional(data.management, (value: unknown) =>
      readArray(value).map((item) => decodeRegistrationPerson(item)),
    ),
    name: optional(data.name, readString),
    offered_as: optional(data.offered_as, readString),
    offering: optional(data.offering, decodeRegistrationOffering),
    offering_amount: optional(data.offering_amount, readDecimal),
    price_high: optional(data.price_high, readDecimal),
    price_low: optional(data.price_low, readDecimal),
    price_per_share: optional(data.price_per_share, readDecimal),
    proceeds_before_expenses: optional(
      data.proceeds_before_expenses,
      readDecimal,
    ),
    proceeds_per_share: optional(data.proceeds_per_share, readDecimal),
    shares_offered: optional(data.shares_offered, readDecimal),
    ticker: optional(data.ticker, readString),
    underwriters: optional(data.underwriters, (value: unknown) =>
      readArray(value).map((item) => readString(item)),
    ),
    underwriting_discount: optional(data.underwriting_discount, readDecimal),
    underwriting_discount_per_share: optional(
      data.underwriting_discount_per_share,
      readDecimal,
    ),
  };
}
export function decodeRegistrationFinancials(
  value: unknown,
): models.RegistrationFinancials {
  const data = readObject(value);
  return {
    cash: optional(data.cash, readDecimal),
    currency: optional(data.currency, readString),
    fiscal_year_end: readString(data.fiscal_year_end),
    net_income: optional(data.net_income, readDecimal),
    revenue: optional(data.revenue, readDecimal),
    total_assets: optional(data.total_assets, readDecimal),
    total_equity: optional(data.total_equity, readDecimal),
    total_liabilities: optional(data.total_liabilities, readDecimal),
  };
}
export function decodeRegistrationOffering(
  value: unknown,
): models.RegistrationOffering {
  const data = readObject(value);
  return {
    exchange: optional(data.exchange, readString),
    filed_date: optional(data.filed_date, readString),
    first_trade_date: optional(data.first_trade_date, readString),
    offer_price: optional(data.offer_price, readDecimal),
    offered_as: optional(data.offered_as, readString),
    priced_date: optional(data.priced_date, readString),
    shares_offered: optional(data.shares_offered, readDecimal),
    status: readString(data.status),
    withdrawn_date: optional(data.withdrawn_date, readString),
  };
}
export function decodeRegistrationPerson(
  value: unknown,
): models.RegistrationPerson {
  const data = readObject(value);
  return {
    age: optional(data.age, readInt),
    name: readString(data.name),
    title: readString(data.title),
  };
}
export function decodeRegistrationsPage(
  value: unknown,
  meta: ResponseMeta = {},
): models.RegistrationsPage {
  const data = readObject(value);
  return withMeta(
    {
      end: readString(data.end),
      next_cursor: optional(data.next_cursor, readCursor),
      registrations: ((value: unknown) =>
        readArray(value).map((item) => decodeRegistration(item)))(
        data.registrations,
      ),
      start: readString(data.start),
    },
    meta,
  );
}
export function decodeRegistryCoverage(
  value: unknown,
): models.RegistryCoverage {
  const data = readObject(value);
  return {
    companies: readInt(data.companies),
    registry: readString(data.registry),
  };
}
export function decodeReleaseEventPayload(
  value: unknown,
): models.ReleaseEventPayload {
  const data = readObject(value);
  return {
    indicators: optional(data.indicators, (value: unknown) =>
      readArray(value).map((item) => decodeEconomicReleaseIndicator(item)),
    ),
    officially_published_at: optional(data.officially_published_at, readString),
    reference_period: optional(data.reference_period, readString),
    schedule: decodeEconomicReleaseSchedule(data.schedule),
    status: readString(data.status),
    title: readString(data.title),
    variant: optional(data.variant, readString),
  };
}
export function decodeResourceHistory(
  value: unknown,
  meta: ResponseMeta = {},
): models.ResourceHistory {
  const data = readObject(value);
  return withMeta(
    {
      as_of: optional(data.as_of, readString),
      country: readString(data.country),
      currency: optional(data.currency, readString),
      next_cursor: optional(data.next_cursor, readCursor),
      observations: ((value: unknown) =>
        readArray(value).map((item) => decodeResourceObservation(item)))(
        data.observations,
      ),
      series_id: readString(data.series_id),
      source: optional(data.source, decodeSeriesSource),
      unit: readString(data.unit),
    },
    meta,
  );
}
export function decodeResourceObservation(
  value: unknown,
): models.ResourceObservation {
  const data = readObject(value);
  return {
    first_reported_at: optional(data.first_reported_at, readString),
    period: readString(data.period),
    released_on: optional(data.released_on, readString),
    status: optional(data.status, readString),
    value: readDecimal(data.value),
  };
}
export function decodeRestatedFigure(value: unknown): models.RestatedFigure {
  const data = readObject(value);
  return {
    filing_id: readString(data.filing_id),
    value: readDecimal(data.value),
  };
}
export function decodeRestatedSegmentValue(
  value: unknown,
): models.RestatedSegmentValue {
  const data = readObject(value);
  return {
    filing_id: readString(data.filing_id),
    percent_of_total: optional(data.percent_of_total, readDecimal),
    value: readDecimal(data.value),
  };
}
export function decodeRetailDefinition(
  value: unknown,
): models.RetailDefinition {
  const data = readObject(value);
  return {
    annualization: optional(data.annualization, readString),
    base_period: optional(data.base_period, readString),
    base_value: optional(data.base_value, readDecimal),
    price_basis: optional(data.price_basis, readString),
    reference_period: optional(data.reference_period, readString),
    retail_scope: readString(data.retail_scope),
    sales_basis: readString(data.sales_basis),
    seasonal_adjustment: readString(data.seasonal_adjustment),
  };
}
export function decodeRetailObservation(
  value: unknown,
): models.RetailObservation {
  const data = readObject(value);
  return {
    calculated: optional(data.calculated, (value: unknown) =>
      readArray(value).map((item) => readString(item)),
    ),
    month_over_month: optional(data.month_over_month, readDecimal),
    period: readString(data.period),
    release_status: optional(data.release_status, readString),
    status: optional(data.status, readString),
    value: readDecimal(data.value),
    year_over_year: optional(data.year_over_year, readDecimal),
  };
}
export function decodeRetailSalesHistory(
  value: unknown,
  meta: ResponseMeta = {},
): models.RetailSalesHistory {
  const data = readObject(value);
  return withMeta(
    {
      base_period: readString(data.base_period),
      base_value: readDecimal(data.base_value),
      country: readString(data.country),
      currency: optional(data.currency, readString),
      next_cursor: optional(data.next_cursor, readCursor),
      observations: ((value: unknown) =>
        readArray(value).map((item) => decodeRetailObservation(item)))(
        data.observations,
      ),
      retail_scope: readString(data.retail_scope),
      sales_basis: readString(data.sales_basis),
      seasonal_adjustment: readString(data.seasonal_adjustment),
      series_id: readString(data.series_id),
      source: decodeSeriesSource(data.source),
      unit: readString(data.unit),
    },
    meta,
  );
}
export function decodeRetailSalesLatest(
  value: unknown,
  meta: ResponseMeta = {},
): models.RetailSalesLatest {
  const data = readObject(value);
  return withMeta(
    {
      base_period: readString(data.base_period),
      base_value: readDecimal(data.base_value),
      calculated: optional(data.calculated, (value: unknown) =>
        readArray(value).map((item) => readString(item)),
      ),
      country: readString(data.country),
      currency: optional(data.currency, readString),
      month_over_month: optional(data.month_over_month, readDecimal),
      period: readString(data.period),
      release_status: optional(data.release_status, readString),
      retail_scope: readString(data.retail_scope),
      sales_basis: readString(data.sales_basis),
      seasonal_adjustment: readString(data.seasonal_adjustment),
      series_id: readString(data.series_id),
      source: decodeSeriesSource(data.source),
      status: optional(data.status, readString),
      unit: readString(data.unit),
      value: readDecimal(data.value),
      year_over_year: optional(data.year_over_year, readDecimal),
    },
    meta,
  );
}
export function decodeRetailSeries(value: unknown): models.RetailSeries {
  const data = readObject(value);
  return {
    kind: "RetailSeries" as const,
    country: readString(data.country),
    currency: optional(data.currency, readString),
    definition: decodeRetailDefinition(data.definition),
    family: readString(data.family),
    first_period: optional(data.first_period, readString),
    frequency: readString(data.frequency),
    is_default: optional(data.is_default, readBool),
    last_period: optional(data.last_period, readString),
    name: readString(data.name),
    series_id: readString(data.series_id),
    unit: readString(data.unit),
  };
}
export function decodeSanctionsAlgorithm(
  value: unknown,
): models.SanctionsAlgorithm {
  const data = readObject(value);
  return {
    description: readString(data.description),
    docs: decodeSanctionsAlgorithmDocs(data.docs),
    features: ((value: unknown) =>
      Object.fromEntries(
        Object.entries(readObject(value)).map(([key, item]) => [
          key,
          decodeSanctionsAlgorithmFeature(item),
        ]),
      ))(data.features),
    name: readString(data.name),
  };
}
export function decodeSanctionsAlgorithmDocs(
  value: unknown,
): models.SanctionsAlgorithmDocs {
  const data = readObject(value);
  return {
    config: readJsonValue(data.config),
    description: readString(data.description),
    features: ((value: unknown) =>
      Object.fromEntries(
        Object.entries(readObject(value)).map(([key, item]) => [
          key,
          decodeSanctionsAlgorithmFeature(item),
        ]),
      ))(data.features),
    name: readString(data.name),
  };
}
export function decodeSanctionsAlgorithmFeature(
  value: unknown,
): models.SanctionsAlgorithmFeature {
  const data = readObject(value);
  return {
    coefficient: readDecimalNumber(data.coefficient),
    description: readString(data.description),
    url: readString(data.url),
  };
}
export function decodeSanctionsAlgorithms(
  value: unknown,
  meta: ResponseMeta = {},
): models.SanctionsAlgorithms {
  const data = readObject(value);
  return withMeta(
    {
      algorithms: ((value: unknown) =>
        readArray(value).map((item) => decodeSanctionsAlgorithm(item)))(
        data.algorithms,
      ),
      best: readString(data.best),
      default: readString(data.default),
    },
    meta,
  );
}
export function decodeSanctionsCatalog(
  value: unknown,
  meta: ResponseMeta = {},
): models.SanctionsCatalog {
  const data = readObject(value);
  return withMeta(
    {
      current: ((value: unknown) =>
        readArray(value).map((item) => readString(item)))(data.current),
      datasets: ((value: unknown) =>
        readArray(value).map((item) => decodeSanctionsDatasetInfo(item)))(
        data.datasets,
      ),
      index_stale: readBool(data.index_stale),
      outdated: ((value: unknown) =>
        readArray(value).map((item) => readString(item)))(data.outdated),
    },
    meta,
  );
}
export function decodeSanctionsCoverage(
  value: unknown,
): models.SanctionsCoverage {
  const data = readObject(value);
  return {
    countries: ((value: unknown) =>
      readArray(value).map((item) => readString(item)))(data.countries),
    end: optional(data.end, readString),
    frequency: readString(data.frequency),
    schedule: optional(data.schedule, readString),
    start: optional(data.start, readString),
  };
}
export function decodeSanctionsDatasetInfo(
  value: unknown,
): models.SanctionsDatasetInfo {
  const data = readObject(value);
  return {
    category: optional(data.category, readString),
    children: ((value: unknown) =>
      readArray(value).map((item) => readString(item)))(data.children),
    coverage: decodeSanctionsCoverage(data.coverage),
    delta_url: optional(data.delta_url, readString),
    deprecated: readBool(data.deprecated),
    deprecation: optional(data.deprecation, readString),
    description: readString(data.description),
    entities_url: optional(data.entities_url, readString),
    entity_count: readInt(data.entity_count),
    index_current: readBool(data.index_current),
    index_version: optional(data.index_version, readString),
    last_export: optional(data.last_export, readString),
    license: optional(data.license, readString),
    load: readBool(data.load),
    name: readString(data.name),
    namespace: readBool(data.namespace),
    publisher: optional(data.publisher, decodeSanctionsPublisher),
    resources: ((value: unknown) =>
      readArray(value).map((item) => readString(item)))(data.resources),
    summary: readString(data.summary),
    tags: ((value: unknown) =>
      readArray(value).map((item) => readString(item)))(data.tags),
    thing_count: readInt(data.thing_count),
    title: readString(data.title),
    updated_at: optional(data.updated_at, readString),
    url: optional(data.url, readString),
    version: optional(data.version, readString),
  };
}
export function decodeSanctionsEchoQuery(
  value: unknown,
): models.SanctionsEchoQuery {
  const data = readObject(value);
  return {
    id: optional(data.id, readString),
    properties: ((value: unknown) =>
      Object.fromEntries(
        Object.entries(readObject(value)).map(([key, item]) => [
          key,
          ((value: unknown) =>
            readArray(value).map((item) => readString(item)))(item),
        ]),
      ))(data.properties),
    schema: readString(data.schema),
  };
}
export function decodeSanctionsEntity(
  value: unknown,
  meta: ResponseMeta = {},
): models.SanctionsEntity {
  const data = readObject(value);
  return withMeta(
    {
      caption: readString(data.caption),
      datasets: ((value: unknown) =>
        readArray(value).map((item) => readString(item)))(data.datasets),
      first_seen: readString(data.first_seen),
      id: readString(data.id),
      last_change: readString(data.last_change),
      last_seen: readString(data.last_seen),
      properties: readJsonValue(data.properties),
      referents: ((value: unknown) =>
        readArray(value).map((item) => readString(item)))(data.referents),
      schema: readString(data.schema),
      target: readBool(data.target),
    },
    meta,
  );
}
export function decodeSanctionsFacet(value: unknown): models.SanctionsFacet {
  const data = readObject(value);
  return {
    label: readString(data.label),
    values: ((value: unknown) =>
      readArray(value).map((item) => decodeSanctionsFacetValue(item)))(
      data.values,
    ),
  };
}
export function decodeSanctionsFacetValue(
  value: unknown,
): models.SanctionsFacetValue {
  const data = readObject(value);
  return {
    count: readInt(data.count),
    label: readString(data.label),
    name: readString(data.name),
  };
}
export function decodeSanctionsFeature(
  value: unknown,
): models.SanctionsFeature {
  const data = readObject(value);
  return {
    candidate: optional(data.candidate, readString),
    detail: readString(data.detail),
    query: optional(data.query, readString),
    score: readDecimalNumber(data.score),
  };
}
export function decodeSanctionsMatchBody(
  value: unknown,
): models.SanctionsMatchBody {
  const data = readObject(value);
  return {
    queries: readJsonValue(data.queries),
    weights: optional(data.weights, readJsonValue),
  };
}
export function decodeSanctionsMatchResponse(
  value: unknown,
  meta: ResponseMeta = {},
): models.SanctionsMatchResponse {
  const data = readObject(value);
  return withMeta(
    {
      limit: readInt(data.limit),
      responses: ((value: unknown) =>
        Object.fromEntries(
          Object.entries(readObject(value)).map(([key, item]) => [
            key,
            decodeSanctionsQueryResults(item),
          ]),
        ))(data.responses),
    },
    meta,
  );
}
export function decodeSanctionsPublisher(
  value: unknown,
): models.SanctionsPublisher {
  const data = readObject(value);
  return {
    acronym: readString(data.acronym),
    country: readString(data.country),
    country_label: readString(data.country_label),
    description: readString(data.description),
    logo_url: readString(data.logo_url),
    name: readString(data.name),
    name_en: readString(data.name_en),
    official: readBool(data.official),
    url: readString(data.url),
  };
}
export function decodeSanctionsQueryResults(
  value: unknown,
): models.SanctionsQueryResults {
  const data = readObject(value);
  return {
    query: decodeSanctionsEchoQuery(data.query),
    results: ((value: unknown) =>
      readArray(value).map((item) => decodeSanctionsScoredEntity(item)))(
      data.results,
    ),
    status: readInt(data.status),
    total: decodeSanctionsTotal(data.total),
  };
}
export function decodeSanctionsScoredEntity(
  value: unknown,
): models.SanctionsScoredEntity {
  const data = readObject(value);
  return {
    caption: readString(data.caption),
    datasets: ((value: unknown) =>
      readArray(value).map((item) => readString(item)))(data.datasets),
    explanations: ((value: unknown) =>
      Object.fromEntries(
        Object.entries(readObject(value)).map(([key, item]) => [
          key,
          decodeSanctionsFeature(item),
        ]),
      ))(data.explanations),
    features: ((value: unknown) =>
      Object.fromEntries(
        Object.entries(readObject(value)).map(([key, item]) => [
          key,
          readDecimalNumber(item),
        ]),
      ))(data.features),
    first_seen: readString(data.first_seen),
    id: readString(data.id),
    last_change: readString(data.last_change),
    last_seen: readString(data.last_seen),
    match: readBool(data.match),
    properties: readJsonValue(data.properties),
    referents: ((value: unknown) =>
      readArray(value).map((item) => readString(item)))(data.referents),
    schema: readString(data.schema),
    score: readDecimalNumber(data.score),
    target: readBool(data.target),
  };
}
export function decodeSanctionsSearchResponse(
  value: unknown,
  meta: ResponseMeta = {},
): models.SanctionsSearchResponse {
  const data = readObject(value);
  return withMeta(
    {
      facets: ((value: unknown) =>
        Object.fromEntries(
          Object.entries(readObject(value)).map(([key, item]) => [
            key,
            decodeSanctionsFacet(item),
          ]),
        ))(data.facets),
      limit: readInt(data.limit),
      offset: readInt(data.offset),
      results: ((value: unknown) =>
        readArray(value).map((item) => decodeSanctionsEntity(item)))(
        data.results,
      ),
      total: decodeSanctionsTotal(data.total),
    },
    meta,
  );
}
export function decodeSanctionsTotal(value: unknown): models.SanctionsTotal {
  const data = readObject(value);
  return {
    relation: readString(data.relation),
    value: readInt(data.value),
  };
}
export function decodeScalarEvent(
  value: unknown,
  meta: ResponseMeta = {},
): models.ScalarEvent {
  const data = readObject(value);
  return withMeta(
    {
      above: ((value: unknown) =>
        readArray(value).map((item) => readString(item)))(data.above),
      as_of: optional(data.as_of, readString),
      benchmark: optional(data.benchmark, readString),
      closes_at: optional(data.closes_at, readString),
      commodity_key: optional(data.commodity_key, readString),
      event_id: readString(data.event_id),
      median: optional(data.median, readDecimal),
      outcomes: ((value: unknown) =>
        readArray(value).map((item) => decodeScalarOutcome(item)))(
        data.outcomes,
      ),
      p10: optional(data.p10, readDecimal),
      p90: optional(data.p90, readDecimal),
      price_currency: optional(data.price_currency, readString),
      question: readString(data.question),
      release_id: optional(data.release_id, readString),
      resolution: readString(data.resolution),
      resolves_at: optional(data.resolves_at, readString),
      resolves_with: optional(data.resolves_with, readString),
      result: optional(data.result, decodePredictionResult),
      stale: optional(data.stale, readBool),
      status: readString(data.status),
      topic_id: readString(data.topic_id),
      unit: optional(data.unit, readString),
      unit_key: optional(data.unit_key, readString),
      venues: ((value: unknown) =>
        readArray(value).map((item) => decodePredictionVenue(item)))(
        data.venues,
      ),
    },
    meta,
  );
}
export function decodeScalarOutcome(value: unknown): models.ScalarOutcome {
  const data = readObject(value);
  return {
    key: readString(data.key),
    label: readString(data.label),
    lower: optional(data.lower, readDecimal),
    probability: optional(data.probability, readString),
    quotes: ((value: unknown) =>
      readArray(value).map((item) => decodeQuote(item)))(data.quotes),
    upper: optional(data.upper, readDecimal),
  };
}
export function decodeScreenBasisInfo(value: unknown): models.ScreenBasisInfo {
  const data = readObject(value);
  return {
    basis: readString(data.basis),
    description: readString(data.description),
  };
}
export function decodeScreenCount(value: unknown): models.ScreenCount {
  const data = readObject(value);
  return {
    companies: readInt(data.companies),
    value: readString(data.value),
  };
}
export function decodeScreenFilterField(
  value: unknown,
): models.ScreenFilterField {
  const data = readObject(value);
  return {
    description: readString(data.description),
    field: readString(data.field),
    operators: ((value: unknown) =>
      readArray(value).map((item) => readString(item)))(data.operators),
    type: readString(data.type),
    unit: optional(data.unit, readString),
  };
}
export function decodeScreenFilters(
  value: unknown,
  meta: ResponseMeta = {},
): models.ScreenFilters {
  const data = readObject(value);
  return withMeta(
    {
      bases: ((value: unknown) =>
        readArray(value).map((item) => decodeScreenBasisInfo(item)))(
        data.bases,
      ),
      built_at: optional(data.built_at, readString),
      currencies: ((value: unknown) =>
        readArray(value).map((item) => decodeScreenCount(item)))(
        data.currencies,
      ),
      fields: ((value: unknown) =>
        readArray(value).map((item) => decodeScreenFilterField(item)))(
        data.fields,
      ),
      max_filters: optional(data.max_filters, readInt),
      max_limit: optional(data.max_limit, readInt),
      registries: ((value: unknown) =>
        readArray(value).map((item) => decodeScreenCount(item)))(
        data.registries,
      ),
    },
    meta,
  );
}
export function decodeScreenInput(value: unknown): models.ScreenInput {
  const data = readObject(value);
  return {
    as_of: optional(data.as_of, readString),
    basis: optional(data.basis, readString),
    currency: optional(data.currency, readString),
    cursor: optional(data.cursor, readString),
    fields: optional(data.fields, (value: unknown) =>
      readArray(value).map((item) => readString(item)),
    ),
    filters: optional(data.filters, readJsonValue),
    lang: optional(data.lang, readString),
    limit: optional(data.limit, readInt),
    order: optional(data.order, readString),
    order_by: optional(data.order_by, readString),
  };
}
export function decodeScreenPage(
  value: unknown,
  meta: ResponseMeta = {},
): models.ScreenPage {
  const data = readObject(value);
  return withMeta(
    {
      companies: ((value: unknown) =>
        readArray(value).map((item) => decodeScreenRow(item)))(data.companies),
      next_cursor: optional(data.next_cursor, readCursor),
    },
    meta,
  );
}
export function decodeScreenRow(value: unknown): models.ScreenRow {
  const data = readObject(value);
  return {
    country: optional(data.country, readString),
    currency: optional(data.currency, readString),
    filed_on: optional(data.filed_on, readString),
    fiscal_year: optional(data.fiscal_year, readInt),
    id: readString(data.id),
    isic: optional(data.isic, readString),
    name: readString(data.name),
    period_end: optional(data.period_end, readString),
    registry: readString(data.registry),
    ticker: optional(data.ticker, readString),
  };
}
export function decodeSecuritiesLending(
  value: unknown,
): models.SecuritiesLending {
  const data = readObject(value);
  return {
    cash_collateral: optional(data.cash_collateral, readBool),
    cash_collateral_value: optional(data.cash_collateral_value, readDecimal),
    loan_value: optional(data.loan_value, readDecimal),
    non_cash_collateral: optional(data.non_cash_collateral, readBool),
    on_loan: optional(data.on_loan, readBool),
  };
}
export function decodeSecurityListing(value: unknown): models.SecurityListing {
  const data = readObject(value);
  return {
    code: readString(data.code),
    from: optional(data.from, readString),
    mic: readString(data.mic),
    to: optional(data.to, readString),
  };
}
export function decodeSegmentValue(value: unknown): models.SegmentValue {
  const data = readObject(value);
  return {
    axis: readString(data.axis),
    concept: readString(data.concept),
    currency: readString(data.currency),
    end: readString(data.end),
    filing_id: optional(data.filing_id, readString),
    label: optional(data.label, readString),
    measure: readString(data.measure),
    member: readString(data.member),
    percent_of_total: optional(data.percent_of_total, readDecimal),
    restated: optional(data.restated, decodeRestatedSegmentValue),
    restated_only: optional(data.restated_only, readBool),
    start: optional(data.start, readString),
    value: optional(data.value, readDecimal),
  };
}
export function decodeSeriesPage(
  value: unknown,
  meta: ResponseMeta = {},
): models.SeriesPage {
  const data = readObject(value);
  return withMeta(
    {
      next_cursor: optional(data.next_cursor, readCursor),
      series: ((value: unknown) =>
        readArray(value).map((item) => decodeSeriesPageItem(item)))(
        data.series,
      ),
    },
    meta,
  );
}
export function decodeSeriesSource(value: unknown): models.SeriesSource {
  const data = readObject(value);
  return {
    distributor: optional(data.distributor, readString),
    publisher: readString(data.publisher),
  };
}
export function decodeSignedDepthObservation(
  value: unknown,
): models.SignedDepthObservation {
  const data = readObject(value);
  return {
    period: readString(data.period),
    release_status: optional(data.release_status, readString),
    status: optional(data.status, readString),
    value: readDecimal(data.value),
  };
}
export function decodeSolarDate(value: unknown): models.SolarDate {
  const data = readObject(value);
  return {
    day: readInt(data.day),
    days_in_month: readInt(data.days_in_month),
    era: readString(data.era),
    method: readString(data.method),
    month: readInt(data.month),
    year: readInt(data.year),
  };
}
export function decodeSplitsCalendar(
  value: unknown,
  meta: ResponseMeta = {},
): models.SplitsCalendar {
  const data = readObject(value);
  return withMeta(
    {
      days_not_loaded: optional(data.days_not_loaded, (value: unknown) =>
        readArray(value).map((item) => readString(item)),
      ),
      entries: ((value: unknown) =>
        readArray(value).map((item) => decodeSplitsCalendarEntry(item)))(
        data.entries,
      ),
      next_cursor: optional(data.next_cursor, readCursor),
    },
    meta,
  );
}
export function decodeSplitsCalendarEntry(
  value: unknown,
): models.SplitsCalendarEntry {
  const data = readObject(value);
  return {
    date: readString(data.date),
    factor: optional(data.factor, readDecimal),
    id: readString(data.id),
    name: readString(data.name),
    ratio: readString(data.ratio),
    symbol: readString(data.symbol),
  };
}
export function decodeTaxRate(value: unknown): models.TaxRate {
  const data = readObject(value);
  return {
    basis: readString(data.basis),
    rate_percent: readDecimal(data.rate_percent),
    source: readString(data.source),
    year: readInt(data.year),
  };
}
export function decodeTaxRates(
  value: unknown,
  meta: ResponseMeta = {},
): models.TaxRates {
  const data = readObject(value);
  return withMeta(
    {
      corporate_income_tax: optional(data.corporate_income_tax, decodeTaxRate),
      country: readString(data.country),
      source: readString(data.source),
      top_personal_income_tax: optional(
        data.top_personal_income_tax,
        decodeTaxRate,
      ),
      vat: optional(data.vat, decodeTaxRate),
    },
    meta,
  );
}
export function decodeTechnicalValue(value: unknown): models.TechnicalValue {
  const data = readObject(value);
  return {
    adx: optional(data.adx, readDecimal),
    atr: optional(data.atr, readDecimal),
    cci: optional(data.cci, readDecimal),
    d_values: optional(data.d_values, readDecimal),
    date: readString(data.date),
    divergence: optional(data.divergence, readDecimal),
    dmi: optional(data.dmi, readDecimal),
    ema: optional(data.ema, readDecimal),
    fastdline: optional(data.fastdline, readDecimal),
    fastkline: optional(data.fastkline, readDecimal),
    k_values: optional(data.k_values, readDecimal),
    lband: optional(data.lband, readDecimal),
    macd: optional(data.macd, readDecimal),
    mband: optional(data.mband, readDecimal),
    rsi: optional(data.rsi, readDecimal),
    sar: optional(data.sar, readDecimal),
    signal: optional(data.signal, readDecimal),
    sma: optional(data.sma, readDecimal),
    uband: optional(data.uband, readDecimal),
    wma: optional(data.wma, readDecimal),
  };
}
export function decodeTenors(value: unknown): models.Tenors {
  const data = readObject(value);
  return {
    five_year: optional(data.five_year, readDecimal),
    one_year: optional(data.one_year, readDecimal),
    ten_year: optional(data.ten_year, readDecimal),
    thirty_year: optional(data.thirty_year, readDecimal),
    three_month: optional(data.three_month, readDecimal),
  };
}
export function decodeTimingEvent(
  value: unknown,
  meta: ResponseMeta = {},
): models.TimingEvent {
  const data = readObject(value);
  return withMeta(
    {
      as_of: optional(data.as_of, readString),
      benchmark: optional(data.benchmark, readString),
      closes_at: optional(data.closes_at, readString),
      commodity_key: optional(data.commodity_key, readString),
      event_id: readString(data.event_id),
      not_within_window: optional(data.not_within_window, readString),
      price_currency: optional(data.price_currency, readString),
      question: readString(data.question),
      release_id: optional(data.release_id, readString),
      resolution: readString(data.resolution),
      resolves_at: optional(data.resolves_at, readString),
      resolves_with: optional(data.resolves_with, readString),
      result: optional(data.result, decodePredictionResult),
      stale: optional(data.stale, readBool),
      status: readString(data.status),
      steps: ((value: unknown) =>
        readArray(value).map((item) => decodeTimingStep(item)))(data.steps),
      topic_id: readString(data.topic_id),
      unit: optional(data.unit, readString),
      unit_key: optional(data.unit_key, readString),
      venues: ((value: unknown) =>
        readArray(value).map((item) => decodePredictionVenue(item)))(
        data.venues,
      ),
    },
    meta,
  );
}
export function decodeTimingStep(value: unknown): models.TimingStep {
  const data = readObject(value);
  return {
    by: readString(data.by),
    key: readString(data.key),
    kind: readString(data.kind),
    label: readString(data.label),
    probability: optional(data.probability, readString),
    quotes: ((value: unknown) =>
      readArray(value).map((item) => decodeQuote(item)))(data.quotes),
  };
}
export function decodeTopicCalendar(value: unknown): models.TopicCalendar {
  const data = readObject(value);
  return {
    country: readString(data.country),
    family: readString(data.family),
  };
}
export function decodeTradeChange(value: unknown): models.TradeChange {
  const data = readObject(value);
  return {
    absolute: readString(data.absolute),
    percent: optional(data.percent, readDecimal),
    previous_period: readString(data.previous_period),
    previous_release_status: optional(data.previous_release_status, readString),
    previous_value: readDecimal(data.previous_value),
    release_status: optional(data.release_status, readString),
  };
}
export function decodeTradeCoverage(
  value: unknown,
  meta: ResponseMeta = {},
): models.TradeCoverage {
  const data = readObject(value);
  return withMeta(
    {
      countries: ((value: unknown) =>
        readArray(value).map((item) => decodeTradeCoverageRow(item)))(
        data.countries,
      ),
    },
    meta,
  );
}
export function decodeTradeCoverageRow(
  value: unknown,
): models.TradeCoverageRow {
  const data = readObject(value);
  return {
    answers_with: optional(data.answers_with, readString),
    comtrade_latest_period: optional(data.comtrade_latest_period, readString),
    comtrade_latest_year: optional(data.comtrade_latest_year, readInt),
    comtrade_periods: optional(data.comtrade_periods, readInt),
    country: readString(data.country),
    first_period: optional(data.first_period, readString),
    has_headline: readBool(data.has_headline),
    has_services: readBool(data.has_services),
    has_tariff_book: readBool(data.has_tariff_book),
    latest_period: optional(data.latest_period, readString),
    partner_coverage: optional(data.partner_coverage, readString),
    partners_tier: readString(data.partners_tier),
    products_tier: readString(data.products_tier),
    third_party_latest_period: optional(
      data.third_party_latest_period,
      readString,
    ),
    tiers_held: ((value: unknown) =>
      readArray(value).map((item) => readString(item)))(data.tiers_held),
  };
}
export function decodeTradeFlowRow(value: unknown): models.TradeFlowRow {
  const data = readObject(value);
  return {
    basis: readString(data.basis),
    currency: readString(data.currency),
    flow: readString(data.flow),
    net_weight_kg: optional(data.net_weight_kg, readString),
    partner: readString(data.partner),
    partner_kind: readString(data.partner_kind),
    partner_label: readString(data.partner_label),
    period: readString(data.period),
    period_end: readString(data.period_end),
    period_start: readString(data.period_start),
    period_type: readString(data.period_type),
    product_code: optional(data.product_code, readString),
    reporter: readString(data.reporter),
    source: readString(data.source),
    unallocated_reason: optional(data.unallocated_reason, readString),
    value: readDecimal(data.value),
  };
}
export function decodeTradeFlows(
  value: unknown,
  meta: ResponseMeta = {},
): models.TradeFlows {
  const data = readObject(value);
  return withMeta(
    {
      bases: ((value: unknown) =>
        readArray(value).map((item) => readString(item)))(data.bases),
      calculated: ((value: unknown) =>
        readArray(value).map((item) => readString(item)))(data.calculated),
      fx: optional(data.fx, (value: unknown) =>
        readArray(value).map((item) => decodeTradeFxRate(item)),
      ),
      latest_period: optional(data.latest_period, readString),
      next_cursor: optional(data.next_cursor, readCursor),
      note: optional(data.note, readString),
      reporters: ((value: unknown) =>
        readArray(value).map((item) => readString(item)))(data.reporters),
      rows: ((value: unknown) =>
        readArray(value).map((item) => decodeTradeFlowRow(item)))(data.rows),
      scope: readString(data.scope),
      total: readInt(data.total),
    },
    meta,
  );
}
export function decodeTradeFxRate(value: unknown): models.TradeFxRate {
  const data = readObject(value);
  return {
    days: readInt(data.days),
    from_currency: readString(data.from_currency),
    period: readString(data.period),
    rate: readDecimal(data.rate),
    to_currency: readString(data.to_currency),
  };
}
export function decodeTradeHistory(
  value: unknown,
  meta: ResponseMeta = {},
): models.TradeHistory {
  const data = readObject(value);
  return withMeta(
    {
      as_of: optional(data.as_of, readString),
      country: readString(data.country),
      currency: readString(data.currency),
      excludes_precious_metals: optional(
        data.excludes_precious_metals,
        readBool,
      ),
      frequency: optional(data.frequency, readString),
      next_cursor: optional(data.next_cursor, readCursor),
      not_seasonally_adjusted: optional(data.not_seasonally_adjusted, readBool),
      observations: ((value: unknown) =>
        readArray(value).map((item) => decodeTradeHistoryObservation(item)))(
        data.observations,
      ),
      scope: readString(data.scope),
      seasonal_adjustment: optional(data.seasonal_adjustment, readString),
      seasonally_adjusted: optional(data.seasonally_adjusted, readBool),
      source: optional(data.source, decodeSeriesSource),
      start: optional(data.start, readString),
    },
    meta,
  );
}
export function decodeTradeHistoryObservation(
  value: unknown,
): models.TradeHistoryObservation {
  const data = readObject(value);
  return {
    exports: optional(data.exports, readDecimal),
    first_reported_at: optional(data.first_reported_at, readString),
    imports: optional(data.imports, readDecimal),
    period: readString(data.period),
  };
}
export function decodeTradePartnerRow(value: unknown): models.TradePartnerRow {
  const data = readObject(value);
  return {
    change: optional(data.change, decodeTradeChange),
    flow: readString(data.flow),
    net_weight_kg: optional(data.net_weight_kg, readString),
    partner: readString(data.partner),
    partner_kind: readString(data.partner_kind),
    partner_label: readString(data.partner_label),
    period: readString(data.period),
    period_end: readString(data.period_end),
    period_start: readString(data.period_start),
    period_type: readString(data.period_type),
    rank: optional(data.rank, readInt),
    share: optional(data.share, readString),
    unallocated_reason: optional(data.unallocated_reason, readString),
    value: readDecimal(data.value),
  };
}
export function decodeTradePartners(
  value: unknown,
  meta: ResponseMeta = {},
): models.TradePartners {
  const data = readObject(value);
  return withMeta(
    {
      basis: readString(data.basis),
      calculated: ((value: unknown) =>
        readArray(value).map((item) => readString(item)))(data.calculated),
      classification: readString(data.classification),
      country: readString(data.country),
      coverage: readString(data.coverage),
      currency: readString(data.currency),
      edition: optional(data.edition, readString),
      edition_basis: readString(data.edition_basis),
      fx: optional(data.fx, (value: unknown) =>
        readArray(value).map((item) => decodeTradeFxRate(item)),
      ),
      latest_period: readString(data.latest_period),
      next_cursor: optional(data.next_cursor, readCursor),
      note: optional(data.note, readString),
      partner_basis: readString(data.partner_basis),
      partner_coverage: optional(data.partner_coverage, readString),
      reporters_included: optional(
        data.reporters_included,
        decodeTradeReporters,
      ),
      rows: ((value: unknown) =>
        readArray(value).map((item) => decodeTradePartnerRow(item)))(data.rows),
      scope: readString(data.scope),
      source: readString(data.source),
      total: readInt(data.total),
      total_basis: optional(data.total_basis, readString),
      totals: ((value: unknown) =>
        readArray(value).map((item) => decodeTradeTotal(item)))(data.totals),
      trade_scope: readString(data.trade_scope),
      trade_system: readString(data.trade_system),
      valuation_basis: readString(data.valuation_basis),
    },
    meta,
  );
}
export function decodeTradePriceIndex(value: unknown): models.TradePriceIndex {
  const data = readObject(value);
  return {
    calculated: optional(data.calculated, (value: unknown) =>
      readArray(value).map((item) => readString(item)),
    ),
    coverage: readString(data.coverage),
    index_base: readString(data.index_base),
    month_over_month: optional(data.month_over_month, readDecimal),
    quarter_over_quarter: optional(data.quarter_over_quarter, readDecimal),
    value: readDecimal(data.value),
    year_over_year: optional(data.year_over_year, readDecimal),
  };
}
export function decodeTradePrices(
  value: unknown,
  meta: ResponseMeta = {},
): models.TradePrices {
  const data = readObject(value);
  return withMeta(
    {
      country: readString(data.country),
      export_prices: optional(data.export_prices, decodeTradePriceIndex),
      import_prices: optional(data.import_prices, decodeTradePriceIndex),
      period: readString(data.period),
      source: optional(data.source, decodeSeriesSource),
    },
    meta,
  );
}
export function decodeTradePricesHistory(
  value: unknown,
  meta: ResponseMeta = {},
): models.TradePricesHistory {
  const data = readObject(value);
  return withMeta(
    {
      country: readString(data.country),
      next_cursor: optional(data.next_cursor, readCursor),
      observations: ((value: unknown) =>
        readArray(value).map((item) => decodeTradePricesObservation(item)))(
        data.observations,
      ),
      source: optional(data.source, decodeSeriesSource),
    },
    meta,
  );
}
export function decodeTradePricesObservation(
  value: unknown,
): models.TradePricesObservation {
  const data = readObject(value);
  return {
    export_prices: optional(data.export_prices, decodeTradePriceIndex),
    import_prices: optional(data.import_prices, decodeTradePriceIndex),
    period: readString(data.period),
  };
}
export function decodeTradeProductPartners(
  value: unknown,
  meta: ResponseMeta = {},
): models.TradeProductPartners {
  const data = readObject(value);
  return withMeta(
    {
      basis: readString(data.basis),
      calculated: ((value: unknown) =>
        readArray(value).map((item) => readString(item)))(data.calculated),
      classification: readString(data.classification),
      country: readString(data.country),
      coverage: readString(data.coverage),
      currency: readString(data.currency),
      edition: optional(data.edition, readString),
      edition_basis: readString(data.edition_basis),
      fx: optional(data.fx, (value: unknown) =>
        readArray(value).map((item) => decodeTradeFxRate(item)),
      ),
      latest_period: readString(data.latest_period),
      next_cursor: optional(data.next_cursor, readCursor),
      note: optional(data.note, readString),
      partner_basis: readString(data.partner_basis),
      partner_coverage: optional(data.partner_coverage, readString),
      product_code: readString(data.product_code),
      product_label: optional(data.product_label, readString),
      product_level: readInt(data.product_level),
      reporters_included: optional(
        data.reporters_included,
        decodeTradeReporters,
      ),
      rows: ((value: unknown) =>
        readArray(value).map((item) => decodeTradePartnerRow(item)))(data.rows),
      scope: readString(data.scope),
      source: readString(data.source),
      total: readInt(data.total),
      total_basis: optional(data.total_basis, readString),
      totals: ((value: unknown) =>
        readArray(value).map((item) => decodeTradeTotal(item)))(data.totals),
      trade_scope: readString(data.trade_scope),
      trade_system: readString(data.trade_system),
      valuation_basis: readString(data.valuation_basis),
    },
    meta,
  );
}
export function decodeTradeProductRow(value: unknown): models.TradeProductRow {
  const data = readObject(value);
  return {
    change: optional(data.change, decodeTradeChange),
    edition: optional(data.edition, readString),
    flow: readString(data.flow),
    net_weight_kg: optional(data.net_weight_kg, readString),
    period: readString(data.period),
    period_end: readString(data.period_end),
    period_start: readString(data.period_start),
    period_type: readString(data.period_type),
    product_code: readString(data.product_code),
    product_label: optional(data.product_label, readString),
    product_level: readInt(data.product_level),
    rank: optional(data.rank, readInt),
    share: optional(data.share, readString),
    value: readDecimal(data.value),
  };
}
export function decodeTradeProducts(
  value: unknown,
  meta: ResponseMeta = {},
): models.TradeProducts {
  const data = readObject(value);
  return withMeta(
    {
      basis: readString(data.basis),
      calculated: ((value: unknown) =>
        readArray(value).map((item) => readString(item)))(data.calculated),
      classification: readString(data.classification),
      country: readString(data.country),
      coverage: readString(data.coverage),
      currency: readString(data.currency),
      edition: optional(data.edition, readString),
      edition_basis: readString(data.edition_basis),
      fx: optional(data.fx, (value: unknown) =>
        readArray(value).map((item) => decodeTradeFxRate(item)),
      ),
      latest_period: readString(data.latest_period),
      next_cursor: optional(data.next_cursor, readCursor),
      note: optional(data.note, readString),
      partner: optional(data.partner, readString),
      partner_basis: readString(data.partner_basis),
      partner_coverage: optional(data.partner_coverage, readString),
      reporters_included: optional(
        data.reporters_included,
        decodeTradeReporters,
      ),
      rows: ((value: unknown) =>
        readArray(value).map((item) => decodeTradeProductRow(item)))(data.rows),
      scope: readString(data.scope),
      source: readString(data.source),
      total: readInt(data.total),
      total_basis: optional(data.total_basis, readString),
      totals: ((value: unknown) =>
        readArray(value).map((item) => decodeTradeTotal(item)))(data.totals),
      trade_scope: readString(data.trade_scope),
      trade_system: readString(data.trade_system),
      valuation_basis: readString(data.valuation_basis),
    },
    meta,
  );
}
export function decodeTradeReporters(value: unknown): models.TradeReporters {
  const data = readObject(value);
  return {
    count: readInt(data.count),
    countries: ((value: unknown) =>
      readArray(value).map((item) => readString(item)))(data.countries),
  };
}
export function decodeTradeSummary(
  value: unknown,
  meta: ResponseMeta = {},
): models.TradeSummary {
  const data = readObject(value);
  return withMeta(
    {
      balance: readDecimal(data.balance),
      country: readString(data.country),
      currency: readString(data.currency),
      excludes_precious_metals: optional(
        data.excludes_precious_metals,
        readBool,
      ),
      exports: readDecimal(data.exports),
      imports: readDecimal(data.imports),
      not_seasonally_adjusted: optional(data.not_seasonally_adjusted, readBool),
      period: readString(data.period),
      released_on: readString(data.released_on),
      scope: readString(data.scope),
      seasonal_adjustment: optional(data.seasonal_adjustment, readString),
      seasonally_adjusted: optional(data.seasonally_adjusted, readBool),
      source: optional(data.source, decodeSeriesSource),
    },
    meta,
  );
}
export function decodeTradeTotal(value: unknown): models.TradeTotal {
  const data = readObject(value);
  return {
    flow: readString(data.flow),
    official_total: optional(data.official_total, readDecimal),
    period: readString(data.period),
    sum_of_rows: readString(data.sum_of_rows),
  };
}
export function decodeTraderPositions(value: unknown): models.TraderPositions {
  const data = readObject(value);
  return {
    category: readString(data.category),
    long: optional(data.long, readInt),
    long_change: optional(data.long_change, readInt),
    net: optional(data.net, readInt),
    net_change: optional(data.net_change, readInt),
    short: optional(data.short, readInt),
    short_change: optional(data.short_change, readInt),
    spreading: optional(data.spreading, readInt),
    spreading_change: optional(data.spreading_change, readInt),
  };
}
export function decodeTreasuryAuction(value: unknown): models.TreasuryAuction {
  const data = readObject(value);
  return {
    announcement_date: optional(data.announcement_date, readString),
    auction_date: readString(data.auction_date),
    bid_to_cover: optional(data.bid_to_cover, readDecimal),
    closing_time_eastern: optional(data.closing_time_eastern, readString),
    cusip: readString(data.cusip),
    direct_accepted: optional(data.direct_accepted, readDecimal),
    high_discount_margin: optional(data.high_discount_margin, readDecimal),
    high_discount_rate: optional(data.high_discount_rate, readDecimal),
    high_price: optional(data.high_price, readDecimal),
    high_yield: optional(data.high_yield, readDecimal),
    indirect_accepted: optional(data.indirect_accepted, readDecimal),
    interest_rate: optional(data.interest_rate, readDecimal),
    investment_rate: optional(data.investment_rate, readDecimal),
    issue_date: readString(data.issue_date),
    maturity_date: readString(data.maturity_date),
    offering_amount: optional(data.offering_amount, readDecimal),
    original_term: optional(data.original_term, readString),
    primary_dealer_accepted: optional(
      data.primary_dealer_accepted,
      readDecimal,
    ),
    reopening: readBool(data.reopening),
    term: readString(data.term),
    total_accepted: optional(data.total_accepted, readDecimal),
    total_tendered: optional(data.total_tendered, readDecimal),
    type: readString(data.type),
  };
}
export function decodeTreasuryAuctions(
  value: unknown,
  meta: ResponseMeta = {},
): models.TreasuryAuctions {
  const data = readObject(value);
  return withMeta(
    {
      auctions: ((value: unknown) =>
        readArray(value).map((item) => decodeTreasuryAuction(item)))(
        data.auctions,
      ),
      next_cursor: optional(data.next_cursor, readCursor),
      source: optional(data.source, readString),
    },
    meta,
  );
}
export function decodeUnemployment(
  value: unknown,
  meta: ResponseMeta = {},
): models.Unemployment {
  const data = readObject(value);
  return withMeta(
    {
      calculated: optional(data.calculated, (value: unknown) =>
        readArray(value).map((item) => readString(item)),
      ),
      country: readString(data.country),
      not_seasonally_adjusted: optional(data.not_seasonally_adjusted, readBool),
      period: readString(data.period),
      provisional: optional(data.provisional, readBool),
      published_at: optional(data.published_at, readString),
      rate: readDecimal(data.rate),
      released_on: readString(data.released_on),
      seasonal_adjustment: optional(data.seasonal_adjustment, readString),
      seasonally_adjusted: optional(data.seasonally_adjusted, readBool),
      source: optional(data.source, decodeSeriesSource),
      stage: optional(data.stage, readString),
      trend: optional(data.trend, readBool),
    },
    meta,
  );
}
export function decodeUnemploymentHistory(
  value: unknown,
  meta: ResponseMeta = {},
): models.UnemploymentHistory {
  const data = readObject(value);
  return withMeta(
    {
      as_of: optional(data.as_of, readString),
      country: readString(data.country),
      frequency: optional(data.frequency, readString),
      next_cursor: optional(data.next_cursor, readCursor),
      not_seasonally_adjusted: optional(data.not_seasonally_adjusted, readBool),
      observations: ((value: unknown) =>
        readArray(value).map((item) =>
          decodeUnemploymentHistoryObservation(item),
        ))(data.observations),
      seasonal_adjustment: optional(data.seasonal_adjustment, readString),
      seasonally_adjusted: optional(data.seasonally_adjusted, readBool),
      source: optional(data.source, decodeSeriesSource),
      start: optional(data.start, readString),
      trend: optional(data.trend, readBool),
    },
    meta,
  );
}
export function decodeUnemploymentHistoryObservation(
  value: unknown,
): models.UnemploymentHistoryObservation {
  const data = readObject(value);
  return {
    first_reported_at: optional(data.first_reported_at, readString),
    not_seasonally_adjusted: optional(data.not_seasonally_adjusted, readBool),
    period: readString(data.period),
    provisional: optional(data.provisional, readBool),
    rate: readDecimal(data.rate),
    seasonal_adjustment: optional(data.seasonal_adjustment, readString),
    seasonally_adjusted: optional(data.seasonally_adjusted, readBool),
    source: optional(data.source, decodeSeriesSource),
    stage: optional(data.stage, readString),
    trend: optional(data.trend, readBool),
  };
}
export function decodeUpcomingTreasuryAuctions(
  value: unknown,
  meta: ResponseMeta = {},
): models.UpcomingTreasuryAuctions {
  const data = readObject(value);
  return withMeta(
    {
      as_of: readString(data.as_of),
      auctions: ((value: unknown) =>
        readArray(value).map((item) => decodeTreasuryAuction(item)))(
        data.auctions,
      ),
      source: optional(data.source, readString),
    },
    meta,
  );
}
export function decodeVenueMatch(value: unknown): models.VenueMatch {
  const data = readObject(value);
  return {
    differences: ((value: unknown) =>
      readArray(value).map((item) => readString(item)))(data.differences),
    note: optional(data.note, readString),
  };
}
export function decodeWages(
  value: unknown,
  meta: ResponseMeta = {},
): models.Wages {
  const data = readObject(value);
  return withMeta(
    {
      country: readString(data.country),
      earnings: ((value: unknown) =>
        readArray(value).map((item) => decodeEarnings(item)))(data.earnings),
      period: readString(data.period),
      released_on: optional(data.released_on, readString),
      source: optional(data.source, decodeSeriesSource),
    },
    meta,
  );
}
export function decodeWagesHistory(
  value: unknown,
  meta: ResponseMeta = {},
): models.WagesHistory {
  const data = readObject(value);
  return withMeta(
    {
      country: readString(data.country),
      next_cursor: optional(data.next_cursor, readCursor),
      observations: ((value: unknown) =>
        readArray(value).map((item) => decodeWagesObservation(item)))(
        data.observations,
      ),
      source: optional(data.source, decodeSeriesSource),
    },
    meta,
  );
}
export function decodeWagesObservation(
  value: unknown,
): models.WagesObservation {
  const data = readObject(value);
  return {
    earnings: ((value: unknown) =>
      readArray(value).map((item) => decodeEarnings(item)))(data.earnings),
    period: readString(data.period),
  };
}
export function decodeWebhookConfigurationHistory(
  value: unknown,
): models.WebhookConfigurationHistory {
  const data = readObject(value);
  return {
    config_version: readInt(data.config_version),
    countries: ((value: unknown) =>
      readArray(value).map((item) => readString(item)))(data.countries),
    enabled: readBool(data.enabled),
    families: ((value: unknown) =>
      readArray(value).map((item) => readString(item)))(data.families),
    recorded_at: readString(data.recorded_at),
    url: readString(data.url),
  };
}
export function decodeWebhookDeliveriesResponse(
  value: unknown,
  meta: ResponseMeta = {},
): models.WebhookDeliveriesResponse {
  const data = readObject(value);
  return withMeta(
    {
      deliveries: ((value: unknown) =>
        readArray(value).map((item) => decodeWebhookDelivery(item)))(
        data.deliveries,
      ),
      next_cursor: optional(data.next_cursor, readCursor),
    },
    meta,
  );
}
export function decodeWebhookDelivery(value: unknown): models.WebhookDelivery {
  const data = readObject(value);
  return {
    attempts: readInt(data.attempts),
    config_version: readInt(data.config_version),
    created_at: readString(data.created_at),
    delivery_id: readString(data.delivery_id),
    event_cursor: optional(data.event_cursor, readInt),
    is_test: optional(data.is_test, readBool),
    last_error: optional(data.last_error, readString),
    last_status: optional(data.last_status, readInt),
    next_attempt_at: optional(data.next_attempt_at, readString),
    replays: optional(data.replays, readInt),
    retry_until: optional(data.retry_until, readString),
    state: readString(data.state),
    updated_at: readString(data.updated_at),
  };
}
export function decodeWebhookDestinationCreated(
  value: unknown,
  meta: ResponseMeta = {},
): models.WebhookDestinationCreated {
  const data = readObject(value);
  return withMeta(
    {
      config_version: readInt(data.config_version),
      countries: ((value: unknown) =>
        readArray(value).map((item) => readString(item)))(data.countries),
      created_at: readString(data.created_at),
      destination_id: readString(data.destination_id),
      disabled_reason: optional(data.disabled_reason, readString),
      enabled: readBool(data.enabled),
      families: ((value: unknown) =>
        readArray(value).map((item) => readString(item)))(data.families),
      secret: readString(data.secret),
      secret_version: readInt(data.secret_version),
      updated_at: readString(data.updated_at),
      url: readString(data.url),
    },
    meta,
  );
}
export function decodeWebhookDestinationInput(
  value: unknown,
): models.WebhookDestinationInput {
  const data = readObject(value);
  return {
    countries: ((value: unknown) =>
      readArray(value).map((item) => readString(item)))(data.countries),
    enabled: optional(data.enabled, readBool),
    families: ((value: unknown) =>
      readArray(value).map((item) => readString(item)))(data.families),
    url: readString(data.url),
  };
}
export function decodeWebhookDestinationList(
  value: unknown,
  meta: ResponseMeta = {},
): models.WebhookDestinationList {
  const data = readObject(value);
  return withMeta(
    {
      destination_limit: readInt(data.destination_limit),
      destinations: ((value: unknown) =>
        readArray(value).map((item) => decodeWebhookDestinationResponse(item)))(
        data.destinations,
      ),
    },
    meta,
  );
}
export function decodeWebhookDestinationResponse(
  value: unknown,
  meta: ResponseMeta = {},
): models.WebhookDestinationResponse {
  const data = readObject(value);
  return withMeta(
    {
      config_version: readInt(data.config_version),
      countries: ((value: unknown) =>
        readArray(value).map((item) => readString(item)))(data.countries),
      created_at: readString(data.created_at),
      destination_id: readString(data.destination_id),
      disabled_reason: optional(data.disabled_reason, readString),
      enabled: readBool(data.enabled),
      families: ((value: unknown) =>
        readArray(value).map((item) => readString(item)))(data.families),
      secret_version: readInt(data.secret_version),
      updated_at: readString(data.updated_at),
      url: readString(data.url),
    },
    meta,
  );
}
export function decodeWebhookEvent(value: unknown): models.WebhookEvent {
  const data = readObject(value);
  return {
    country: optional(data.country, readString),
    cursor: optional(data.cursor, readString),
    data: optional(data.data, readJsonValue),
    decision: optional(data.decision, decodeRateDecision),
    event_id: readString(data.event_id),
    family: optional(data.family, readString),
    operation: optional(data.operation, readString),
    prediction: optional(data.prediction, decodePredictionWebhookEvent),
    recorded_at: readString(data.recorded_at),
    release: optional(data.release, decodeReleaseEventPayload),
    release_id: optional(data.release_id, readString),
    resource_id: optional(data.resource_id, readString),
    resource_version: optional(data.resource_version, readString),
    schema_version: readString(data.schema_version),
    type: readString(data.type),
  };
}
export function decodeWebhookHistoryResponse(
  value: unknown,
  meta: ResponseMeta = {},
): models.WebhookHistoryResponse {
  const data = readObject(value);
  return withMeta(
    {
      history: ((value: unknown) =>
        readArray(value).map((item) =>
          decodeWebhookConfigurationHistory(item),
        ))(data.history),
    },
    meta,
  );
}
export function decodeWebhookTestResponse(
  value: unknown,
  meta: ResponseMeta = {},
): models.WebhookTestResponse {
  const data = readObject(value);
  return withMeta(
    {
      delivery_id: optional(data.delivery_id, readString),
      retry_after_seconds: optional(data.retry_after_seconds, readInt),
      status: readString(data.status),
    },
    meta,
  );
}
export function decodeYieldCurve(
  value: unknown,
  meta: ResponseMeta = {},
): models.YieldCurve {
  const data = readObject(value);
  return withMeta(
    {
      country: readString(data.country),
      curve_type: readString(data.curve_type),
      date: readString(data.date),
      source: optional(data.source, readString),
      spreads: optional(data.spreads, decodeYieldSpreads),
      yields: ((value: unknown) =>
        readArray(value).map((item) => decodeYieldPoint(item)))(data.yields),
    },
    meta,
  );
}
export function decodeYieldCurveHistoryObservation(
  value: unknown,
): models.YieldCurveHistoryObservation {
  const data = readObject(value);
  return {
    date: readString(data.date),
    yields: ((value: unknown) =>
      readArray(value).map((item) => decodeYieldPoint(item)))(data.yields),
  };
}
export function decodeYieldCurveHistoryResponse(
  value: unknown,
  meta: ResponseMeta = {},
): models.YieldCurveHistoryResponse {
  const data = readObject(value);
  return withMeta(
    {
      country: readString(data.country),
      curve_type: readString(data.curve_type),
      next_cursor: optional(data.next_cursor, readCursor),
      observations: ((value: unknown) =>
        readArray(value).map((item) =>
          decodeYieldCurveHistoryObservation(item),
        ))(data.observations),
      source: optional(data.source, readString),
    },
    meta,
  );
}
export function decodeYieldPoint(value: unknown): models.YieldPoint {
  const data = readObject(value);
  return {
    maturity: readString(data.maturity),
    tenor: optional(data.tenor, readString),
    yield_percent: readDecimal(data.yield_percent),
  };
}
export function decodeYieldSpreads(value: unknown): models.YieldSpreads {
  const data = readObject(value);
  return {
    n_2s10s_bp: optional(data["2s10s_bp"], readDecimal),
    n_3m10s_bp: optional(data["3m10s_bp"], readDecimal),
    n_5s30s_bp: optional(data["5s30s_bp"], readDecimal),
    inverted: optional(data.inverted, readBool),
  };
}
export function decodeYouthUnemployment(
  value: unknown,
  meta: ResponseMeta = {},
): models.YouthUnemployment {
  const data = readObject(value);
  return withMeta(
    {
      age_band: readString(data.age_band),
      calculated: optional(data.calculated, (value: unknown) =>
        readArray(value).map((item) => readString(item)),
      ),
      change_on_period: optional(data.change_on_period, readDecimal),
      change_on_year: optional(data.change_on_year, readDecimal),
      country: readString(data.country),
      period: readString(data.period),
      released_on: optional(data.released_on, readString),
      seasonally_adjusted: readBool(data.seasonally_adjusted),
      source: optional(data.source, decodeSeriesSource),
      value: readDecimal(data.value),
    },
    meta,
  );
}
export function decodeYouthUnemploymentHistory(
  value: unknown,
  meta: ResponseMeta = {},
): models.YouthUnemploymentHistory {
  const data = readObject(value);
  return withMeta(
    {
      age_band: readString(data.age_band),
      country: readString(data.country),
      next_cursor: optional(data.next_cursor, readCursor),
      observations: ((value: unknown) =>
        readArray(value).map((item) =>
          decodeYouthUnemploymentObservation(item),
        ))(data.observations),
      seasonally_adjusted: readBool(data.seasonally_adjusted),
      source: optional(data.source, decodeSeriesSource),
    },
    meta,
  );
}
export function decodeYouthUnemploymentObservation(
  value: unknown,
): models.YouthUnemploymentObservation {
  const data = readObject(value);
  return {
    calculated: optional(data.calculated, (value: unknown) =>
      readArray(value).map((item) => readString(item)),
    ),
    change_on_period: optional(data.change_on_period, readDecimal),
    change_on_year: optional(data.change_on_year, readDecimal),
    period: readString(data.period),
    value: readDecimal(data.value),
  };
}
export function decodeFundPrice(
  value: unknown,
  meta: ResponseMeta = {},
  rawBody: Uint8Array = new Uint8Array(),
): models.FundPrice {
  const data = readObject(value);
  if (data.type === "etf") return decodeFundEtfPrice(data, meta);
  if (data.type === "mutual_fund") return decodeFundNavPrice(data, meta);
  return withMeta(unknownValue(data, rawBody), meta);
}
export function decodeFundPriceItem(
  value: unknown,
  meta: ResponseMeta = {},
  rawBody: Uint8Array = new Uint8Array(),
): models.FundPriceItem {
  const data = readObject(value);
  if (data.type === "etf") return decodeFundEtfPrice(data, meta);
  if (data.type === "mutual_fund") return decodeFundNavPrice(data, meta);
  return unknownValue(data, rawBody);
}
export function decodePalmoilHistory(
  value: unknown,
  meta: ResponseMeta = {},
  rawBody: Uint8Array = new Uint8Array(),
): models.PalmoilHistory {
  const data = readObject(value);
  optional(data.next_cursor, readCursor);
  if (data.unit === "kilogram") return decodePalmoilScheduleHistory(data, meta);
  if (data.unit === "metric_ton" && data.currency === "MYR")
    return decodePalmoilMarketHistory(data, meta);
  if (data.unit === "metric_ton" && data.currency === "USD")
    return decodePalmoilScalarHistory(data, meta);
  if (data.unit === "one_percent_oer")
    return decodePalmoilFfbMarketHistory(data, meta);
  return withMeta(unknownValue(data, rawBody), meta);
}
export function decodePalmoilObservation(
  value: unknown,
  _meta: ResponseMeta = {},
  rawBody: Uint8Array = new Uint8Array(),
  page: unknown = {},
): models.PalmoilObservation {
  const data = readObject(value);
  const tags = readObject(page);
  if (tags.unit === "kilogram") return decodePalmoilScheduleObservation(data);
  if (tags.unit === "metric_ton" && tags.currency === "MYR")
    return decodePalmoilMarketObservation(data);
  if (tags.unit === "metric_ton" && tags.currency === "USD")
    return decodePalmoilScalarObservation(data);
  if (tags.unit === "one_percent_oer") return decodePalmoilFfbObservation(data);
  return unknownValue(data, rawBody);
}
export function decodePalmoilPrice(
  value: unknown,
  meta: ResponseMeta = {},
  rawBody: Uint8Array = new Uint8Array(),
): models.PalmoilPrice {
  const data = readObject(value);
  if (data.unit === "kilogram") return decodePalmoilSchedulePrice(data, meta);
  if (data.unit === "metric_ton" && data.currency === "MYR")
    return decodePalmoilMarketPrice(data, meta);
  if (data.unit === "metric_ton" && data.currency === "USD")
    return decodePalmoilScalarPrice(data, meta);
  if (data.unit === "one_percent_oer")
    return decodePalmoilFfbMarketPrice(data, meta);
  return withMeta(unknownValue(data, rawBody), meta);
}
export function decodePalmoilSeries(
  value: unknown,
  _meta: ResponseMeta = {},
  rawBody: Uint8Array = new Uint8Array(),
): models.PalmoilSeries {
  const data = readObject(value);
  if (data.observation_type === "age_schedule")
    return decodePalmoilScheduleSeries(data);
  if (data.observation_type === "scalar")
    return decodePalmoilScalarSeries(data);
  return unknownValue(data, rawBody);
}
export function decodePolicyRate(
  value: unknown,
  meta: ResponseMeta = {},
  rawBody: Uint8Array = new Uint8Array(),
): models.PolicyRate {
  const data = readObject(value);
  if (data.rate_type === "point") return decodePointPolicyRate(data, meta);
  if (data.rate_type === "range") return decodeRangePolicyRate(data, meta);
  return withMeta(unknownValue(data, rawBody), meta);
}
export function decodePolicyRateObservation(
  value: unknown,
  meta: ResponseMeta = {},
  rawBody: Uint8Array = new Uint8Array(),
): models.PolicyRateObservation {
  const data = readObject(value);
  if (data.rate_type === "point") return decodePointPolicyRate(data, meta);
  if (data.rate_type === "range") return decodeRangePolicyRate(data, meta);
  return unknownValue(data, rawBody);
}
export function decodeSeriesPageItem(
  value: unknown,
  _meta: ResponseMeta = {},
  rawBody: Uint8Array = new Uint8Array(),
): models.SeriesPageItem {
  const data = readObject(value);
  if (data.family === "average-wages") return decodeEarningsSeries(data);
  if (data.family === "business-confidence")
    return decodeBusinessConfidenceSeries(data);
  if (data.family === "consumer-confidence")
    return decodeConsumerConfidenceSeries(data);
  if (data.family === "current-account")
    return decodeCurrentAccountSeries(data);
  if (data.family === "employment") return decodeEmploymentSeries(data);
  if (data.family === "gdp-deflator") return decodeDeflatorSeries(data);
  if (data.family === "government-consumption")
    return decodeGovernmentSeries(data);
  if (data.family === "gross-fixed-capital-formation")
    return decodeInvestmentSeries(data);
  if (data.family === "harmonised-inflation")
    return decodeHarmonisedInflationSeries(data);
  if (data.family === "household-consumption")
    return decodeHouseholdSeries(data);
  if (data.family === "industrial-production")
    return decodeIndustrialSeries(data);
  if (data.family === "money-supply") return decodeMoneySupplySeries(data);
  if (data.family === "producer-prices") return decodeProducerSeries(data);
  if (data.family === "property-prices")
    return decodePropertyPricesSeries(data);
  if (data.family === "real-gdp") return decodeRealGdpSeries(data);
  if (data.family === "retail-sales") return decodeRetailSeries(data);
  return unknownValue(data, rawBody);
}

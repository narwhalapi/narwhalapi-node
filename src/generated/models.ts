// Generated from spec/live/openapi.json sha256 d3642d4a0512573ce45acce5bc3c7aff784731b7adcb8f6bac79cc45c8747baf. Do not edit.
// Generated from spec/next/openapi.json sha256 d3642d4a0512573ce45acce5bc3c7aff784731b7adcb8f6bac79cc45c8747baf. Do not edit.
import type { Decimal, JsonValue } from "../decode.js";
import type { ResponseMeta } from "../meta.js";
export type AgentSignupState =
  | "blocked"
  | "claimed"
  | "expired"
  | "pending"
  | (string & {});
export type AverageWagesHistoryUnit =
  | "balance"
  | "currency"
  | "currency_per_hour"
  | "currency_per_month"
  | "currency_per_week"
  | "currency_per_year"
  | "index"
  | "job"
  | "percent"
  | "person"
  | (string & {});
export type AverageWagesLatestCalculatedItem =
  | "month_over_month"
  | "year_over_year"
  | (string & {});
export type AverageWagesLatestStatus =
  | "break_in_series"
  | "break_in_series_and_definition_differs"
  | "definition_differs"
  | "estimated"
  | (string & {});
export type BarInterval =
  | "15m"
  | "1d"
  | "1h"
  | "1m"
  | "4h"
  | "5m"
  | (string & {});
export type BusinessConfidenceHistorySeasonalAdjustment =
  | "calendar_adjusted"
  | "not_applicable"
  | "not_seasonally_adjusted"
  | "seasonally_adjusted"
  | "seasonally_and_calendar_adjusted"
  | "unknown"
  | (string & {});
export type BusinessConfidenceHistoryStatistic =
  | "diffusion_index"
  | "net_balance"
  | (string & {});
export type BusinessConfidenceSeriesUnit = "balance" | "index" | (string & {});
export type CalendarHolidayDateStatus =
  | "calculated"
  | "official"
  | (string & {});
export type CalendarSystem =
  | "bengali"
  | "chinese"
  | "hijri"
  | "hindu"
  | "indian_national"
  | "japanese"
  | "korean"
  | "malayalam"
  | "nepali"
  | "odia"
  | "persian"
  | "tamil"
  | "vietnamese"
  | (string & {});
export type CapitalFlowIndicator =
  | "foreign_direct_investment_net_inflows"
  | "remittances_received"
  | (string & {});
export type CatalogueLatestFrequency =
  | "annual"
  | "daily"
  | "monthly"
  | "quarterly"
  | "weekly"
  | (string & {});
export type CatalogueLatestSeasonalAdjustment =
  | "not_applicable"
  | "not_seasonally_adjusted"
  | "not_stated"
  | "seasonally_adjusted"
  | (string & {});
export type CentralBankBalanceSheetScale = "millions" | "units" | (string & {});
export type CentralBankMeetingKind =
  | "extraordinary"
  | "scheduled"
  | "unscheduled"
  | (string & {});
export type CommodityBenchmark =
  | "brent"
  | "dubai"
  | "urals"
  | "wti"
  | (string & {});
export type CommodityUnit =
  | "barrel"
  | "gram"
  | "kilogram"
  | "metric_ton"
  | "pound"
  | "troy_ounce"
  | (string & {});
export type CompanyFundAssetClass =
  | "cash"
  | "debt"
  | "derivative"
  | "equity"
  | "other"
  | (string & {});
export type CompanyFundBalanceUnit =
  | "currency"
  | "principal"
  | "shares"
  | (string & {});
export type CompanyFundFairValueLevel = "1" | "2" | "3" | (string & {});
export type CompanyFundPosition = "long" | "short" | (string & {});
export type CompanyRelationKind =
  | "cross_listed"
  | "predecessor"
  | "successor"
  | (string & {});
export type CompanySearchMatch =
  | "code"
  | "former_code"
  | "former_name"
  | "id"
  | "name"
  | (string & {});
export type CompanyStandard =
  | "ifrs"
  | "j_gaap"
  | "jmis"
  | "k_gaap"
  | "us_gaap"
  | (string & {});
export type CoreInflationCalculatedItem =
  | "month_over_month"
  | "quarter_over_quarter"
  | "year_over_year"
  | (string & {});
export type CostEquityRiskPremiumBasis =
  | "modelled"
  | "observed"
  | "table"
  | (string & {});
export type CostEquityRiskPremiumSource = "caller" | "narwhal" | (string & {});
export type CostOfCapitalBeta = "adjusted" | "raw" | (string & {});
export type CostOfCapitalFrequency = "monthly" | "weekly" | (string & {});
export type CostOfCapitalPeriod = "annual" | "ttm" | (string & {});
export type CostOfCapitalWindow = "2y" | "5y" | (string & {});
export type CostOfDebtBasis = "ours" | "table" | (string & {});
export type CostRiskFreeBasis = "caller" | "ours" | (string & {});
export type CostRiskFreeSource = "caller" | "yield_curve" | (string & {});
export type CostTaxRateBasis = "caller" | "table" | (string & {});
export type CostTaxRateSource = "caller" | "country_table" | (string & {});
export type CpiCategoryCategory =
  | "clothing"
  | "education"
  | "food"
  | "health"
  | "housing_utilities"
  | "recreation_culture"
  | "rent"
  | "restaurants_hotels"
  | "transport"
  | (string & {});
export type DebtTermsCouponKind =
  | "fixed"
  | "floating"
  | "none"
  | "variable"
  | (string & {});
export type DecisionRateRateSource =
  | "carried_forward"
  | "stated"
  | "table"
  | (string & {});
export type DecisionRateRole =
  | "ceiling"
  | "deposit"
  | "floor"
  | "lending"
  | "main"
  | "other"
  | (string & {});
export type DeflatorSeriesFrequency = "annual" | "quarterly" | (string & {});
export type DeliveryFamily =
  | "activity"
  | "gdp"
  | "holidays"
  | "housing"
  | "labour"
  | "money"
  | "policy_rate"
  | "prices"
  | "public_finance"
  | "survey"
  | "trade"
  | "yield_curve"
  | (string & {});
export type DividendsCalendarEntryType = "regular" | "special" | (string & {});
export type EarningsEmployees =
  | "all"
  | "hourly_paid"
  | "production_and_nonsupervisory"
  | (string & {});
export type EarningsPeriodBasis =
  | "hourly"
  | "monthly"
  | "weekly"
  | (string & {});
export type EarningsSector =
  | "manufacturing"
  | "private"
  | "total_economy"
  | (string & {});
export type EarningsSeriesDefinitionAggregation =
  | "chain_linked_laspeyres_fixed_industry_weights"
  | "direct_mean"
  | "laspeyres_fixed_employment_weights"
  | (string & {});
export type EarningsSeriesDefinitionEarningsBasis =
  | "gross"
  | "net"
  | (string & {});
export type EarningsSeriesDefinitionStatistic =
  | "fixed_weight_wage_index"
  | "mean"
  | "median"
  | (string & {});
export type EarningsSeriesDefinitionTimeBasis =
  | "per_employee"
  | "per_hour_worked"
  | "standardized_full_time_contract"
  | (string & {});
export type EarningsSeriesFrequency =
  | "annual"
  | "monthly"
  | "quarterly"
  | (string & {});
export type EarningsSeriesUnit =
  | "currency_per_hour"
  | "currency_per_month"
  | "currency_per_week"
  | "currency_per_year"
  | "index"
  | (string & {});
export type EconomicFamily =
  | "activity"
  | "gdp"
  | "housing"
  | "labour"
  | "money"
  | "policy_rate"
  | "prices"
  | "public_finance"
  | "survey"
  | "trade"
  | "yield_curve"
  | (string & {});
export type EconomicReleaseDetailImportance =
  | "high"
  | "low"
  | "medium"
  | (string & {});
export type EconomicReleaseDetailPublication =
  | "assumed"
  | "confirmed"
  | (string & {});
export type EconomicReleaseIndicatorScale =
  | "billions"
  | "hundred_millions"
  | "millions"
  | "thousands"
  | "units"
  | (string & {});
export type EconomicReleaseIndicatorSeasonalAdjustment =
  | "not_seasonally_adjusted"
  | "seasonally_adjusted"
  | (string & {});
export type EconomicReleaseIndicatorTransformation =
  | "change"
  | "level"
  | "month_over_month"
  | "quarter_over_quarter"
  | "three_month_on_three_month"
  | "year_over_year"
  | (string & {});
export type EconomicReleaseIndicatorValueStatus =
  | "available"
  | "not_released"
  | "pending_capture"
  | "unavailable"
  | (string & {});
export type EconomicReleaseSchedulePrecision =
  | "date"
  | "deadline"
  | "estimated_range"
  | "exact"
  | "unknown"
  | (string & {});
export type EconomicReleaseScheduleTimeBasis =
  | "calendar"
  | "standard_time"
  | (string & {});
export type EconomicReleaseValueValueStatus =
  | "pending_capture"
  | "unavailable"
  | (string & {});
export type EconomicsListSeriesFamily =
  | "average-wages"
  | "business-confidence"
  | "consumer-confidence"
  | "current-account"
  | "employment"
  | "gdp-deflator"
  | "government-consumption"
  | "gross-fixed-capital-formation"
  | "harmonised-inflation"
  | "household-consumption"
  | "industrial-production"
  | "money-supply"
  | "producer-prices"
  | "property-prices"
  | "real-gdp"
  | "retail-sales"
  | (string & {});
export type EffectiveRateBasket = "broad" | "narrow" | (string & {});
export type EffectiveRateFrequency = "daily" | "monthly" | (string & {});
export type EffectiveRateType = "nominal" | "real" | (string & {});
export type EmploymentCalculatedItem =
  | "employment_change"
  | "employment_year_over_year"
  | (string & {});
export type EmploymentDefinitionEmploymentBasis =
  | "employed_persons"
  | "payroll_jobs"
  | (string & {});
export type EmploymentDefinitionSurveyBasis =
  | "administrative"
  | "establishment"
  | "household"
  | (string & {});
export type EmploymentDefinitionTimeBasis =
  | "period_average_stock"
  | "period_end_stock"
  | "reference_week_stock"
  | (string & {});
export type EmploymentSeriesUnit = "job" | "person" | (string & {});
export type EquitiesGetShortInterestHistoryDataset =
  | "fails_to_deliver"
  | "short_interest"
  | "short_volume"
  | (string & {});
export type EquitiesGetTechnicalsFunction =
  | "adx"
  | "atr"
  | "bbands"
  | "cci"
  | "dmi"
  | "ema"
  | "macd"
  | "rsi"
  | "sar"
  | "sma"
  | "stochastic"
  | "stochrsi"
  | "wma"
  | (string & {});
export type EquityDividendsFrequency =
  | "annual"
  | "irregular"
  | "monthly"
  | "quarterly"
  | "semiannual"
  | (string & {});
export type EquityEarningTime =
  | "after_close"
  | "before_open"
  | "during"
  | (string & {});
export type EquityMarketSession =
  | "closed"
  | "open"
  | "post"
  | "pre"
  | (string & {});
export type EquityProfileStatus = "active" | "delisted" | (string & {});
export type EquityShortHistoryDataset =
  | "fails_to_deliver"
  | "short_volume"
  | (string & {});
export type EquityShortHistorySource =
  | "FINRA Equity Short Interest"
  | "FINRA Reg SHO Daily Short Sale Volume"
  | "SEC Fails-to-Deliver Data"
  | (string & {});
export type EquityType =
  | "closed_end_fund"
  | "common_stock"
  | "depositary_receipt"
  | "other"
  | "preferred_stock"
  | "reit"
  | "right"
  | "unit"
  | "warrant"
  | (string & {});
export type ExchangeClosureDayType =
  | "early_close"
  | "full"
  | "late_open"
  | (string & {});
export type ExchangeClosureStatus = "confirmed" | "provisional" | (string & {});
export type ExchangeOpenState = "closed" | "open" | (string & {});
export type ExchangeSessionDaysItem =
  | "fri"
  | "mon"
  | "sat"
  | "sun"
  | "thu"
  | "tue"
  | "wed"
  | (string & {});
export type ExchangeSessionPhase =
  | "after_hours"
  | "pre_market"
  | "regular"
  | (string & {});
export type ExchangeStatusAnswerDayType =
  | "early_close"
  | "full"
  | "late_open"
  | "regular"
  | (string & {});
export type ExchangeStatusAnswerHolidayCalendar =
  | "not_published"
  | "published"
  | (string & {});
export type ExchangeStatusAnswerReason =
  | "after_close"
  | "before_open"
  | "holiday"
  | "lunch"
  | "weekend"
  | (string & {});
export type ExtremeObservation =
  | "any_release"
  | "any_trade"
  | "close"
  | (string & {});
export type FedProjectionVariable =
  | "core_pce_inflation"
  | "federal_funds_rate"
  | "pce_inflation"
  | "real_gdp_growth"
  | "unemployment_rate"
  | (string & {});
export type FinancialStatement =
  | "balance"
  | "cash_flow"
  | "income"
  | "other"
  | "per_share"
  | "shares"
  | (string & {});
export type FinancialsBasis = "consolidated" | "standalone" | (string & {});
export type FinancialsPeriod =
  | "annual"
  | "quarterly"
  | "semiannual"
  | "ttm"
  | (string & {});
export type FinancialsVersion = "first_reported" | "latest" | (string & {});
export type ForecastIndicator =
  | "current_account_gdp"
  | "gdp_growth"
  | "gdp_usd"
  | "government_balance_gdp"
  | "government_debt_gdp"
  | "inflation"
  | "inflation_end_of_period"
  | "unemployment"
  | (string & {});
export type FundDistributionKind = "capital_gain" | "income" | (string & {});
export type FundRegistrationCategoriesItem =
  | "fund_of_funds"
  | "index"
  | "interval"
  | "money_market"
  | "target_date"
  | (string & {});
export type FundType = "etf" | "mutual_fund" | (string & {});
export type GdpGrowthAnnualization =
  | "annualized"
  | "not_annualized"
  | (string & {});
export type GdpGrowthCalculatedItem =
  | "quarter_over_quarter"
  | "year_over_year"
  | "year_to_date"
  | (string & {});
export type GdpGrowthQuarterOverQuarterSeasonalAdjustment =
  | "calendar_adjusted"
  | "not_seasonally_adjusted"
  | "not_stated"
  | "seasonally_adjusted"
  | "trend"
  | (string & {});
export type GdpGrowthSeasonalAdjustment =
  | "calendar_adjusted"
  | "mixed"
  | "not_seasonally_adjusted"
  | "not_stated"
  | "seasonally_adjusted"
  | "trend"
  | (string & {});
export type GdpPriceBasis = "constant" | "current" | (string & {});
export type GdpSeasonalAdjustment =
  | "calendar_adjusted"
  | "not_seasonally_adjusted"
  | "seasonally_adjusted"
  | "trend"
  | (string & {});
export type GovernmentConsumptionHistoryPriceBasis =
  | "chain_linked"
  | "constant"
  | "current"
  | (string & {});
export type GovernmentDefinitionGovernmentScope =
  | "central_government"
  | "general_government"
  | (string & {});
export type GovernmentFinanceIndicator =
  | "government_balance_gdp"
  | "government_debt_gdp"
  | (string & {});
export type GovernmentFinanceKind = "actual" | "forecast" | (string & {});
export type HarmonisedDefinitionMeasure =
  | "level"
  | "year_over_year"
  | (string & {});
export type HarmonisedInflationSeriesUnit = "index" | "percent" | (string & {});
export type HijriOfficialSource =
  | "dar_al_ifta"
  | "diyanet"
  | "jakim"
  | "kemenag_isbat"
  | "kemenag_table"
  | "ruet_e_hilal"
  | "sa_supreme_court"
  | "umm_al_qura_civil"
  | (string & {});
export type HijriOfficialStatus =
  | "announced"
  | "calculated"
  | "published"
  | (string & {});
export type HinduEra = "shaka" | "vikram" | (string & {});
export type HinduMonthKey =
  | "ashadha"
  | "ashwina"
  | "bhadrapada"
  | "chaitra"
  | "jyeshtha"
  | "kartika"
  | "magha"
  | "margashirsha"
  | "pausha"
  | "phalguna"
  | "shravana"
  | "vaishakha"
  | (string & {});
export type HinduPaksha = "krishna" | "shukla" | (string & {});
export type HinduScheme = "amanta" | "purnimanta" | (string & {});
export type HolidayScope =
  | "bank"
  | "central_government"
  | "collective_leave"
  | "federal_government"
  | "national_public"
  | "private_sector"
  | "public_sector"
  | "regional_public"
  | (string & {});
export type HouseholdConsumptionHistoryHouseholdScope =
  | "households_and_npish"
  | "households_only"
  | (string & {});
export type HsCodeDetailEdition =
  | "2007"
  | "2012"
  | "2017"
  | "2022"
  | (string & {});
export type IndicatorUnit =
  | "balance"
  | "currency"
  | "index"
  | "percent"
  | "ratio"
  | "thousands"
  | (string & {});
export type IndustrialDefinitionIndustryScope =
  | "manufacturing"
  | "other_official"
  | "total_industry"
  | (string & {});
export type InflationCalculatedItem =
  | "month_over_month"
  | "quarter_over_quarter"
  | "year_over_year"
  | "year_to_date"
  | (string & {});
export type InflationExpectationKind =
  | "breakeven"
  | "forward"
  | "survey"
  | (string & {});
export type InflationExpectationMeasure =
  | "breakeven_10y"
  | "breakeven_5y"
  | "forward_5y5y"
  | "survey_1y"
  | "survey_3y"
  | "survey_5y"
  | (string & {});
export type Language = "en" | "original" | (string & {});
export type ListedSecurityType =
  | "closed_end_fund"
  | "common_stock"
  | "depositary_receipt"
  | "etf"
  | "other"
  | "preferred_stock"
  | "reit"
  | "right"
  | "unit"
  | "warrant"
  | (string & {});
export type MarketBarInterval =
  | "15m"
  | "1d"
  | "1h"
  | "1m"
  | "1mo"
  | "1w"
  | "5m"
  | (string & {});
export type MarketPriceErrorCode =
  | "not_covered"
  | "not_found"
  | "upstream_busy"
  | (string & {});
export type MarketSession =
  | "interbank_closed"
  | "open"
  | "weekend"
  | (string & {});
export type MoversDirection = "active" | "gainers" | "losers" | (string & {});
export type PalmoilFrequency =
  | "daily"
  | "fortnightly"
  | "irregular"
  | "monthly"
  | "weekly"
  | (string & {});
export type PalmoilPeriodType = "effective" | "observation" | (string & {});
export type PalmoilPriceType =
  | "government_reference"
  | "market_average"
  | "official_purchase_schedule"
  | (string & {});
export type PalmoilProduct = "cpo" | "ffb" | (string & {});
export type PalmoilScalarPriceType =
  | "government_reference"
  | "market_average"
  | (string & {});
export type PalmoilScalarSeriesStatus =
  | "active"
  | "discontinued"
  | (string & {});
export type PalmoilScalarUnit =
  | "metric_ton"
  | "one_percent_oer"
  | (string & {});
export type PhysicalCategory =
  | "emissions"
  | "energy"
  | "fertilizers"
  | "forestry"
  | "grains"
  | "livestock-dairy"
  | "metals"
  | "oils-oilseeds"
  | "softs"
  | (string & {});
export type PhysicalFrequency =
  | "annual"
  | "daily"
  | "intraday"
  | "irregular"
  | "monthly"
  | "quarterly"
  | "semiannual"
  | "three_times_monthly"
  | "twice_monthly"
  | "weekly"
  | (string & {});
export type PhysicalPriceType =
  | "auction_clearing"
  | "export_unit_value"
  | "farmgate_average"
  | "government_reference"
  | "import_unit_value"
  | "international_benchmark"
  | "market_average"
  | "official_buy"
  | "official_reference_rate"
  | "official_sell"
  | "regulated_average"
  | "retail_average"
  | "retail_buy"
  | "retail_sell"
  | "wholesale_average"
  | (string & {});
export type PointPolicyRateQualifier = "around" | "exact" | (string & {});
export type PositionsHistoryReport =
  | "disaggregated"
  | "financial"
  | "legacy"
  | (string & {});
export type PredictionAccuracyLeadLead = "1d" | "1h" | "7d" | (string & {});
export type PredictionAccuracyLeadReason =
  | "shape_not_measured"
  | "too_few_events"
  | (string & {});
export type PredictionAccuracyMeasure =
  | "favourite_won"
  | "median_error"
  | (string & {});
export type PredictionEventStatus =
  | "closed"
  | "settled"
  | "trading"
  | "upcoming"
  | "void"
  | (string & {});
export type PredictionShape =
  | "binary"
  | "categorical"
  | "extreme"
  | "scalar"
  | "set"
  | "timing"
  | (string & {});
export type PredictionVenueSettlement = "settled" | "void" | (string & {});
export type PredictionWebhookStatus =
  | "closed"
  | "settled"
  | "void"
  | (string & {});
export type ProducerArrangement =
  | "purchase_agreement"
  | "supported_scheme"
  | (string & {});
export type ProducerPricesDefinitionMarket =
  | "domestic"
  | "non_domestic"
  | "total"
  | (string & {});
export type PropertyDefinitionMeasure =
  | "level"
  | "quarter_over_quarter"
  | "year_over_year"
  | (string & {});
export type PropertyDefinitionPropertyType =
  | "commercial"
  | "residential"
  | (string & {});
export type RateCoverageStatus =
  | "covered"
  | "follows"
  | "no_policy_rate"
  | "not_covered"
  | (string & {});
export type RateDecisionAction = "cut" | "hike" | "hold" | (string & {});
export type RateDecisionDateBasis =
  | "decision"
  | "effective"
  | "read"
  | (string & {});
export type RateDecisionDecisionBasis =
  | "alignment_notice"
  | "committee"
  | "fixing"
  | "formula"
  | "governor"
  | (string & {});
export type RateDecisionEvidenceKind =
  | "formula_notice"
  | "own_table"
  | "report"
  | "statement"
  | "table"
  | (string & {});
export type RateDecisionSourceTier =
  | "international"
  | "official"
  | "own"
  | (string & {});
export type RateDecisionVotesStatus =
  | "consensus"
  | "not_applicable"
  | "not_published"
  | "pending_minutes"
  | "split"
  | "unanimous"
  | "unknown"
  | (string & {});
export type RealGdpDefinitionPriceBasis =
  | "chain_linked"
  | "constant"
  | (string & {});
export type ReferenceRateRate =
  | "aonia"
  | "corra"
  | "effr"
  | "estr"
  | "ocr"
  | "rba_cash_rate"
  | "saron"
  | "sofr"
  | "sofr_180d"
  | "sofr_30d"
  | "sofr_90d"
  | "sonia"
  | "tonar"
  | (string & {});
export type RegistrationClass =
  | "ipo"
  | "other"
  | "resale"
  | "shell"
  | "spac"
  | (string & {});
export type RegistrationOfferedAs = "ads" | "shares" | "units" | (string & {});
export type RegistrationOfferingStatus =
  | "amended"
  | "filed"
  | "priced"
  | "withdrawn"
  | (string & {});
export type Registry =
  | "aut"
  | "bel"
  | "cyp"
  | "cze"
  | "dnk"
  | "esp"
  | "est"
  | "fin"
  | "fra"
  | "gbr"
  | "grc"
  | "hrv"
  | "hun"
  | "isl"
  | "ita"
  | "jpn"
  | "kor"
  | "ltu"
  | "lux"
  | "lva"
  | "mlt"
  | "nld"
  | "nor"
  | "pol"
  | "prt"
  | "rou"
  | "svk"
  | "svn"
  | "swe"
  | "twn"
  | "usa"
  | (string & {});
export type ReleaseStage =
  | "advance"
  | "final"
  | "first"
  | "flash"
  | "preliminary"
  | "second"
  | "third"
  | (string & {});
export type ReleaseStatus =
  | "cancelled"
  | "published"
  | "scheduled"
  | (string & {});
export type ReleaseTopic =
  | "balance_of_payments"
  | "business_confidence"
  | "construction"
  | "consumer_confidence"
  | "consumer_prices"
  | "employment"
  | "energy"
  | "gdp"
  | "home_sales"
  | "house_prices"
  | "household_spending"
  | "housing_construction"
  | "import_export_prices"
  | "industrial_production"
  | "investment"
  | "jobless_claims"
  | "labour_force"
  | "manufacturing"
  | "merchandise_trade"
  | "money_credit"
  | "other"
  | "policy_communication"
  | "policy_minutes"
  | "policy_rate"
  | "producer_prices"
  | "public_finance"
  | "retail_sales"
  | "services"
  | "tourism"
  | "wages"
  | "wholesale_trade"
  | (string & {});
export type ResolutionKind =
  | "occurrence"
  | "price_fix"
  | "price_window"
  | "release"
  | (string & {});
export type ResourceObservationStatus =
  | "break_in_series"
  | "break_in_series_and_definition_differs"
  | "definition_differs"
  | "estimated"
  | "provisional"
  | (string & {});
export type ResourceUnit =
  | "currency"
  | "currency_per_hour"
  | "currency_per_month"
  | "currency_per_week"
  | "currency_per_year"
  | "index"
  | "job"
  | "percent"
  | "person"
  | (string & {});
export type RetailDefinitionSalesBasis = "value" | "volume" | (string & {});
export type RetailSeriesUnit = "currency" | "index" | (string & {});
export type SanctionsMatchDataset =
  | "default"
  | "eu_fsf"
  | "gb_fcdo_sanctions"
  | "sanctions"
  | "un_sc_sanctions"
  | "us_ofac_cons"
  | "us_ofac_sdn"
  | (string & {});
export type SanctionsSearchSchema =
  | "Airplane"
  | "Company"
  | "LegalEntity"
  | "Organization"
  | "Person"
  | "Thing"
  | "Vehicle"
  | "Vessel"
  | (string & {});
export type ScalarEventAbove = "median" | "p10" | "p90" | (string & {});
export type ScreenBasisInfoBasis =
  | "annual"
  | "quarterly"
  | "ttm"
  | (string & {});
export type ScreenFilterFieldOperatorsItem =
  | "eq"
  | "gt"
  | "gte"
  | "in"
  | "lt"
  | "lte"
  | "ne"
  | (string & {});
export type ScreenFilterFieldType =
  | "amount"
  | "date"
  | "days"
  | "integer"
  | "per_share"
  | "percent"
  | "ratio"
  | "shares"
  | "text"
  | "usd"
  | (string & {});
export type ScreenInputOrder = "asc" | "desc" | (string & {});
export type SecurityType =
  | "adr"
  | "common"
  | "other"
  | "preferred"
  | (string & {});
export type SegmentValueAxis =
  | "geography"
  | "product"
  | "segment"
  | (string & {});
export type SegmentValueMeasure =
  | "assets"
  | "capex"
  | "depreciation"
  | "goodwill"
  | "long_lived_assets"
  | "operating_income"
  | "revenue"
  | (string & {});
export type SettlementStatus =
  | "disputed"
  | "pending"
  | "settled"
  | "void"
  | (string & {});
export type TimingStepKind = "date" | "meeting" | (string & {});
export type TopicGroup =
  | "central_banks"
  | "energy"
  | "fx"
  | "global_activity"
  | "global_prices"
  | "metals"
  | "rates"
  | "us_activity"
  | "us_jobs"
  | "us_prices"
  | (string & {});
export type TradeChangePreviousReleaseStatus =
  | "final"
  | "preliminary"
  | "revised"
  | (string & {});
export type TradeCoverageRowAnswersWith =
  | "own"
  | "partner_reported"
  | "third_party"
  | (string & {});
export type TradeCoverageRowPartnerCoverage = "all" | "top_n" | (string & {});
export type TradeCoverageRowPartnersTier =
  | "own"
  | "partner_reported"
  | (string & {});
export type TradeFlowRowFlow = "export" | "import" | (string & {});
export type TradeFlowRowPartnerKind =
  | "country"
  | "group"
  | "unallocated"
  | (string & {});
export type TradeFlowRowPeriodType = "month" | "year_to_date" | (string & {});
export type TradeFlowRowUnallocatedReason =
  | "confidential"
  | "free_zone"
  | "not_specified"
  | "other"
  | "rest"
  | "stores_bunkers"
  | (string & {});
export type TradePartnersCoverage = "full" | "partial" | (string & {});
export type TradePartnersEditionBasis =
  | "as_published"
  | "inferred_from_year"
  | (string & {});
export type TraderPositionsCategory =
  | "asset_manager"
  | "commercial"
  | "dealer"
  | "leveraged_funds"
  | "managed_money"
  | "non_commercial"
  | "non_reportable"
  | "other_reportable"
  | "producer_merchant"
  | "swap_dealer"
  | "total_reportable"
  | (string & {});
export type TreasuryAuctionType =
  | "bill"
  | "bond"
  | "cmb"
  | "frn"
  | "note"
  | "tips"
  | (string & {});
export type Venue = "kalshi" | "polymarket" | (string & {});
export type VenueDifference =
  | "outcome_set"
  | "rules"
  | "source"
  | "timing"
  | (string & {});
export type VenueExclusionReason =
  | "outcome_set"
  | "rules"
  | "source"
  | "stale"
  | "thin"
  | "timing"
  | (string & {});
export type WebhookDeliveryState =
  | "cancelled"
  | "failed"
  | "leased"
  | "pending"
  | "succeeded"
  | (string & {});
export type WebhookDisabledReason = "customer" | "plan_limit" | (string & {});
export type WebhookEventType =
  | "dataset.published"
  | "dataset.revised"
  | "filing.published"
  | "holiday.calendar.revised"
  | "prediction.event.closed"
  | "prediction.event.settled"
  | "prediction.event.voided"
  | "rate_decision.published"
  | "release.cancelled"
  | "release.rescheduled"
  | "release.scheduled"
  | "release.updated"
  | "webhook.test"
  | "yield_curve.published"
  | "yield_curve.revised"
  | (string & {});
export type WebhookFamily =
  | "activity"
  | "filings"
  | "gdp"
  | "holidays"
  | "housing"
  | "labour"
  | "money"
  | "policy_rate"
  | "predictions"
  | "prices"
  | "public_finance"
  | "survey"
  | "trade"
  | "yield_curve"
  | (string & {});
export type WebhookTestStatus =
  | "disabled"
  | "queued"
  | "rate_limited"
  | (string & {});
export type YieldCurveType =
  | "constant_maturity_benchmark"
  | "constant_maturity_ytm"
  | "nominal_par"
  | "nominal_zero_coupon"
  | "real_par"
  | "spot_svensson"
  | "spot_svensson_aaa"
  | "spot_svensson_all_issuers"
  | "treasury_bill"
  | "zero_coupon"
  | (string & {});
export type YouthUnemploymentCalculatedItem =
  | "change_on_period"
  | "change_on_year"
  | (string & {});
export interface AgencyRating {
  /** The outlook the release gives (Stable, Positive, Negative, Developing); null when it gives none. */
  outlook?: string;
  /** The day of the rating action, from the release. */
  rated_on: string;
  /** The rating on the agency's own scale: S&P and Fitch 'BBB-', Moody's 'Baa3'. */
  rating: string;
  /** The agency's own release that announces the rating. */
  source_url: string;
}
export interface AgencyRatings {
  /** Fitch Ratings. */
  fitch?: AgencyRating;
  /** Moody's Ratings. */
  moodys?: AgencyRating;
  /** S&P Global Ratings. */
  sp?: AgencyRating;
}
export interface AgentSignupAccepted {
  /** A working key on a pending account. Keep it secret; it is shown once. */
  api_key: string;
  /** When the pending key stops working if not verified. */
  expires_at: string;
  /** The same text for every request. */
  message: string;
  /** Always pending until the code is verified. */
  status: string;
  /** The one-off trial credit in micro-dollars (1,000,000 = $1). */
  trial_credit_micro: number;
  /** Where to send the code the user reads back. */
  verify_path: string;
  readonly meta: ResponseMeta;
}
export interface AgentSignupBlockRequest {
  /** The token in the This wasn't me link of the code email. */
  token: string;
}
export interface AgentSignupBlocked {
  message: string;
  status: string;
  readonly meta: ResponseMeta;
}
export interface AgentSignupNextStep {
  /** A full request that answers 200 with this key. */
  call: string;
  /** The data, in a few words. */
  what: string;
}
export interface AgentSignupRequest {
  /** What the agent calls itself: 1 to 80 letters, digits, spaces and _ - / ( ), with a dot only between two digits (a version number). Shown to the human in the code email as the name given by the requester. */
  agent_name: string;
  /** The tool the agent runs in, such as a code editor or a coding agent. Optional. */
  client?: string;
  /** The human's email address. Narwhal emails a 6-digit code to it. */
  email: string;
}
export interface AgentSignupStatus {
  /** Wrong codes left before the code is locked. Present while pending. */
  attempts_left?: number;
  /** When the emailed code stops working. Present while pending. */
  code_expires_at?: string;
  /** When the key stops working if not verified. Present while pending. */
  expires_at?: string;
  /** The same data calls verify returned. Present once claimed. */
  next?: Array<AgentSignupNextStep>;
  state: AgentSignupState;
  /** Trial credit left, in micro-dollars. Present while pending. */
  trial_credit_left_micro?: number;
  /** When the user verified. Present once claimed. */
  verified_at?: string;
  readonly meta: ResponseMeta;
}
export interface AgentSignupVerified {
  message: string;
  /** Data calls to try first, each a working request with this key. */
  next: Array<AgentSignupNextStep>;
  status: string;
  readonly meta: ResponseMeta;
}
export interface AgentSignupVerifyRequest {
  /** The 6-digit code from the email Narwhal sent to the user. */
  code: string;
}
export interface AsReportedConcept {
  concept: string;
  label?: string;
  /** The standard items this concept feeds, named as in `financials` (`revenue` and `net_sales` for `RevenueFromContractWithCustomerExcludingAssessedTax`; DART's `OperatingIncomeLoss` feeds the item its IFRS concept feeds). Always present: `[]` for a concept no standard item reads, which is most of them. It lists the items whose mapping reads the concept, not the ones that took their figure from it in a given period. */
  standard_items: Array<string>;
  taxonomy: string;
  unit: string;
  values: Array<AsReportedValue>;
}
export interface AsReportedPage {
  concepts: Array<AsReportedConcept>;
  readonly meta: ResponseMeta;
}
export interface AsReportedValue {
  end: string;
  start?: string;
  value: Decimal;
}
export interface AverageWagesHistory {
  country: string;
  currency?: string;
  /** Pass as cursor to read the next page. Always sent; null on the last page. */
  next_cursor?: string;
  observations: Array<AverageWagesObservation>;
  series_id: string;
  /** Who published the figure. `publisher` is Eurostat for the 26 EU members read from Eurostat, the OECD for the 17 other countries with an annual figure, and the International Labour Organization for Argentina, Brazil, India, Indonesia and Vietnam, whose monthly survey figure is a different measure; `distributor` is the body Narwhal reads it from. One source per series, for its whole history. */
  source: SeriesSource;
  unit: AverageWagesHistoryUnit;
  readonly meta: ResponseMeta;
}
export interface AverageWagesLatest {
  /** The change fields Narwhal calculated from the figures of the series. Left out when every change is `null`. */
  calculated?: Array<AverageWagesLatestCalculatedItem>;
  country: string;
  currency?: string;
  period: string;
  /** `preliminary` when the publisher marks the figure provisional. Left out otherwise. */
  release_status?: string;
  released_on?: string;
  series_id: string;
  /** Who published the figure. `publisher` is Eurostat for the 26 EU members read from Eurostat, the OECD for the 17 other countries with an annual figure, and the International Labour Organization for Argentina, Brazil, India, Indonesia and Vietnam, whose monthly survey figure is a different measure; `distributor` is the body Narwhal reads it from. One source per series, for its whole history. */
  source: SeriesSource;
  status?: AverageWagesLatestStatus;
  unit: AverageWagesHistoryUnit;
  value: Decimal;
  /** Percent change from the same period a year earlier. Calculated by Narwhal from the figures of the series and rounded to one decimal, so it can differ slightly from a publisher's own figure. `null` when the earlier period is not in the series, a period between the two is missing, or the series breaks between them. */
  year_over_year?: Decimal;
  readonly meta: ResponseMeta;
}
export interface AverageWagesObservation {
  /** The change fields Narwhal calculated from the figures of the series. Left out when every change is `null`. */
  calculated?: Array<AverageWagesLatestCalculatedItem>;
  period: string;
  /** `preliminary` when the publisher marks the figure provisional. Left out otherwise. */
  release_status?: string;
  status?: AverageWagesLatestStatus;
  value: Decimal;
  /** Percent change from the same period a year earlier. Calculated by Narwhal from the figures of the series and rounded to one decimal, so it can differ slightly from a publisher's own figure. `null` when the earlier period is not in the series, a period between the two is missing, or the series breaks between them. */
  year_over_year?: Decimal;
}
export interface BarIndicator {
  /** Average directional index, 0 to 100. */
  adx?: Decimal;
  /** Average true range, in the price's currency. */
  atr?: Decimal;
  /** Commodity channel index. */
  cci?: Decimal;
  /** Stochastic %D, the average of slow %K, 0 to 100. */
  d_values?: Decimal;
  /** `macd` minus `signal`. */
  divergence?: Decimal;
  /** Directional movement index (DX), 0 to 100. */
  dmi?: Decimal;
  /** Exponential moving average of the close. */
  ema?: Decimal;
  /** Stochastic RSI %D, the average of %K, 0 to 100. */
  fastdline?: Decimal;
  /** Stochastic RSI %K, 0 to 100. */
  fastkline?: Decimal;
  /** Stochastic slow %K, 0 to 100. */
  k_values?: Decimal;
  /** Lower Bollinger band: middle - 2 standard deviations. */
  lband?: Decimal;
  /** Fast EMA minus slow EMA of the close. */
  macd?: Decimal;
  /** Middle Bollinger band: simple average of the close. */
  mband?: Decimal;
  /** Relative strength index, 0 to 100. */
  rsi?: Decimal;
  /** Parabolic stop and reverse, in the price's currency. */
  sar?: Decimal;
  /** EMA of the `macd` line. */
  signal?: Decimal;
  /** Simple moving average of the close. */
  sma?: Decimal;
  /** Upper Bollinger band: middle + 2 standard deviations. */
  uband?: Decimal;
  /** Linearly weighted moving average of the close. */
  wma?: Decimal;
}
export interface BarIndicatorParameters {
  /** The `sar` acceleration factor used. */
  acceleration?: string;
  /** The `stochrsi` %D average used. */
  fast_dperiod?: number;
  /** The `stochastic` fast %K window used. */
  fast_kperiod?: number;
  /** The `macd` fast period used. */
  fast_period?: number;
  function: EquitiesGetTechnicalsFunction;
  /** The `sar` largest acceleration factor used. */
  maximum?: string;
  /** The formula and the seed of each function. */
  methodology_url?: string;
  /** The `period` used. For the single-period functions. */
  period?: number;
  /** The `macd` signal period used. */
  signal_period?: number;
  /** The `stochastic` %D average used. */
  slow_dperiod?: number;
  /** The `stochastic` slow %K average used. */
  slow_kperiod?: number;
  /** The `macd` slow period used. */
  slow_period?: number;
}
export interface BinaryEvent {
  /** When the venues were last checked. */
  as_of?: string;
  /** The crude oil benchmark: wti, brent, urals or dubai. Sent on crude oil only; a crude oil row without it is crude oil as a whole. */
  benchmark?: CommodityBenchmark;
  closes_at?: string;
  /** Stable key for the commodity, the same on spot, futures, predictions and physical prices, for example gold or crude-oil. Use it to join them. Sent only when the market is on a commodity price. */
  commodity_key?: string;
  event_id: string;
  /** Sent only when not Yes and No. */
  labels?: BinaryLabels;
  /** Currency the price is in, when `unit` combines it with the unit, for example USD for usd_per_barrel. */
  price_currency?: string;
  probability?: string;
  question: string;
  quotes: Array<Quote>;
  /** Economic calendar release this market resolves on, only when Narwhal publishes that release. */
  release_id?: string;
  resolution: string;
  resolves_at?: string;
  /** Narwhal endpoint that publishes the official value; not part of this API. */
  resolves_with?: string;
  /** The venues' results with each market's outcome, on settled and void events as soon as the venues report them. */
  result?: PredictionResult;
  /** Sent on upcoming, trading and closed events. On upcoming and trading events, true after more than 3 minutes without a venue check or when the stored snapshot was already stale. On those events, no probabilities are sent after more than 30 minutes without a venue check, if no check time is recorded, or if the stored snapshot had no live quotes. In that case, every `quotes` list is empty and every venue is excluded. The exclusion reason is stale unless the venue already has another reason. A closed event also sends no probabilities if it had no live quotes when it closed. Closed events are stale only when their stored snapshot was already stale; elapsed time never makes them stale. Do not trade on stale events. Absent on settled and void events. */
  stale?: boolean;
  status: PredictionEventStatus;
  topic_id: string;
  /** Combined unit text such as usd_per_barrel. */
  unit?: string;
  /** Canonical lowercase name of the unit, the same on every surface that uses it, for example barrel, troy_ounce, mmbtu or tonne. `unit` keeps the source's wording. */
  unit_key?: string;
  venues: Array<PredictionVenue>;
  readonly meta: ResponseMeta;
}
export interface BinaryLabels {
  no: string;
  yes: string;
}
export interface BusinessAddress {
  /** City. */
  city?: string;
  /** Postal code. */
  postal_code?: string;
  /** US state code, or the country of an address outside the United States. */
  state_or_country?: string;
  /** First street line. */
  street?: string;
  /** Second street line. */
  street2?: string;
}
export interface BusinessConfidenceHistory {
  country: string;
  currency?: string;
  /** The value at which positive and negative answers are equal (0 for a balance, 50 for a diffusion index). */
  neutral_value?: Decimal;
  /** Pass as cursor to read the next page. Always sent; null on the last page. */
  next_cursor?: string;
  observations: Array<SignedDepthObservation>;
  /** Who the survey asks. */
  population_scope: string;
  seasonal_adjustment: BusinessConfidenceHistorySeasonalAdjustment;
  series_id: string;
  /** Who published the balance. `publisher` is the body whose survey it is; `distributor` is the body Narwhal reads it from. One source per series, for its whole history. */
  source: SeriesSource;
  /** `net_balance` is positive answers minus negative answers, in percentage points. `diffusion_index` is a weighted average of scored answers on a 0 to 100 scale with no base period. */
  statistic: BusinessConfidenceHistoryStatistic;
  /** The survey and indicator the figure is. */
  survey_id: string;
  unit: AverageWagesHistoryUnit;
  readonly meta: ResponseMeta;
}
export interface BusinessConfidenceLatest {
  country: string;
  currency?: string;
  /** The value at which positive and negative answers are equal (0 for a balance, 50 for a diffusion index). */
  neutral_value?: Decimal;
  period: string;
  /** Who the survey asks. */
  population_scope: string;
  /** `preliminary` when the publisher marks the figure provisional. Left out otherwise. */
  release_status?: string;
  released_on?: string;
  seasonal_adjustment: BusinessConfidenceHistorySeasonalAdjustment;
  series_id: string;
  /** Who published the balance. `publisher` is the body whose survey it is; `distributor` is the body Narwhal reads it from. One source per series, for its whole history. */
  source: SeriesSource;
  /** `net_balance` is positive answers minus negative answers, in percentage points. `diffusion_index` is a weighted average of scored answers on a 0 to 100 scale with no base period. */
  statistic: BusinessConfidenceHistoryStatistic;
  status?: AverageWagesLatestStatus;
  /** The survey and indicator the figure is. */
  survey_id: string;
  unit: AverageWagesHistoryUnit;
  value: Decimal;
  readonly meta: ResponseMeta;
}
export interface BusinessConfidenceSeries {
  readonly kind: "BusinessConfidenceSeries";
  country: string;
  currency?: string;
  definition: ConfidenceDefinition;
  family: string;
  first_period?: string;
  frequency: string;
  /** Present and true only for the series served when no series_id is given. */
  is_default?: boolean;
  last_period?: string;
  name: string;
  series_id: string;
  unit: BusinessConfidenceSeriesUnit;
}
export interface BusinessDays {
  add?: number;
  business_days?: number;
  country: string;
  date?: string;
  from: string;
  source: string;
  to?: string;
  readonly meta: ResponseMeta;
}
export interface CalculatorIndex {
  /** The base the index is 100 (or its base value) at. */
  index_base: string;
  period: string;
  value: Decimal;
}
export interface CalculatorSource {
  distributor: string;
  publisher: string;
}
export interface CalendarCoverage {
  scope: HolidayScope;
  subdivision_codes?: Array<string>;
}
export interface CalendarHoliday {
  date: string;
  /** `official`: from the government's published list. `calculated`: worked out from the holiday's calendar rule before that list is published; a date that depends on a moon sighting can move by a day. Replacement and bridge days are only in official lists. */
  date_status?: CalendarHolidayDateStatus;
  holiday_key: string;
  local_name?: string;
  name: string;
  observed?: boolean;
  scope: HolidayScope;
  subdivision_codes?: Array<string>;
}
export interface CalendarHolidays {
  country: string;
  coverage: Array<CalendarCoverage>;
  holidays: Array<CalendarHoliday>;
  readonly meta: ResponseMeta;
}
export interface CalendarHolidaysOnDate {
  country: string;
  coverage: Array<CalendarCoverage>;
  holidays: Array<CalendarHoliday>;
  readonly meta: ResponseMeta;
}
export interface CalendarNextHoliday {
  country: string;
  coverage: Array<CalendarCoverage>;
  holiday?: CalendarHoliday;
  readonly meta: ResponseMeta;
}
export interface CalendarSource {
  /** `indicative` for the third-party calendar; absent for a publisher. */
  date_basis?: string;
  /** True when the newest finished attempt to read this source failed. */
  last_attempt_failed: boolean;
  /** When Narwhal last read this source successfully, in UTC; null when no read is recorded. A read that found nothing changed counts. A failed read does not. A publisher with more than one calendar shows the oldest time among them. */
  last_checked_at?: string;
  /** The publisher's name; null for the third-party calendar, which is not named. */
  publisher?: string;
}
export interface CalendarSubscriptionCreated {
  expires_at: string;
  subscription_id: string;
  url: string;
  readonly meta: ResponseMeta;
}
export interface CalendarSubscriptionInput {
  countries: Array<string>;
  end_date: string;
  families?: Array<EconomicFamily>;
  include_holidays?: boolean;
  include_releases?: boolean;
  scope?: string;
  start_date: string;
}
export interface CapitalFlow {
  country: string;
  /** When Narwhal read the World Bank. */
  fetched_at: string;
  indicator: CapitalFlowIndicator;
  licence_url: string;
  /** The same series in the catalogue routes. */
  series_id: string;
  /** The attribution the World Bank's licence asks for. */
  source: string;
  /** The day the World Bank says it last updated the data. */
  source_updated?: string;
  /** True when the World Bank could not be reached and the last copy is served, which is not charged. */
  stale: boolean;
  unit: string;
  /** US dollars at current prices, as the World Bank gives it. Investment can be negative. */
  value: Decimal;
  year: number;
  readonly meta: ResponseMeta;
}
export interface CapitalFlowHistory {
  country: string;
  /** When Narwhal read the World Bank. */
  fetched_at: string;
  indicator: CapitalFlowIndicator;
  licence_url: string;
  observations: Array<CapitalFlowValue>;
  /** The same series in the catalogue routes. */
  series_id: string;
  /** The attribution the World Bank's licence asks for. */
  source: string;
  /** The day the World Bank says it last updated the data. */
  source_updated?: string;
  /** True when the World Bank could not be reached and the last copy is served, which is not charged. */
  stale: boolean;
  unit: string;
  readonly meta: ResponseMeta;
}
export interface CapitalFlowValue {
  /** US dollars at current prices, as the World Bank gives it. Investment can be negative. */
  value: Decimal;
  year: number;
}
export interface CatalogueBulkLatest {
  /** Selected ids the source does not know or that have no observation; [] if none. */
  missing: Array<string>;
  observations: Array<CatalogueLatest>;
  readonly meta: ResponseMeta;
}
export interface CatalogueEntry {
  country?: string;
  first_period?: string;
  frequency?: CatalogueLatestFrequency;
  id?: string;
  id_template?: string;
  last_period?: string;
  source: string;
  title: string;
  unit_label?: string;
}
export interface CatalogueHistory {
  attribution: string;
  base_period?: string;
  country?: string;
  /** Present only when the source states the currency. */
  currency?: string;
  /** When Narwhal read the source; a live series has no revision history. */
  fetched_at: string;
  frequency: CatalogueLatestFrequency;
  id: string;
  licence_url: string;
  /** Pass as cursor to read the next page. Always sent; null on the last page. */
  next_cursor?: string;
  observations: Array<ResourceObservation>;
  /** The source's multiplier text (such as thousands); never applied to values. */
  scale?: string;
  seasonal_adjustment: CatalogueLatestSeasonalAdjustment;
  /** True when the source could not be reached and the last copy is served. */
  stale?: boolean;
  title: string;
  unit: string;
  /** The unit in the source's own words; a series with none is not served. */
  unit_label: string;
  readonly meta: ResponseMeta;
}
export interface CatalogueLatest {
  attribution: string;
  base_period?: string;
  country?: string;
  /** Present only when the source states the currency. */
  currency?: string;
  /** When Narwhal read the source; a live series has no revision history. */
  fetched_at: string;
  /** When Narwhal first stored this value (version=first_reported only). Periods released before Narwhal began capturing show the first capture, not the agency's original release. */
  first_reported_at?: string;
  frequency: CatalogueLatestFrequency;
  id: string;
  licence_url: string;
  period: string;
  released_on?: string;
  /** The source's multiplier text (such as thousands); never applied to values. */
  scale?: string;
  seasonal_adjustment: CatalogueLatestSeasonalAdjustment;
  /** True when the source could not be reached and the last copy is served. */
  stale?: boolean;
  status?: ResourceObservationStatus;
  title: string;
  unit: string;
  /** The unit in the source's own words; a series with none is not served. */
  unit_label: string;
  value: Decimal;
}
export interface CatalogueSearchPage {
  /** Pass as cursor to read the next page. Always sent; null on the last page. */
  next_cursor?: string;
  results: Array<CatalogueEntry>;
  readonly meta: ResponseMeta;
}
export interface CatalogueSeries {
  attribution: string;
  base_period?: string;
  country?: string;
  /** Present only when the source states the currency. */
  currency?: string;
  /** When Narwhal read the source; a live series has no revision history. */
  fetched_at: string;
  first_period: string;
  frequency: CatalogueLatestFrequency;
  id: string;
  last_period: string;
  licence_url: string;
  /** The source's multiplier text (such as thousands); never applied to values. */
  scale?: string;
  seasonal_adjustment: CatalogueLatestSeasonalAdjustment;
  /** True when the source could not be reached and the last copy is served. */
  stale?: boolean;
  title: string;
  unit: string;
  /** The unit in the source's own words; a series with none is not served. */
  unit_label: string;
  readonly meta: ResponseMeta;
}
export interface CentralBankBalanceSheet {
  country: string;
  currency: string;
  period: string;
  released_on: string;
  scale: CentralBankBalanceSheetScale;
  value: Decimal;
  readonly meta: ResponseMeta;
}
export interface CentralBankMeeting {
  /** Last day of the meeting, the day the decision is announced. */
  ends_on: string;
  /** `scheduled` when the date is on the bank's calendar for the year. */
  kind: CentralBankMeetingKind;
  /** First day of a multi-day meeting, when the bank's page gives it. */
  starts_on?: string;
}
export interface CentralBankReserves {
  country: string;
  currency: string;
  period: string;
  released_on: string;
  scale: CentralBankBalanceSheetScale;
  value: Decimal;
  readonly meta: ResponseMeta;
}
export interface CommodityBar {
  close: Decimal;
  high?: Decimal;
  low?: Decimal;
  open?: Decimal;
  timestamp: string;
}
export interface CommodityBars {
  bars: Array<CommodityBar>;
  /** The crude oil benchmark: wti, brent, urals or dubai. Sent on crude oil only; a crude oil row without it is crude oil as a whole. */
  benchmark?: CommodityBenchmark;
  /** Stable key for the commodity, the same on spot, futures, predictions and physical prices, for example gold or crude-oil. Use it to join them. */
  commodity_key: string;
  currency: string;
  /** Never sent: bars are live for every account. */
  end?: string;
  /** Pass as cursor to read the next page. Always sent; null on the last page. */
  next_cursor?: string;
  /** Never sent: every account gets the full history. */
  start?: string;
  symbol: string;
  unit: CommodityUnit;
  /** Canonical lowercase name of the unit, the same on every surface that uses it, for example barrel, troy_ounce, mmbtu or tonne. `unit` keeps the source's wording. */
  unit_key: string;
  readonly meta: ResponseMeta;
}
export interface CommodityOilPalmFfbAgePrice {
  price: Decimal;
  tree_age_max_years: number;
  tree_age_min_years: number;
}
export interface CommoditySpot {
  /** The crude oil benchmark: wti, brent, urals or dubai. Sent on crude oil only; a crude oil row without it is crude oil as a whole. */
  benchmark?: CommodityBenchmark;
  /** Stable key for the commodity, the same on spot, futures, predictions and physical prices, for example gold or crude-oil. Use it to join them. */
  commodity_key: string;
  currency: string;
  price: Decimal;
  stale: boolean;
  symbol: string;
  timestamp: string;
  unit: CommodityUnit;
  /** Canonical lowercase name of the unit, the same on every surface that uses it, for example barrel, troy_ounce, mmbtu or tonne. `unit` keeps the source's wording. */
  unit_key: string;
  readonly meta: ResponseMeta;
}
export interface CompanyFund {
  amendment?: boolean;
  as_of: string;
  asset_category: string;
  asset_class: CompanyFundAssetClass;
  balance?: Decimal;
  balance_unit?: CompanyFundBalanceUnit;
  country?: string;
  currency?: string;
  debt?: DebtTerms;
  derivative_type?: string;
  exchange_rate?: Decimal;
  fair_value_level?: CompanyFundFairValueLevel;
  filed: string;
  filing_id: string;
  form: string;
  fund?: string;
  fund_id: string;
  isin?: string;
  issuer: string;
  issuer_type?: string;
  lei?: string;
  net_assets?: Decimal;
  percent_of_net_assets?: Decimal;
  position?: CompanyFundPosition;
  registrant?: string;
  restricted?: boolean;
  securities_lending?: SecuritiesLending;
  tickers: Array<string>;
  title?: string;
  value?: Decimal;
  value_currency?: string;
}
export interface CompanyFundsPage {
  built_at?: string;
  funds: Array<CompanyFund>;
  id: string;
  /** Pass as cursor to read the next page. Always sent; null on the last page. */
  next_cursor?: string;
  period?: string;
  periods: Array<string>;
  readonly meta: ResponseMeta;
}
export interface CompanyIndustry {
  industry?: string;
  isic?: string;
  sector?: string;
  source_code?: string;
  source_scheme?: string;
}
export interface CompanyNameSpan {
  from?: string;
  name: string;
  to?: string;
}
export interface CompanyRelation {
  id: string;
  kind: CompanyRelationKind;
}
export interface CompanySearchHit {
  code?: string;
  country?: string;
  delisted?: boolean;
  former_code?: boolean;
  former_name?: string;
  id: string;
  matched?: CompanySearchMatch;
  mic?: string;
  name: string;
}
export interface CompanySearchPage {
  companies: Array<CompanySearchHit>;
  coverage?: Array<RegistryCoverage>;
  readonly meta: ResponseMeta;
}
export interface CompanySecurity {
  adr_ratio?: Decimal;
  class: string;
  figi?: string;
  isin?: string;
  listings: Array<SecurityListing>;
  primary?: boolean;
  title?: string;
  type: SecurityType;
}
export interface CompanyWithListings {
  country?: string;
  delisted?: boolean;
  fiscal_year_end?: string;
  id: string;
  industry?: CompanyIndustry;
  jp_corporate_number?: string;
  lei?: string;
  /** Stock listing ids (`XNAS:MSFT`) linked to this company, to use with `/v1/equities`: an exact match of exchange and ticker active today, never of names. An empty list means none. Left out only when the symbol list cannot be read right now. Shown on every account, only while the stock routes are published. */
  listings?: Array<string>;
  name: string;
  names: Array<CompanyNameSpan>;
  related: Array<CompanyRelation>;
  securities: Array<CompanySecurity>;
  standard?: CompanyStandard;
  standard_variant?: string;
  status_date?: string;
  readonly meta: ResponseMeta;
}
export interface Composition {
  asset_class: CompanyFundAssetClass;
  holdings: number;
  percent_of_net_assets?: Decimal;
  value?: Decimal;
}
export interface ConfidenceDefinition {
  neutral_value?: Decimal;
  population_scope: string;
  seasonal_adjustment: BusinessConfidenceHistorySeasonalAdjustment;
  statistic: BusinessConfidenceHistoryStatistic;
  survey_id: string;
}
export interface ConsumerConfidenceHistory {
  country: string;
  currency?: string;
  /** The value at which positive and negative answers are equal (0 for a balance, 50 for a diffusion index). */
  neutral_value?: Decimal;
  /** Pass as cursor to read the next page. Always sent; null on the last page. */
  next_cursor?: string;
  observations: Array<SignedDepthObservation>;
  /** Who the survey asks. */
  population_scope: string;
  seasonal_adjustment: BusinessConfidenceHistorySeasonalAdjustment;
  series_id: string;
  /** Who published the balance. `publisher` is the body whose survey it is; `distributor` is the body Narwhal reads it from. One source per series, for its whole history. */
  source: SeriesSource;
  /** `net_balance` is positive answers minus negative answers, in percentage points. `diffusion_index` is a weighted average of scored answers on a 0 to 100 scale with no base period. */
  statistic: BusinessConfidenceHistoryStatistic;
  /** The survey and indicator the figure is. */
  survey_id: string;
  unit: AverageWagesHistoryUnit;
  readonly meta: ResponseMeta;
}
export interface ConsumerConfidenceLatest {
  country: string;
  currency?: string;
  /** The value at which positive and negative answers are equal (0 for a balance, 50 for a diffusion index). */
  neutral_value?: Decimal;
  period: string;
  /** Who the survey asks. */
  population_scope: string;
  /** `preliminary` when the publisher marks the figure provisional. Left out otherwise. */
  release_status?: string;
  released_on?: string;
  seasonal_adjustment: BusinessConfidenceHistorySeasonalAdjustment;
  series_id: string;
  /** Who published the balance. `publisher` is the body whose survey it is; `distributor` is the body Narwhal reads it from. One source per series, for its whole history. */
  source: SeriesSource;
  /** `net_balance` is positive answers minus negative answers, in percentage points. `diffusion_index` is a weighted average of scored answers on a 0 to 100 scale with no base period. */
  statistic: BusinessConfidenceHistoryStatistic;
  status?: AverageWagesLatestStatus;
  /** The survey and indicator the figure is. */
  survey_id: string;
  unit: AverageWagesHistoryUnit;
  value: Decimal;
  readonly meta: ResponseMeta;
}
export interface ConsumerConfidenceSeries {
  readonly kind: "ConsumerConfidenceSeries";
  country: string;
  currency?: string;
  definition: ConfidenceDefinition;
  family: string;
  first_period?: string;
  frequency: string;
  /** Present and true only for the series served when no series_id is given. */
  is_default?: boolean;
  last_period?: string;
  name: string;
  series_id: string;
  unit: BusinessConfidenceSeriesUnit;
}
export interface ConvertDatesResponse {
  bengali?: SolarDate;
  chinese?: LunisolarDate;
  date: string;
  hijri?: HijriDate;
  hindu?: HinduDate;
  indian_national?: SolarDate;
  japanese?: JapaneseDate;
  korean?: LunisolarDate;
  malayalam?: SolarDate;
  nepali?: SolarDate;
  odia?: SolarDate;
  persian?: PersianDate;
  tamil?: SolarDate;
  vietnamese?: LunisolarDate;
  readonly meta: ResponseMeta;
}
export interface CoreInflation {
  /** The figures of this object that Narwhal calculated. Left out where it calculated none. */
  calculated?: Array<CoreInflationCalculatedItem>;
  country: string;
  /** Base period and base value of the index, for example 1982-84=100. */
  index_base: string;
  /** Percent, one decimal, calculated by Narwhal from the stored index levels. From the seasonally adjusted index where there is one. Null where the month before was never published. Sent for a monthly country, left out for a quarterly one. */
  month_over_month?: Decimal;
  /** True where month_over_month is from the seasonally adjusted index. */
  month_over_month_seasonally_adjusted?: boolean;
  /** The month YYYY-MM, or for a country whose index is quarterly the quarter YYYY-QN. */
  period: string;
  /** Percent, one decimal, calculated by Narwhal from the stored index levels. From the seasonally adjusted index where there is one. Null where the quarter before was never published. Sent for a quarterly country, left out for a monthly one. */
  quarter_over_quarter?: Decimal;
  /** True where quarter_over_quarter is from the seasonally adjusted index. */
  quarter_over_quarter_seasonally_adjusted?: boolean;
  released_on: string;
  /** The same index seasonally adjusted. Left out where the publisher prints none. */
  seasonally_adjusted_value?: Decimal;
  /** Present only when a distributor, not the original publisher, supplies the data. */
  source?: SeriesSource;
  /** The index of consumer prices without food and energy, not seasonally adjusted. */
  value: Decimal;
  /** Percent, one decimal, calculated by Narwhal from the stored index levels. From the not seasonally adjusted index. Null where the same period a year before (the same month, or the quarter four back) was never published. */
  year_over_year?: Decimal;
  readonly meta: ResponseMeta;
}
export interface CoreInflationHistory {
  country: string;
  /** Base period and base value of the index, for example 1982-84=100. */
  index_base: string;
  /** Pass as cursor to read the next page. Always sent; null on the last page. */
  next_cursor?: string;
  observations: Array<CoreInflationObservation>;
  /** Present only when a distributor, not the original publisher, supplies the data. */
  source?: SeriesSource;
  readonly meta: ResponseMeta;
}
export interface CoreInflationObservation {
  /** The figures of this object that Narwhal calculated. Left out where it calculated none. */
  calculated?: Array<CoreInflationCalculatedItem>;
  /** Percent, one decimal, calculated by Narwhal from the stored index levels. From the seasonally adjusted index where there is one. Null where the month before was never published. Sent for a monthly country, left out for a quarterly one. */
  month_over_month?: Decimal;
  /** True where month_over_month is from the seasonally adjusted index. */
  month_over_month_seasonally_adjusted?: boolean;
  /** The month YYYY-MM, or for a country whose index is quarterly the quarter YYYY-QN. */
  period: string;
  /** Percent, one decimal, calculated by Narwhal from the stored index levels. From the seasonally adjusted index where there is one. Null where the quarter before was never published. Sent for a quarterly country, left out for a monthly one. */
  quarter_over_quarter?: Decimal;
  /** True where quarter_over_quarter is from the seasonally adjusted index. */
  quarter_over_quarter_seasonally_adjusted?: boolean;
  /** The same index seasonally adjusted. Left out where the publisher prints none. */
  seasonally_adjusted_value?: Decimal;
  /** The index of consumer prices without food and energy, not seasonally adjusted. */
  value: Decimal;
  /** Percent, one decimal, calculated by Narwhal from the stored index levels. From the not seasonally adjusted index. Null where the same period a year before (the same month, or the quarter four back) was never published. */
  year_over_year?: Decimal;
}
export interface CostBenchmark {
  /** Present, as true, when the benchmark is our default for the stock's market. */
  default?: boolean;
  /** Listing id of the benchmark. */
  id: string;
}
export interface CostBeta {
  /** 0.67 times `raw` plus 0.33. */
  adjusted: Decimal;
  benchmark: CostBenchmark;
  /** Date of the last price behind the last return. */
  end: string;
  frequency: CostOfCapitalFrequency;
  /** Number of returns in the regression. */
  observations: number;
  /** Share of the stock's variance explained. */
  r_squared: Decimal;
  /** Slope of the stock's returns on the benchmark's, both from prices adjusted for splits and dividends. */
  raw: Decimal;
  /** Date of the first price behind the first return. */
  start: string;
  /** Standard error of `raw`. */
  std_error: Decimal;
  /** The beta in `cost_of_equity`. */
  used: CostOfCapitalBeta;
  window: CostOfCapitalWindow;
}
export interface CostEquityRiskPremium {
  /** Date our premium describes. `narwhal` only. */
  as_of?: string;
  /** How our total premium was built: `observed` from our own data, `modelled` by our spread model, `table` with the country part taken from a public table. `narwhal` only. */
  basis?: CostEquityRiskPremiumBasis;
  /** Country of our premium, ISO 3166-1 alpha-3. `narwhal` only. */
  country?: string;
  /** The equity risk premium, in percent (4.25 means 4.25%). */
  rate: Decimal;
  /** Who set it: `narwhal`, our own published total equity risk premium of the stock's country, or `caller`, the `erp` you sent. */
  source: CostEquityRiskPremiumSource;
}
export interface CostOfDebt {
  /** `pre_tax` times one minus the tax rate. Left out while no tax rate is known. */
  after_tax?: Decimal;
  /** Total debt at the start and at the end of the period, averaged; the end balance alone when the start is not on file. Whole units of `currency`; leases excluded. */
  average_debt: Decimal;
  /** `ours`: interest expense over average debt from the company's filings. `table`: risk-free rate plus the table's default spread. */
  basis: CostOfDebtBasis;
  /** Total debt at `period_end`. */
  closing_debt: Decimal;
  /** Default spread of that coverage ratio, in percent (4.25 means 4.25%). `table` only. */
  default_spread?: Decimal;
  /** EBIT over interest expense. `table` only; left out when there is no interest. */
  interest_coverage?: Decimal;
  /** Interest expense of the period, whole units of `currency`. */
  interest_expense: Decimal;
  /** Total debt a year before `period_end`. Left out when it is not on file. */
  opening_debt?: Decimal;
  period: CostOfCapitalPeriod;
  /** End of the newest quarter or year in the interest. */
  period_end: string;
  /** Interest expense over average total debt, in percent (4.25 means 4.25%). Where that cannot be used (interest not positive, or a result under 0.1% or over 30%) and EBIT is on file: the risk-free rate plus the default spread of the company's interest coverage ratio from a public table; `basis` says which. */
  pre_tax: Decimal;
  /** Name of the spread table. `table` only. */
  table?: string;
  /** The update of the table, for example `January 2026`. `table` only. */
  table_update?: string;
  /** Where the table is published. `table` only. */
  table_url?: string;
}
export interface CostRiskFree {
  /** Date of the curve. Not sent for `caller`. */
  as_of?: string;
  /** `ours`: the official government yield curve we publish. `caller`: yours. */
  basis: CostRiskFreeBasis;
  /** Country of the yield curve. Not sent for `caller`. */
  country?: string;
  /** How the curve is quoted (par, zero-coupon, Svensson, yield to maturity): they differ a little between countries. Not sent for `caller`. */
  curve_type?: string;
  /** Point of the curve. Not sent for `caller`. */
  maturity?: string;
  /** The risk-free rate, in percent (4.25 means 4.25%). */
  rate: Decimal;
  source: CostRiskFreeSource;
  /** The ISO 8601 duration of `maturity`. Not sent for `caller`. */
  tenor?: string;
}
export interface CostTaxRate {
  /** `table`: the country's rate from a public table. `caller`: yours. */
  basis: CostTaxRateBasis;
  /** ISO 3166-1 alpha-3 code of the country the rate is for. Table rate only. */
  country?: string;
  /** The tax rate on debt, in percent (4.25 means 4.25%). */
  rate: Decimal;
  /** `country_table`: the corporate tax rate of the stock's country from a public table. `caller`: the `tax_rate` you sent. */
  source: CostTaxRateSource;
  /** Name of the table, with its publisher and source. Table rate only. */
  table?: string;
  /** The update of the table the rate is from, for example `January 2026`. */
  table_update?: string;
  /** Where the table is published. Table rate only. */
  table_url?: string;
}
export interface CostWarning {
  /** Stable machine-readable code. */
  code: string;
  /** What it means, in plain words. */
  message: string;
}
export interface CostWeights {
  /** Debt over market cap plus debt, in percent (4.25 means 4.25%). */
  debt: Decimal;
  /** Market cap over market cap plus debt, in percent (4.25 means 4.25%). */
  equity: Decimal;
  /** Latest price times shares outstanding, whole units of `currency`. */
  market_cap: Decimal;
  /** When the price behind `market_cap` was valid. */
  market_cap_as_of: string;
  /** Latest total debt on file, whole units of `currency`; leases excluded. */
  total_debt: Decimal;
  /** Balance sheet date of `total_debt`. */
  total_debt_as_of: string;
}
export interface CountryProfile {
  alpha2: string;
  corporate_tax_rate?: ProfileFigure;
  country: string;
  credit_rating?: ProfileFigure;
  currency?: ProfileCurrency;
  gdp?: ProfileFigure;
  inflation?: ProfileFigure;
  minimum_wage?: ProfileFigure;
  name: string;
  numeric: string;
  policy_rate?: ProfileFigure;
  population?: ProfileFigure;
  vat_rate?: ProfileFigure;
  readonly meta: ResponseMeta;
}
export interface Cpi {
  /** Sent for the euro area (EMU) only, and says what its figure is: Eurostat's harmonised index of consumer prices, all items (HICP total). The euro area has no national consumer price index. Left out for a country, whose figure is its own national index. */
  classification?: string;
  country: string;
  /** Base period and base value of the index, for example 1982-84=100. */
  index_base: string;
  /** The month (`YYYY-MM`), or the quarter (`YYYY-Qn`) for a country whose office releases quarterly. */
  period: string;
  released_on: string;
  /** Present only when a distributor, not the original publisher, supplies the data. */
  source?: SeriesSource;
  value: Decimal;
  readonly meta: ResponseMeta;
}
export interface CpiCategories {
  /** One entry per spending category the country has a series for, and rent. A category with no matching official series is left out. */
  categories: Array<CpiCategory>;
  country: string;
  /** The month YYYY-MM, or for a country whose index is quarterly the quarter YYYY-QN. */
  period: string;
  released_on: string;
  /** Present only when a distributor, not the original publisher, supplies the data. */
  source?: SeriesSource;
  readonly meta: ResponseMeta;
}
export interface CpiCategoriesHistory {
  country: string;
  /** Pass as cursor to read the next page. Always sent; null on the last page. */
  next_cursor?: string;
  observations: Array<CpiCategoriesMonth>;
  /** Present only when a distributor, not the original publisher, supplies the data. */
  source?: SeriesSource;
  readonly meta: ResponseMeta;
}
export interface CpiCategoriesMonth {
  /** One entry per spending category the country has a series for, and rent. A category with no matching official series is left out. */
  categories: Array<CpiCategory>;
  /** The month YYYY-MM, or for a country whose index is quarterly the quarter YYYY-QN. */
  period: string;
}
export interface CpiCategory {
  /** The figures of this object that Narwhal calculated. Left out where it calculated none. */
  calculated?: Array<string>;
  category: CpiCategoryCategory;
  /** Base period and base value of the index, for example 1982-84=100. */
  index_base: string;
  /** The index, not seasonally adjusted. */
  value: Decimal;
  /** Percent, one decimal, calculated by Narwhal from the stored index levels. Null where the same period a year before was never published. */
  year_over_year?: Decimal;
}
export interface CpiHistory {
  /** When the source last updated the newest observation on this page. */
  as_of?: string;
  /** Sent for the euro area (EMU) only, and says what its figure is: Eurostat's harmonised index of consumer prices, all items (HICP total). The euro area has no national consumer price index. Left out for a country, whose figure is its own national index. */
  classification?: string;
  country: string;
  /** Present, as annual, only when the figures are yearly (the World Bank fallback). Periods are then YYYY and each value is the average of the year's monthly indices. */
  frequency?: string;
  /** Base period and base value of the index, for example 1982-84=100. */
  index_base: string;
  /** Pass as cursor to read the next page. Always sent; null on the last page. */
  next_cursor?: string;
  observations: Array<CpiHistoryObservation>;
  /** Present only when a distributor, not the original publisher, supplies the data. */
  source?: SeriesSource;
  /** Never sent: every account gets the full history. */
  start?: string;
  readonly meta: ResponseMeta;
}
export interface CpiHistoryObservation {
  /** When Narwhal first stored this period (version=first_reported only). Where the measures of one period were first stored at different times, the latest of them. A period released before Narwhal began capturing shows our first capture, not the agency's original release. */
  first_reported_at?: string;
  period: string;
  value: Decimal;
}
export interface CreditRating {
  agency_ratings: AgencyRatings;
  country: string;
  default_spread: Decimal;
  rating?: string;
  scale?: string;
  source?: string;
  table_update: string;
  readonly meta: ResponseMeta;
}
export interface CreditRatingList {
  countries: Array<CreditRating>;
  readonly meta: ResponseMeta;
}
export interface CurrencyEntry {
  code: string;
  countries: Array<string>;
  decimals: number;
  name: string;
  numeric: string;
  source: string;
  symbol: string;
}
export interface CurrencyList {
  currencies: Array<CurrencyEntry>;
  readonly meta: ResponseMeta;
}
export interface CurrentAccountDefinition {
  accounting_standard: string;
  time_basis?: string;
}
export interface CurrentAccountHistory {
  /** The balance of payments manual the figure follows, for example BPM6. */
  accounting_standard: string;
  country: string;
  currency?: string;
  /** Pass as cursor to read the next page. Always sent; null on the last page. */
  next_cursor?: string;
  observations: Array<SignedDepthObservation>;
  series_id: string;
  /** Who published the balance. `publisher` is the body the International Monetary Fund's series metadata names as the original source; `distributor` is the International Monetary Fund, which Narwhal reads it from. For the euro area both are Eurostat. One source per series, for its whole history. */
  source: SeriesSource;
  /** Always `period_flow`: the net flow over the quarter, not a stock. */
  time_basis: string;
  /** Always `currency` here. */
  unit: AverageWagesHistoryUnit;
  readonly meta: ResponseMeta;
}
export interface CurrentAccountLatest {
  /** The balance of payments manual the figure follows, for example BPM6. */
  accounting_standard: string;
  country: string;
  currency?: string;
  period: string;
  /** `preliminary` when the publisher marks the figure provisional. Left out otherwise. */
  release_status?: string;
  series_id: string;
  /** Who published the balance. `publisher` is the body the International Monetary Fund's series metadata names as the original source; `distributor` is the International Monetary Fund, which Narwhal reads it from. For the euro area both are Eurostat. One source per series, for its whole history. */
  source: SeriesSource;
  status?: AverageWagesLatestStatus;
  /** Always `period_flow`: the net flow over the quarter, not a stock. */
  time_basis: string;
  /** Always `currency` here. */
  unit: AverageWagesHistoryUnit;
  value: Decimal;
  readonly meta: ResponseMeta;
}
export interface CurrentAccountSeries {
  readonly kind: "CurrentAccountSeries";
  country: string;
  currency?: string;
  definition: CurrentAccountDefinition;
  family: string;
  first_period?: string;
  frequency: string;
  /** Present and true only for the series served when no series_id is given. */
  is_default?: boolean;
  last_period?: string;
  name: string;
  series_id: string;
  unit: string;
}
export interface DebtTerms {
  contingent_convertible?: boolean;
  coupon_kind?: DebtTermsCouponKind;
  coupon_rate?: Decimal;
  in_default?: boolean;
  interest_in_arrears?: boolean;
  mandatory_convertible?: boolean;
  maturity_date?: string;
  paid_in_kind?: boolean;
}
export interface DecisionFromUnion {
  /** When the country joined, as dated by the union, or unknown. */
  member_since: string;
  note: string;
  /** The union that decided: EMU, WAEMU, CEMAC, ECCU, CBCS or IEOM. */
  union: string;
}
export interface DecisionQuote {
  /** Words from the bank's page, kept as read. */
  text: string;
  /** The page the words were read on. */
  url: string;
}
export interface DecisionRate {
  /** The rate's name in the bank's own words. */
  instrument_label: string;
  /** Percent. Set with upper_bound for a range. */
  lower_bound?: Decimal;
  /** Percent. Null when the decision gives a range. */
  rate?: Decimal;
  /** stated: the figure is in the quoted text. */
  rate_source: DecisionRateRateSource;
  /** main is the bank's own named policy rate, which may differ from policy-rate. */
  role: DecisionRateRole;
  /** Percent. Set with lower_bound for a range. */
  upper_bound?: Decimal;
}
export interface DeflatorSeries {
  readonly kind: "DeflatorSeries";
  country: string;
  currency?: string;
  definition: IndexDefinition;
  family: string;
  first_period?: string;
  frequency: DeflatorSeriesFrequency;
  /** Present and true only for the series served when no series_id is given. */
  is_default?: boolean;
  last_period?: string;
  name: string;
  series_id: string;
  unit: string;
}
export interface DeliveryEvent {
  country: string;
  cursor: string;
  event_id: string;
  family: DeliveryFamily;
  /** Holiday events only. */
  holiday_generation?: number;
  /** Holiday events only. */
  holiday_year?: number;
  recorded_at: string;
  /** The release, on release events. */
  release_id?: string;
  /** The changed resource. Left out on release events, which carry `release_id`. */
  resource_id?: string;
  /** Version of the changed resource: the `version_id` used to read that version of the data. */
  resource_version?: string;
  type: string;
}
export interface DepthObservation {
  period: string;
  /** `preliminary` when the publisher marks the figure provisional. Left out otherwise. */
  release_status?: string;
  status?: AverageWagesLatestStatus;
  value: Decimal;
}
export interface DividendsCalendar {
  /** Days of the window we could not load right now. `entries` holds every other day; a day listed here is unknown, not empty. Left out when every day was loaded. A REST answer then carries a `Retry-After` header: ask again after that many seconds for the listed days. */
  days_not_loaded?: Array<string>;
  /** By ex-date, then id. */
  entries: Array<DividendsCalendarEntry>;
  /** Always null: a request of at most 7 days is one page. */
  next_cursor?: string;
  readonly meta: ResponseMeta;
}
export interface DividendsCalendarEntry {
  /** Dividend per share, in `currency`. */
  amount: Decimal;
  /** Currency of `amount`. */
  currency: string;
  /** Day the company declared the dividend, read from its own 8-K filing or the press release filed with it. US common stocks only; left out when no filing we read states it. */
  declaration_date?: string;
  /** First day the share trades without the dividend. */
  ex_date: string;
  /** Our listing id, for example XNAS:MSFT. */
  id: string;
  /** The company's name. */
  name: string;
  /** Day the dividend is paid. Left out when we do not have it. */
  pay_date?: string;
  /** The listing's ticker. */
  symbol: string;
  /** `regular` or `special`, given only when the company's 8-K says so. Left out when it does not say. */
  type?: DividendsCalendarEntryType;
}
export interface Earnings {
  /** The figures of this object that Narwhal calculated. Left out where it calculated none. */
  calculated?: Array<CoreInflationCalculatedItem>;
  /** Where unit is currency. */
  currency?: string;
  /** Which employees are counted. hourly_paid: only employees paid by the hour. */
  employees: EarningsEmployees;
  /** Where unit is index, for example 2021=100. */
  index_base?: string;
  /** Percent change, one decimal, calculated by Narwhal. Null where the period before was never published. Sent for a monthly series, left out for a quarterly one. */
  month_over_month?: Decimal;
  /** The pay period the earnings are for. */
  period_basis: EarningsPeriodBasis;
  /** Percent change, one decimal, calculated by Narwhal. Null where the period before was never published. Sent for a quarterly series, left out for a monthly one. */
  quarter_over_quarter?: Decimal;
  /** Whether the figures are seasonally adjusted. */
  seasonally_adjusted: boolean;
  sector: EarningsSector;
  unit: RetailSeriesUnit;
  /** Average gross earnings, or their index. */
  value: Decimal;
  /** Percent change, one decimal, calculated by Narwhal. Null where the same period a year before was never published. */
  year_over_year?: Decimal;
}
export interface EarningsCalendar {
  /** Days of the window we could not load right now. `entries` holds every other day; a day listed here is unknown, not empty. Left out when every day was loaded. A REST answer then carries a `Retry-After` header: ask again after that many seconds for the listed days. */
  days_not_loaded?: Array<string>;
  /** By date, then id. */
  entries: Array<EarningsCalendarEntry>;
  /** Always null: a request of at most 7 days is one page. */
  next_cursor?: string;
  readonly meta: ResponseMeta;
}
export interface EarningsCalendarEntry {
  /** Report day. It can be an estimate until the company announces it. When more than one date is listed for a company within 60 days, the one updated last is shown. */
  date: string;
  /** Analysts' earnings per share estimate. Left out when there is none. */
  eps_estimate?: Decimal;
  /** Our listing id, for example XNAS:MSFT. */
  id: string;
  /** The company's name. */
  name: string;
  /** Revenue the company reported, in the listing's currency. Left out until it has reported. */
  revenue_actual?: Decimal;
  /** Analysts' revenue estimate, in the listing's currency. Left out when there is none. */
  revenue_estimate?: Decimal;
  /** The listing's ticker. */
  symbol: string;
}
export interface EarningsSeries {
  readonly kind: "EarningsSeries";
  country: string;
  currency?: string;
  definition: EarningsSeriesDefinition;
  family: string;
  first_period?: string;
  frequency: EarningsSeriesFrequency;
  /** Present and true only for the series served when no series_id is given. */
  is_default?: boolean;
  last_period?: string;
  name: string;
  series_id: string;
  unit: EarningsSeriesUnit;
}
export interface EarningsSeriesDefinition {
  aggregation?: EarningsSeriesDefinitionAggregation;
  base_period?: string;
  base_value?: Decimal;
  earnings_basis: EarningsSeriesDefinitionEarningsBasis;
  population_scope: string;
  price_basis?: GdpPriceBasis;
  reference_period?: string;
  seasonal_adjustment: BusinessConfidenceHistorySeasonalAdjustment;
  statistic: EarningsSeriesDefinitionStatistic;
  time_basis?: EarningsSeriesDefinitionTimeBasis;
}
export interface EconomicCalendar {
  /** Pass as cursor to read the next page. Always sent; null on the last page. */
  next_cursor?: string;
  releases: Array<EconomicReleaseSummary>;
  /** The source calendars behind the requested countries, with when each was last read. It is on every list answer, including one with no releases. */
  sources?: Array<CalendarSource>;
  readonly meta: ResponseMeta;
}
export interface EconomicReleaseDetail {
  /** Exact release time, in UTC. */
  at?: string;
  /** Inclusive range of possible days. */
  between?: Array<string>;
  /** Latest possible release day. */
  by?: string;
  country: string;
  /** Release day when no time is set. */
  date?: string;
  /** `indicative` when the date comes from a market calendar and may move; absent when the publisher set it. */
  date_basis?: string;
  family: EconomicFamily;
  /** How much the release usually matters, computed from its topic by one rule for every country: `high` for policy_rate, consumer_prices, gdp, labour_force, employment; `medium` for producer_prices, jobless_claims, wages, industrial_production, manufacturing, services, retail_sales, merchandise_trade, balance_of_payments, consumer_confidence, business_confidence, policy_minutes; `low` for every other topic, for a release with no topic and for a release whose name starts with Regional. */
  importance: EconomicReleaseDetailImportance;
  /** When Narwhal last read this release's source calendar successfully, in UTC. A read that found nothing changed counts and moves it forward; a failed read does not. Absent when no read is recorded. */
  last_checked_at?: string;
  /** Set on a central bank's policy meeting: its kind and its days. */
  meeting?: CentralBankMeeting;
  name: string;
  /** Source terms the publisher requires with each access (for example the ECB). Show it with the release. */
  notice?: string;
  /** When Narwhal first recorded this version of the release. */
  observed_at?: string;
  /** True when `status` is `scheduled`, numbers are expected, none has arrived and the whole schedule has passed. Absent otherwise. */
  overdue?: boolean;
  period?: string;
  /** Present only when `status` is `published`, never on a central bank meeting: `confirmed` when the publisher's calendar marked the release published or a number that is not `provisional` is attached, `assumed` otherwise (for example the date has passed, or there is only a provisional number). */
  publication?: EconomicReleaseDetailPublication;
  release_id: string;
  /** The date Narwhal first recorded for this release, present only when its day or exact time has since moved. Absent on a cancelled release. */
  rescheduled_from?: EconomicReleaseRescheduledFrom;
  /** Increases each time the release's details change; 0 when never revised. */
  revision: number;
  series_id?: string;
  stage?: ReleaseStage;
  status: ReleaseStatus;
  timezone?: string;
  topic?: ReleaseTopic;
  /** The published figures; always present, empty until publication. */
  values: Array<EconomicReleaseValue>;
  /** The immutable version of this release; pass it back as `version_id`. */
  version: string;
  readonly meta: ResponseMeta;
}
export interface EconomicReleaseIndicator {
  actual?: Decimal;
  /** Known actual-value vintage: publisher timestamp when available, otherwise the first accepted capture of that value. */
  actual_as_of?: string;
  /** Always present; stored values without it are not annualized. */
  annualization?: GdpGrowthAnnualization;
  /** Stable key for what the figure measures, the same in every country, for example `gdp` or `cpi`. Together with `transformation` (and `annualized`) it identifies the same figure across countries. Left out when the measure has no concept yet. */
  concept?: string;
  /** The expected figure for `period`, when one is known. */
  consensus?: Decimal;
  /** ISO 4217 code of a money amount; present exactly when unit is currency. */
  currency?: string;
  index_base?: string;
  measure: string;
  period: string;
  previous?: Decimal;
  /** Known prior-value vintage: publisher timestamp when available, otherwise the first accepted capture of that value. It is distinct from the observation period. */
  previous_as_of?: string;
  previous_before_revision?: Decimal;
  previous_period: string;
  /** True when `actual` is not yet confirmed by the publisher's own release. */
  provisional?: boolean;
  /** Scale a money amount is printed at; present exactly when unit is currency. */
  scale?: EconomicReleaseIndicatorScale;
  /** Null when the source does not say; only an indicative number can lack it. */
  seasonal_adjustment?: EconomicReleaseIndicatorSeasonalAdjustment;
  title: string;
  transformation: EconomicReleaseIndicatorTransformation;
  unit: IndicatorUnit;
  value_status: EconomicReleaseIndicatorValueStatus;
}
export interface EconomicReleaseRescheduledFrom {
  /** Exact release time, in UTC. */
  at?: string;
  /** Inclusive range of possible days. */
  between?: Array<string>;
  /** Latest possible release day. */
  by?: string;
  /** Release day when no time was set. */
  date?: string;
  timezone?: string;
}
export interface EconomicReleaseSchedule {
  at?: string;
  date?: string;
  /** The release day in the publisher's own time zone; an exact time in UTC can fall on the day before or after. */
  local_date?: string;
  precision: EconomicReleaseSchedulePrecision;
  /** How an exact time is known: the publisher's dated calendar entry, or the publisher's documented standard release time applied to a date-only entry. */
  time_basis?: EconomicReleaseScheduleTimeBasis;
  timezone?: string;
  until?: string;
  /** Inclusive range end, or latest possible release date for deadline precision; a deadline does not specify the actual release day. */
  until_date?: string;
}
export interface EconomicReleaseSummary {
  /** Exact release time, in UTC. */
  at?: string;
  /** Inclusive range of possible days. */
  between?: Array<string>;
  /** Latest possible release day. */
  by?: string;
  country: string;
  /** Release day when no time is set. */
  date?: string;
  /** `indicative` when the date comes from a market calendar and may move; absent when the publisher set it. */
  date_basis?: string;
  family: EconomicFamily;
  /** How much the release usually matters, computed from its topic by one rule for every country: `high` for policy_rate, consumer_prices, gdp, labour_force, employment; `medium` for producer_prices, jobless_claims, wages, industrial_production, manufacturing, services, retail_sales, merchandise_trade, balance_of_payments, consumer_confidence, business_confidence, policy_minutes; `low` for every other topic, for a release with no topic and for a release whose name starts with Regional. */
  importance: EconomicReleaseDetailImportance;
  /** When Narwhal last read this release's source calendar successfully, in UTC. A read that found nothing changed counts and moves it forward; a failed read does not. Absent when no read is recorded. */
  last_checked_at?: string;
  /** Set on a central bank's policy meeting: its kind and its days. */
  meeting?: CentralBankMeeting;
  name: string;
  /** Source terms the publisher requires with each access (for example the ECB). Show it with the release. */
  notice?: string;
  /** True when `status` is `scheduled`, numbers are expected, none has arrived and the whole schedule has passed. Absent otherwise. */
  overdue?: boolean;
  period?: string;
  /** Present only when `status` is `published`, never on a central bank meeting: `confirmed` when the publisher's calendar marked the release published or a number that is not `provisional` is attached, `assumed` otherwise (for example the date has passed, or there is only a provisional number). */
  publication?: EconomicReleaseDetailPublication;
  release_id: string;
  /** The date Narwhal first recorded for this release, present only when its day or exact time has since moved. Absent on a cancelled release. */
  rescheduled_from?: EconomicReleaseRescheduledFrom;
  /** Increases each time the release's details change; 0 when never revised. */
  revision: number;
  series_id?: string;
  stage?: ReleaseStage;
  status: ReleaseStatus;
  timezone?: string;
  topic?: ReleaseTopic;
  /** The published figures; always present, empty until publication. */
  values: Array<EconomicReleaseValue>;
}
export interface EconomicReleaseValue {
  actual?: Decimal;
  /** True when the figure is at an annual rate; absent means not annualized. */
  annualized?: boolean;
  /** Stable key for what the figure measures, the same in every country, for example `gdp` or `cpi`. Together with `transformation` (and `annualized`) it identifies the same figure across countries. Left out when the measure has no concept yet. */
  concept?: string;
  /** The expected figure for the period, when one is known. */
  consensus?: Decimal;
  currency?: string;
  index_base?: string;
  measure: string;
  /** True when the figure is not seasonally adjusted; absent means adjusted. */
  not_seasonally_adjusted?: boolean;
  /** The period for this value, included only when it differs from the release's `period` (for example, continuing claims cover the week before). */
  period?: string;
  previous?: Decimal;
  /** The earlier figure for `previous`, when this release revised it. */
  previous_revised_from?: Decimal;
  /** True when `actual` is not yet confirmed by the publisher's own release. */
  provisional?: boolean;
  scale?: string;
  /** How the figure is derived (for example `year_over_year`); absent for a level. */
  transformation?: string;
  unit: IndicatorUnit;
  /** Present only when `actual` is missing: `pending_capture` (the release time has passed and the number is not captured yet) or `unavailable` (published or cancelled without this figure). Absent otherwise. */
  value_status?: EconomicReleaseValueValueStatus;
}
export interface EffectiveRate {
  basket: EffectiveRateBasket;
  country: string;
  frequency: EffectiveRateFrequency;
  /** YYYY-MM for monthly, YYYY-MM-DD for daily. */
  period: string;
  previous?: EffectiveRatePoint;
  source?: string;
  type: EffectiveRateType;
  /** The base the BIS gives, such as `Index, 2020 = 100`. A higher value is a stronger currency. */
  unit: string;
  value: Decimal;
  readonly meta: ResponseMeta;
}
export interface EffectiveRateHistory {
  basket: EffectiveRateBasket;
  country: string;
  frequency: EffectiveRateFrequency;
  /** Pass as cursor to read the next page. Always sent; null on the last page. */
  next_cursor?: string;
  observations: Array<EffectiveRatePoint>;
  source?: string;
  type: EffectiveRateType;
  /** The base the BIS gives, such as `Index, 2020 = 100`. A higher value is a stronger currency. */
  unit: string;
  readonly meta: ResponseMeta;
}
export interface EffectiveRatePoint {
  /** YYYY-MM for monthly, YYYY-MM-DD for daily. */
  period: string;
  value: Decimal;
}
export interface Employment {
  /** The figures of this object that Narwhal calculated. Left out where it calculated none. */
  calculated?: Array<EmploymentCalculatedItem>;
  country: string;
  /** Thousands of persons. */
  employed_persons?: Decimal;
  /** Change in `employed_persons` from the period before, thousands of persons, calculated by Narwhal. Null where the period before was never published. Left out where there is no employed_persons. */
  employment_change?: Decimal;
  /** Employed persons as a percent of the population of `employment_rate_age_band`. */
  employment_rate?: Decimal;
  /** Ages the employment rate covers, for example 16+ or 20-64. */
  employment_rate_age_band?: string;
  /** Percent change, one decimal, calculated by Narwhal. Of `employed_persons`. Null where the same period a year before was never published. Left out where there is no employed_persons. */
  employment_year_over_year?: Decimal;
  /** Thousands of persons. */
  full_time_employment?: Decimal;
  /** The payroll count of the establishment survey. A different measure from employed_persons: it counts jobs, not people, and leaves out farm work. */
  nonfarm_payrolls?: Payrolls;
  /** Thousands of persons. */
  part_time_employment?: Decimal;
  /** The survey nonfarm_payrolls comes from. Left out where there is none. */
  payrolls_survey?: string;
  /** The month YYYY-MM, or for a quarterly series the quarter YYYY-QN. */
  period: string;
  released_on?: string;
  /** Whether the figures are seasonally adjusted. */
  seasonally_adjusted: boolean;
  /** Present only when a distributor, not the original publisher, supplies the data. */
  source?: SeriesSource;
  /** The survey the figures on persons come from. nonfarm_payrolls is not from it. */
  survey?: string;
  /** Thousands of persons. */
  unemployed_persons?: Decimal;
  readonly meta: ResponseMeta;
}
export interface EmploymentDefinition {
  employment_basis: EmploymentDefinitionEmploymentBasis;
  population_scope: string;
  seasonal_adjustment: BusinessConfidenceHistorySeasonalAdjustment;
  survey_basis: EmploymentDefinitionSurveyBasis;
  time_basis: EmploymentDefinitionTimeBasis;
}
export interface EmploymentHistory {
  country: string;
  /** Ages the employment rate covers, for example 16+ or 20-64. */
  employment_rate_age_band?: string;
  /** Pass as cursor to read the next page. Always sent; null on the last page. */
  next_cursor?: string;
  observations: Array<EmploymentObservation>;
  /** The survey nonfarm_payrolls comes from. Left out where there is none. */
  payrolls_survey?: string;
  /** Whether the figures are seasonally adjusted. */
  seasonally_adjusted: boolean;
  /** Present only when a distributor, not the original publisher, supplies the data. */
  source?: SeriesSource;
  /** The survey the figures on persons come from. nonfarm_payrolls is not from it. */
  survey?: string;
  readonly meta: ResponseMeta;
}
export interface EmploymentObservation {
  /** The figures of this object that Narwhal calculated. Left out where it calculated none. */
  calculated?: Array<EmploymentCalculatedItem>;
  /** Thousands of persons. */
  employed_persons?: Decimal;
  /** Change in `employed_persons` from the period before, thousands of persons, calculated by Narwhal. Null where the period before was never published. Left out where there is no employed_persons. */
  employment_change?: Decimal;
  /** Employed persons as a percent of the population of `employment_rate_age_band`. */
  employment_rate?: Decimal;
  /** Percent change, one decimal, calculated by Narwhal. Of `employed_persons`. Null where the same period a year before was never published. Left out where there is no employed_persons. */
  employment_year_over_year?: Decimal;
  /** Thousands of persons. */
  full_time_employment?: Decimal;
  /** The payroll count of the establishment survey. A different measure from employed_persons: it counts jobs, not people, and leaves out farm work. */
  nonfarm_payrolls?: Payrolls;
  /** Thousands of persons. */
  part_time_employment?: Decimal;
  /** The month YYYY-MM, or for a quarterly series the quarter YYYY-QN. */
  period: string;
  /** Thousands of persons. */
  unemployed_persons?: Decimal;
}
export interface EmploymentSeries {
  readonly kind: "EmploymentSeries";
  country: string;
  currency?: string;
  definition: EmploymentDefinition;
  family: string;
  first_period?: string;
  frequency: EarningsSeriesFrequency;
  /** Present and true only for the series served when no series_id is given. */
  is_default?: boolean;
  last_period?: string;
  name: string;
  series_id: string;
  unit: EmploymentSeriesUnit;
}
export interface EquityBar {
  close: Decimal;
  /** Session date (YYYY-MM-DD). Daily bars only; left out on one-minute bars. */
  date?: string;
  high: Decimal;
  low: Decimal;
  open: Decimal;
  /** Start of the bar's period (UTC): the exchange's open for a daily bar, the minute for a one-minute bar. */
  timestamp: string;
  /** Shares traded in the period. Left out when it is not known. */
  volume?: Decimal;
}
export interface EquityBars {
  /** True: prices are adjusted for splits and dividends (fund bars always; stock bars with `adjusted=true`). False: prices as traded, corrected for splits only (`split_adjusted` says so). A page and the next one always agree; if a split or dividend changes the history between two pages, the cursor stops working (409 cursor_expired) instead of mixing the two. */
  adjusted: boolean;
  /** At most 5,000 bars a page. */
  bars: Array<EquityBar>;
  /** Currency of every price. Pence become pounds. */
  currency: string;
  /** Never sent: daily bars are not cut. */
  end?: string;
  /** Canonical listing id. */
  id: string;
  /** Pass it back to read the next page. Null on the last page. */
  next_cursor?: string;
  /** Sent with `adjusted` false, always true: prices are corrected for splits, so a split is never a jump. Left out with `adjusted` true, where splits and dividends are both applied. */
  split_adjusted?: boolean;
  /** Sent when we move the requested `start`: intraday bars (`1m`, `5m`, `15m`, `1h`) from before 1 January 2020 begin on that date. Daily bars are not moved. */
  start?: string;
  readonly meta: ResponseMeta;
}
export interface EquityCostOfCapital {
  beta: CostBeta;
  /** The company in our filings that the listing matches. */
  company_id: string;
  /** Left out for a company with no debt on file. */
  cost_of_debt?: CostOfDebt;
  /** Risk-free rate plus beta times equity risk premium, in percent (4.25 means 4.25%). */
  cost_of_equity: Decimal;
  /** Currency of the money fields. */
  currency: string;
  equity_risk_premium: CostEquityRiskPremium;
  /** Canonical listing id. */
  id: string;
  /** How every figure is worked out. */
  methodology_url: string;
  risk_free: CostRiskFree;
  /** Left out when the country has no rate in the table. Send `tax_rate` to set one. */
  tax_rate?: CostTaxRate;
  /** Weighted average cost of capital, in percent (4.25 means 4.25%). Equals `cost_of_equity` for a company with no debt. Left out while debt exists and no tax rate is known. */
  wacc?: Decimal;
  /** Things to check before using the numbers. Empty when there are none. */
  warnings: Array<CostWarning>;
  weights: CostWeights;
  readonly meta: ResponseMeta;
}
export interface EquityDividend {
  /** Dividend per share, in `currency`. */
  amount: Decimal;
  /** Currency of `amount`. Pence are converted to pounds. */
  currency: string;
  /** Day the company declared the dividend, read from its own 8-K filing or the press release filed with it. US common stocks only; left out when no filing we read states it. */
  declaration_date?: string;
  /** First day the share trades without the dividend. */
  ex_date: string;
  /** Day it is paid. Left out when not known. */
  pay_date?: string;
  /** Day the holder must be on record. Left out when not known. */
  record_date?: string;
  /** `regular` or `special`, given only when the company's 8-K says so. Left out when it does not say. */
  type?: DividendsCalendarEntryType;
}
export interface EquityDividends {
  /** Newest ex-date first. May include announced future rows. */
  dividends: Array<EquityDividend>;
  /** How often dividends are paid, computed by Narwhal from the newest seven past ex-dates: `monthly`, `quarterly`, `semiannual` or `annual` when the average gap fits and at least two gaps in three are close to it, otherwise `irregular`. The same on every page. Left out with fewer than three past ex-dates and when the next payment is long overdue. */
  frequency?: EquityDividendsFrequency;
  /** Canonical listing id. */
  id: string;
  /** Pass as `cursor` for the next page; null on the last page. */
  next_cursor?: string;
  /** Never sent: every account gets the full history. */
  start?: string;
  readonly meta: ResponseMeta;
}
export interface EquityEarning {
  /** Report day (today or earlier at the exchange). */
  date: string;
  /** Reported earnings per share on the market data basis, which can differ from the filings EPS in `eps_ttm` of the valuation. Left out until it is reported. */
  eps_actual?: Decimal;
  /** Analysts' earnings per share estimate. Left out when there is none. */
  eps_estimate?: Decimal;
  /** The annual, semiannual or quarterly report in our filings that covers this report: pass it to `GET /v1/filings/{filing_id}/financials/as-reported` for its figures (not Taiwan). Left out when the company has no filings match and when no report fits the date. */
  filing_id?: string;
  /** `eps_actual` minus `eps_estimate`, rounded to 2 places. */
  surprise?: Decimal;
  /** `surprise` as a percent of the estimate (8.31 means 8.31%), 2 places. */
  surprise_percent?: Decimal;
  /** When in the day it reports. Left out when not known. */
  time?: EquityEarningTime;
}
export interface EquityEarnings {
  /** Past reports only, newest first. Upcoming report dates are not included yet. */
  earnings: Array<EquityEarning>;
  /** Canonical listing id. */
  id: string;
  /** Pass as `cursor` for the next page; null on the last page. */
  next_cursor?: string;
  /** Never sent: every account gets the full history. */
  start?: string;
  readonly meta: ResponseMeta;
}
export interface EquityFailsToDeliverPoint {
  /** The CUSIP the SEC lists the fails under. */
  cusip: string;
  /** The issue description the SEC lists. */
  description: string;
  /** The price the SEC lists, as it prints it; null where it prints none. */
  price?: Decimal;
  /** Shares failed to deliver (the net balance of fails at the settlement day). */
  quantity: Decimal;
  /** The settlement day. */
  settlement_date: string;
}
export interface EquityMover {
  /** Change since the previous close, in percent (31.4 means 31.4%), 2 places. */
  change_percent: Decimal;
  /** Canonical listing id. */
  id: string;
  /** Company or fund name. */
  name: string;
  /** Latest price, in US dollars. */
  price: Decimal;
  /** Ticker on that exchange. */
  symbol: string;
  /** Shares traded today. */
  volume: Decimal;
}
export interface EquityMovers {
  /** The ranking asked for. */
  direction: MoversDirection;
  /** The market ranked. */
  market: string;
  /** Up to 25, best first. Only ordinary shares and ETFs priced at $1 or more, with at least 100,000 shares and $1 million traded today. */
  movers: Array<EquityMover>;
  /** When the newest price in the list was valid (UTC). */
  timestamp: string;
  readonly meta: ResponseMeta;
}
export interface EquityPeer {
  /** Canonical listing id. */
  id: string;
  /** Name of the company. */
  name: string;
  /** Ticker on that exchange. */
  symbol: string;
}
export interface EquityPrice {
  /** Average shares traded a session over the last 30 finished sessions, rounded to a whole share. Single-stock route only. `null` with fewer than 30 sessions or a session without a volume. */
  avg_volume_30d?: Decimal;
  /** `price` minus `previous_close`. Left out with `previous_close`. */
  change?: Decimal;
  /** Change since `previous_close`, in percent (1.5 means 1.5%). */
  change_percent?: Decimal;
  /** Currency of every price field. Pence are converted to pounds. */
  currency: string;
  /** Highest price of that day so far. Same rules as `day_open`. */
  day_high?: Decimal;
  /** Lowest price of that day so far. Same rules as `day_open`. */
  day_low?: Decimal;
  /** Open of the trading day `price` belongs to, in `currency`. Single-stock route only. `null` when not known and on delayed prices. */
  day_open?: Decimal;
  /** Highest daily high of the last 52 weeks, in `currency`, from finished sessions and the current price. Single-stock route only (not sent by the batch route). `null` when the daily bars start less than about a year back. */
  high_52w?: Decimal;
  /** Canonical listing id. */
  id: string;
  /** Lowest daily low of the last 52 weeks. Same rules as `high_52w`. */
  low_52w?: Decimal;
  /** State of the listing's exchange when you asked: pre, open, post or closed. Only US exchanges have pre and post. */
  market_session: EquityMarketSession;
  /** Previous session's close. Left out when it is not known. */
  previous_close?: Decimal;
  /** Last price, in `currency`. */
  price: Decimal;
  /** True when the price is older than 15 minutes while the exchange is open, or could not be refreshed. A closed market is never stale. */
  stale: boolean;
  /** Ticker on that exchange. */
  symbol: string;
  /** When the price was valid (UTC, whole seconds). */
  timestamp: string;
  /** Shares traded today. Left out when it is not known. */
  volume?: Decimal;
  readonly meta: ResponseMeta;
}
export interface EquityPriceError {
  /** not_found: no such listing. not_covered: the exchange has no prices yet. upstream_busy: the price could not be fetched now; try again shortly. */
  code: MarketPriceErrorCode;
  /** The id as it was asked for. */
  id: string;
}
export interface EquityPrices {
  /** Ids that returned no price. They are not charged. */
  errors: Array<EquityPriceError>;
  /** One price per id that resolved, by id. */
  prices: Array<EquityPrice>;
  readonly meta: ResponseMeta;
}
export interface EquityProfile {
  /** Business address the company gives the SEC. */
  address?: BusinessAddress;
  /** The company's SEC Central Index Key, ten digits. */
  cik?: string;
  /** The company's filings id, when the listing matches one cleanly. */
  company_id?: string;
  /** FIGI of the security across one country's exchanges. */
  composite_figi?: string;
  /** Country of the listing, three letters. */
  country?: string;
  currency: string;
  /** FIGI of this listing (OpenFIGI). */
  figi?: string;
  /** Canonical listing id. */
  id: string;
  /** Industry. Left out for Japan listings. */
  industry?: string;
  /** ISIN. */
  isin?: string;
  /** Delisted names only: the last day our symbol list carried it (YYYY-MM-DD). */
  last_listed_on?: string;
  /** Our own copy of the company's logo. Left out when we have none. */
  logo_url?: string;
  /** The exchange's four-letter code. */
  mic: string;
  name: string;
  /** Up to 8 companies of the same industry in the same country, nearest market capitalisation first. United States and Korea listings with a market capitalisation; left out otherwise. */
  peers?: Array<EquityPeer>;
  /** Sector. Left out for Japan listings, which carry no profile text. */
  sector?: string;
  /** FIGI of the share class across every country. */
  share_class_figi?: string;
  /** SEC industry code (SIC), for companies that file with the SEC. */
  sic_code?: string;
  /** The SEC's name for `sic_code`. */
  sic_description?: string;
  /** The Standard Industrial Classification division `sic_code` belongs to. */
  sic_sector?: string;
  /** `delisted` for a name that left its exchange's list. Its profile has no sector, website or peers, and its price routes answer 404. */
  status?: EquityProfileStatus;
  /** Ticker on that exchange. */
  symbol: string;
  type: EquityType;
  /** The company's website. Left out for Japan listings. */
  website?: string;
  readonly meta: ResponseMeta;
}
export interface EquityRiskPremium {
  as_of: string;
  basis: EquityRiskPremiumBasis;
  country: string;
  country_default_spread: Decimal;
  country_risk_premium: Decimal;
  mature_erp: Decimal;
  methodology_url?: string;
  total_erp: Decimal;
  unit: string;
  volatility_ratio?: Decimal;
  readonly meta: ResponseMeta;
}
export interface EquityRiskPremiumBasis {
  country_default_spread: CostEquityRiskPremiumBasis;
  country_risk_premium: CostEquityRiskPremiumBasis;
  mature_erp: CostEquityRiskPremiumBasis;
  total_erp: CostEquityRiskPremiumBasis;
  volatility_ratio: CostEquityRiskPremiumBasis;
}
export interface EquityRiskPremiumHistoryResponse {
  country: string;
  /** Pass as cursor to read the next page. Always sent; null on the last page. */
  next_cursor?: string;
  observations: Array<EquityRiskPremium>;
  readonly meta: ResponseMeta;
}
export interface EquityRiskPremiumList {
  countries: Array<EquityRiskPremium>;
  readonly meta: ResponseMeta;
}
export interface EquitySearchResult {
  /** The company's SEC Central Index Key, ten digits. */
  cik?: string;
  /** The company's filings id, when the listing matches one cleanly. */
  company_id?: string;
  /** FIGI of the security across one country's exchanges. */
  composite_figi?: string;
  /** Country of the listing, three letters. */
  country?: string;
  currency: string;
  /** FIGI of this listing (OpenFIGI). */
  figi?: string;
  /** Canonical listing id. */
  id: string;
  /** ISIN. */
  isin?: string;
  mic: string;
  name: string;
  /** FIGI of the share class across every country. */
  share_class_figi?: string;
  /** Sent with a lookup by `isin`, `figi` or `cik`, which carries the identifiers. */
  status?: EquityProfileStatus;
  symbol: string;
  type: EquityType;
}
export interface EquitySearchResults {
  /** Pass it back to read the next page. Null on the last page. */
  next_cursor?: string;
  /** At most 50 a page. */
  results: Array<EquitySearchResult>;
  readonly meta: ResponseMeta;
}
export interface EquityShortHistory {
  dataset?: EquityShortHistoryDataset;
  /** Newest settlement day first. */
  fails_to_deliver?: Array<EquityFailsToDeliverPoint>;
  /** Canonical listing id. */
  id: string;
  /** Pass as `cursor` for the next page; null on the last page. */
  next_cursor?: string;
  /** Newest settlement date first. */
  short_interest?: Array<EquityShortInterestPoint>;
  /** Newest trading day first. */
  short_volume?: Array<EquityShortVolumePoint>;
  source?: EquityShortHistorySource;
  readonly meta: ResponseMeta;
}
export interface EquityShortInterest {
  /** FINRA's average daily share volume. Left out when FINRA gives none. */
  average_daily_volume?: Decimal;
  /** `short_shares` against `previous_short_shares` in percent (10.03 means 10.03%), 2 places. Left out when the previous figure is 0. */
  change_percent?: Decimal;
  /** `short_shares` divided by `average_daily_volume`, 2 places. Null when the volume is 0: FINRA writes 999.99 there as a placeholder, and it is not sent. */
  days_to_cover?: Decimal;
  /** Canonical listing id. */
  id: string;
  /** The same figure at the previous settlement date. */
  previous_short_shares: Decimal;
  /** True when FINRA marked the row revised or we saw its figures change. */
  revised: boolean;
  /** The day the positions are as of: the 15th or the last day of a month, moved back to a business day. */
  settlement_date: string;
  /** Shares sold short and not covered at the settlement date, whole shares. */
  short_shares: Decimal;
  /** Where the figures come from. */
  source?: string;
  readonly meta: ResponseMeta;
}
export interface EquityShortInterestPoint {
  /** FINRA's average daily share volume. Left out when FINRA gives none. */
  average_daily_volume?: Decimal;
  /** Change in percent, 2 places. Left out when the previous figure is 0. */
  change_percent?: Decimal;
  /** Days to cover, 2 places; null when the volume is 0. */
  days_to_cover?: Decimal;
  /** The figure at the previous settlement date. */
  previous_short_shares: Decimal;
  /** True when the row was revised. */
  revised: boolean;
  /** The day the positions are as of. */
  settlement_date: string;
  /** Shares sold short, whole shares. */
  short_shares: Decimal;
}
export interface EquityShortVolumePoint {
  /** The reporting facilities FINRA lists for the row, as it writes them (for example `B,Q,N`). */
  markets: string;
  /** The part of `short_volume` that was short exempt. */
  short_exempt_volume: Decimal;
  /** Shares sold short in trades reported to FINRA's facilities that day, as FINRA prints it (decimals where it counts fractional shares). */
  short_volume: Decimal;
  /** `short_volume` over `total_volume` in percent, 2 places; null when the total is 0. */
  short_volume_percent?: Decimal;
  /** All shares in trades reported to FINRA's facilities that day. Exchange volume is not in it. */
  total_volume: Decimal;
  /** The trading day. */
  trade_date: string;
}
export interface EquitySplit {
  /** First day the shares trade split-adjusted. */
  date: string;
  /** `ratio` as one number, computed by Narwhal: new shares divided by old, up to 8 places (10:1 is "10", 1:10 is "0.1"). Multiply a share count from before the split by it. */
  factor?: Decimal;
  /** New shares for old: 10:1 gives ten shares for each one held; 1:10 is a reverse split. */
  ratio: string;
}
export interface EquitySplits {
  /** Canonical listing id. */
  id: string;
  /** Newest first. */
  splits: Array<EquitySplit>;
  /** Never sent: every account gets the full history. */
  start?: string;
  readonly meta: ResponseMeta;
}
export interface EquitySymbolList {
  /** The exchange asked for. */
  mic: string;
  /** Pass it back to read the next page. Null on the last page. */
  next_cursor?: string;
  /** Listings in the order of their ids, at most 1,000 a page. */
  symbols: Array<ListedSecurity>;
  readonly meta: ResponseMeta;
}
export interface EquityTechnicals {
  /** The `sar` acceleration factor used. */
  acceleration?: string;
  /** The bars are adjusted for splits and dividends, as the bars route's are with adjusted=true. */
  adjusted: boolean;
  /** The `stochrsi` %D average used. */
  fast_dperiod?: number;
  /** The `stochastic` fast %K window used. */
  fast_kperiod?: number;
  /** The `macd` fast period used. */
  fast_period?: number;
  function: EquitiesGetTechnicalsFunction;
  /** Canonical listing id. */
  id: string;
  /** The `sar` largest acceleration factor used. */
  maximum?: string;
  /** The formula and the seed of each function. */
  methodology_url?: string;
  /** Pass as `cursor` for the next page; null on the last page. */
  next_cursor?: string;
  /** The `period` used. For the single-period functions. */
  period?: number;
  /** The `macd` signal period used. */
  signal_period?: number;
  /** The `stochastic` %D average used. */
  slow_dperiod?: number;
  /** The `stochastic` slow %K average used. */
  slow_kperiod?: number;
  /** The `macd` slow period used. */
  slow_period?: number;
  /** Never sent: every account gets the full history. */
  start?: string;
  /** Oldest first, one row for each session from the first bar that has every field of the function (a value needs bars before it: `period` for an average, `period` + 1 for `rsi` and `atr`). Up to 5,000 rows a page. */
  values: Array<TechnicalValue>;
  readonly meta: ResponseMeta;
}
export interface EquityValuation {
  /** Cash and cash equivalents of the same balance sheet, whole units of the reporting currency. Shown whenever `total_debt` is. */
  cash?: Decimal;
  /** The company in our filings that the listing matches. */
  company_id: string;
  /** Currency of `market_cap` and of the price behind `pe_ratio`. */
  currency: string;
  /** Balance sheet date of `total_debt` and `cash`. Shown whenever they are. */
  debt_as_of?: string;
  /** Dividends declared per share of the main common class over the last 12 months, in the reporting currency. Shown whenever it can be worked out. */
  dividend_per_share_ttm?: Decimal;
  /** Dividends per share of the last 12 months over the latest price, in percent (0.71 means 0.71%), 2 places. Left out when no dividend is on file for those 12 months (a company that pays none included), when a split happened after `dividends_period_end`, when the dividends are in another currency than `currency`, and for a depositary receipt. */
  dividend_yield?: Decimal;
  /** End of the newest quarter in `dividend_per_share_ttm`. Shown whenever it is. */
  dividends_period_end?: string;
  /** Computed by Narwhal: `market_cap` plus `total_debt` minus `cash`, in `currency`, whole units. Can be negative. Lease liabilities, non-controlling interests, preferred shares and short-term investments are not counted, so it can differ from the `enterprise_value` of the company screener, which counts those it holds. US companies only for now. Left out whenever `market_cap`, `total_debt` or `cash` is, for banks and insurers, and when the balance sheet is in another currency than `currency`. */
  enterprise_value?: Decimal;
  /** End of the newest quarter in `eps_ttm`. Shown whenever `eps_ttm` is. */
  eps_period_end?: string;
  /** Trailing 12-month diluted EPS from company filings (GAAP or IFRS as reported); the fourth quarter is the annual figure minus the first three. Shown whenever it can be worked out; left out for a listing that is another class of the company. It can differ from the `eps_actual` of stock earnings, which is on the market data basis. */
  eps_ttm?: Decimal;
  /** Balance sheet date of `total_equity`. Shown whenever it is. */
  equity_as_of?: string;
  /** Canonical listing id. */
  id: string;
  /** Latest price times `shares_outstanding`, in `currency`, whole units. For a company with several share classes, this is the price times the shares of all classes (the cover-page total of its newest 10-K or 10-Q). For a company whose class B shares pair with operating company units, this is the value as if every unit were exchanged. Left out when a split happened after `shares_as_of`, when the company has several share classes and its cover page gives no count for each, for a depositary receipt (a receipt is not one ordinary share) and for a foreign filer (its 20-F has no cover count we read). Korea has no market cap yet: its listings show P/E only for now. */
  market_cap?: Decimal;
  /** Price to book: `market_cap` divided by `total_equity`, 2 places. Left out whenever `market_cap` is, when total equity is 0 or negative, and when it is reported in another currency than `currency`. */
  pb_ratio?: Decimal;
  /** Latest price divided by `eps_ttm`, 2 places. Left out when `eps_ttm` is negative or under 0.01, when the reporting currency is not `currency`, when a split happened after `eps_period_end`, and for a depositary receipt. */
  pe_ratio?: Decimal;
  /** Price to sales: `market_cap` divided by `revenue_ttm`, 2 places. Left out whenever `market_cap` is, when revenue is not above 0, and when it is reported in another currency than `currency`. */
  ps_ratio?: Decimal;
  /** End of the newest quarter in `revenue_ttm`. Shown whenever it is. */
  revenue_period_end?: string;
  /** Revenue of the last 12 months from company filings, whole units of the reporting currency (the fourth quarter is the annual figure minus the first three). Left out when no four quarters or full year are on file and for a listing that is another class of the company. */
  revenue_ttm?: Decimal;
  /** Date `shares_outstanding` is counted at. Shown whenever the count is. */
  shares_as_of?: string;
  /** Shares outstanding of the company's main common share class, or the total of all classes where the cover page of its newest 10-K or 10-Q gives a count for each. Left out for a listing that is another class, such as a preferred line, which has no count here. */
  shares_outstanding?: Decimal;
  /** When the price behind the answer was valid (UTC). */
  timestamp: string;
  /** Short-term plus long-term borrowings of the latest balance sheet, without lease liabilities, whole units of the reporting currency. US companies only for now. Left out for banks and insurers, and unless the latest balance sheet on file gives both the debt and the cash. */
  total_debt?: Decimal;
  /** Total equity of the latest balance sheet, including non-controlling interests, whole units of the reporting currency. Can be negative. */
  total_equity?: Decimal;
  readonly meta: ResponseMeta;
}
export interface EquityValuationHistory {
  /** The company in our filings that the listing matches. */
  company_id: string;
  /** Currency of every price and market cap. */
  currency: string;
  /** Canonical listing id. */
  id: string;
  /** One point per fiscal period end of the company, oldest first. Each is worked out from the figures filed for that period and the price on that day, not from what was known then: a later restatement is in it. A period without a price, or without any figure, has no point. */
  points: Array<EquityValuationPoint>;
  /** Never sent: every account gets the full history. */
  start?: string;
  readonly meta: ResponseMeta;
}
export interface EquityValuationPoint {
  /** A fiscal period end of the company (quarter or year end): every figure in the point is as of this day. */
  date: string;
  /** Dividends per share of the four quarters ending on `date` over `price`, in percent (0.71 means 0.71%), 2 places. Left out when no dividend is on file for those quarters, they are not in `currency`, and for a depositary receipt. */
  dividend_yield?: Decimal;
  /** `price` times the share count nearest to `date` (counted from 130 days before to 45 days after it), on today's share basis, whole units of `currency`. Left out when there is no such count, for several share classes without a count for each, and for a depositary receipt or foreign filer. */
  market_cap?: Decimal;
  /** `market_cap` over total equity of the balance sheet dated `date`, 2 places. Left out whenever `market_cap` is, or the equity is not on file, not above 0 or not in `currency`. */
  pb_ratio?: Decimal;
  /** `price` over diluted EPS of the four quarters ending on `date`, 2 places. Left out when EPS is negative or under 0.01, not reported in `currency`, or the four quarters (or the year) ending on `date` are not on file, and for a depositary receipt. */
  pe_ratio?: Decimal;
  /** Closing price on `price_date`, in `currency`, adjusted for splits only (never for dividends), so it is on today's share basis. */
  price?: Decimal;
  /** Last trading day on or before `date` (at most 7 days earlier) the price is from. */
  price_date?: string;
  /** `market_cap` over revenue of the four quarters ending on `date`, 2 places. Left out whenever `market_cap` is, or the revenue is not on file, not above 0 or not in `currency`. */
  ps_ratio?: Decimal;
}
export interface EventDetail {
  country: string;
  cursor: string;
  event_id: string;
  family: DeliveryFamily;
  /** Holiday events only. */
  holiday_generation?: number;
  /** Holiday events only. */
  holiday_year?: number;
  recorded_at: string;
  /** The release, on release events. */
  release_id?: string;
  /** The changed resource. Left out on release events, which carry `release_id`. */
  resource_id?: string;
  /** Version of the changed resource: the `version_id` used to read that version of the data. */
  resource_version?: string;
  type: string;
  readonly meta: ResponseMeta;
}
export interface EventsPage {
  cursor: string;
  events: Array<DeliveryEvent>;
  /** Pass as cursor to read the next page. Always sent; null on the last page. */
  next_cursor?: string;
  readonly meta: ResponseMeta;
}
export interface ExchangeClosure {
  closes_at?: string;
  date: string;
  day_type: ExchangeClosureDayType;
  holiday_key: string;
  local_name?: string;
  mic: string;
  name: string;
  opens_at?: string;
  segment?: string;
  status: ExchangeClosureStatus;
  type?: string;
}
export interface ExchangeClosures {
  closures: Array<ExchangeClosure>;
  mic: string;
  name: string;
  sessions: Array<ExchangeSession>;
  timezone: string;
  readonly meta: ResponseMeta;
}
export interface ExchangeList {
  exchanges: Array<ExchangeListing>;
  source: string;
  readonly meta: ResponseMeta;
}
export interface ExchangeListing {
  calendar_years: Array<number>;
  mic: string;
  name: string;
  sessions: Array<ExchangeSession>;
  timezone: string;
}
export interface ExchangeSession {
  closes_at: string;
  days: Array<ExchangeSessionDaysItem>;
  name: string;
  opens_at: string;
  phase: ExchangeSessionPhase;
  valid_from: string;
}
export interface ExchangeStatusAnswer {
  at?: string;
  closes_at?: string;
  day_type?: ExchangeStatusAnswerDayType;
  exchanges?: Array<ExchangeStatusItem>;
  holiday_calendar?: ExchangeStatusAnswerHolidayCalendar;
  holiday_key?: string;
  mic?: string;
  name?: string;
  next_open_at?: string;
  reason?: ExchangeStatusAnswerReason;
  session?: ExchangeSessionPhase;
  source: string;
  status?: ExchangeOpenState;
  timezone?: string;
  readonly meta: ResponseMeta;
}
export interface ExchangeStatusItem {
  at: string;
  closes_at?: string;
  day_type: ExchangeStatusAnswerDayType;
  holiday_calendar: ExchangeStatusAnswerHolidayCalendar;
  holiday_key?: string;
  mic: string;
  name: string;
  next_open_at?: string;
  reason?: ExchangeStatusAnswerReason;
  session?: ExchangeSessionPhase;
  status: ExchangeOpenState;
  timezone: string;
}
export interface ExtremeEvent {
  /** When the venues were last checked. */
  as_of?: string;
  /** The crude oil benchmark: wti, brent, urals or dubai. Sent on crude oil only; a crude oil row without it is crude oil as a whole. */
  benchmark?: CommodityBenchmark;
  closes_at?: string;
  /** Stable key for the commodity, the same on spot, futures, predictions and physical prices, for example gold or crude-oil. Use it to join them. Sent only when the market is on a commodity price. */
  commodity_key?: string;
  down: Array<ExtremeLevel>;
  event_id: string;
  observation: ExtremeObservation;
  /** Currency the price is in, when `unit` combines it with the unit, for example USD for usd_per_barrel. */
  price_currency?: string;
  question: string;
  /** Economic calendar release this market resolves on, only when Narwhal publishes that release. */
  release_id?: string;
  resolution: string;
  resolves_at?: string;
  /** Narwhal endpoint that publishes the official value; not part of this API. */
  resolves_with?: string;
  /** The venues' results with each market's outcome, on settled and void events as soon as the venues report them. */
  result?: PredictionResult;
  /** Sent on upcoming, trading and closed events. On upcoming and trading events, true after more than 3 minutes without a venue check or when the stored snapshot was already stale. On those events, no probabilities are sent after more than 30 minutes without a venue check, if no check time is recorded, or if the stored snapshot had no live quotes. In that case, every `quotes` list is empty and every venue is excluded. The exclusion reason is stale unless the venue already has another reason. A closed event also sends no probabilities if it had no live quotes when it closed. Closed events are stale only when their stored snapshot was already stale; elapsed time never makes them stale. Do not trade on stale events. Absent on settled and void events. */
  stale?: boolean;
  status: PredictionEventStatus;
  topic_id: string;
  /** Combined unit text such as usd_per_barrel. */
  unit?: string;
  /** Canonical lowercase name of the unit, the same on every surface that uses it, for example barrel, troy_ounce, mmbtu or tonne. `unit` keeps the source's wording. */
  unit_key?: string;
  up: Array<ExtremeLevel>;
  venues: Array<PredictionVenue>;
  window: ExtremeWindow;
  readonly meta: ResponseMeta;
}
export interface ExtremeLevel {
  key: string;
  level: Decimal;
  probability?: string;
  quotes: Array<Quote>;
}
export interface ExtremeWindow {
  end: string;
  start: string;
}
export interface FedProjection {
  /** The central tendency leaves out the three highest and three lowest. */
  central_tendency_high: Decimal;
  central_tendency_low: Decimal;
  median: Decimal;
  /** The year projected, or longer_run. */
  period: string;
  /** The range holds every participant's projection. */
  range_high: Decimal;
  range_low: Decimal;
  /** Real GDP growth and the two inflation rates are fourth quarter on fourth quarter changes; the unemployment rate is the fourth quarter average; the federal funds rate is the midpoint of the projected target range at the end of the year. */
  variable: FedProjectionVariable;
}
export interface FedProjectionMeeting {
  /** The day the projections were released. */
  meeting_date: string;
  projections: Array<FedProjection>;
  /** The Federal Reserve page the table was read from. */
  source_url: string;
}
export interface FedProjections {
  country: string;
  /** The day the projections were released. */
  meeting_date: string;
  projections: Array<FedProjection>;
  source: string;
  /** The Federal Reserve page the table was read from. */
  source_url: string;
  unit: string;
  readonly meta: ResponseMeta;
}
export interface FedProjectionsHistory {
  country: string;
  meetings: Array<FedProjectionMeeting>;
  source: string;
  unit: string;
  readonly meta: ResponseMeta;
}
export interface FinancialRow {
  currency?: string;
  derived?: Array<string>;
  end: string;
  fh?: number;
  /** The day the filing named by `form` was filed, as the registry dates it (for US filers the SEC's filing date). With `version=first_reported` or `as_of`, the figures in the row were public from this day. */
  filed?: string;
  form?: string;
  fq?: number;
  fy: number;
  /** Computed by Narwhal, with `period=ttm` or `growth=true`: percent change of each item against the row of the same period ending a year earlier, from the two rows' figures, as decimal strings (2 places), measured against the size of the earlier value (a smaller loss is a positive change). Left out when that earlier row is not held; an item is left out when either row lacks it, its earlier value is zero or the two are in different currencies. */
  growth?: Record<string, string>;
  /** Items for which a later filing gives a different figure than the one in the row (the figure in the period's own annual report). Keyed by item name; each value is the newest later figure, a restatement or a re-cut of the period, and the id of the filing it comes from. An item no later filing changed is not listed, and neither is a later figure that measures something else (a cash flow opening balance given for a balance sheet line). Left out when no item has one, and with `version=first_reported`. */
  restated?: Record<string, RestatedFigure>;
  /** Line-item search only, for a company concept name in `line_items`: the unit of each concept figure in the row (`USD`, `shares`, `USD/shares`, `pure`). Left out when no concept figure is in the row. */
  units?: Record<string, string>;
  items: Record<string, Decimal>;
}
export interface Financials {
  annual?: Array<FinancialRow>;
  as_of?: string;
  basis?: FinancialsBasis;
  currency?: string;
  from_fy?: number;
  id: string;
  quarterly?: Array<FinancialRow>;
  segments?: Array<SegmentValue>;
  /** End dates, newest first, of the periods whose own report has not been read for segments yet. Their figures as filed are missing, which is not the same as filing none; any rows they have are `restated_only`, from later filings. */
  segments_unread?: Array<string>;
  semiannual?: Array<FinancialRow>;
  ttm?: Array<FinancialRow>;
  readonly meta: ResponseMeta;
}
export interface FindDatesOfficial {
  country: string;
  dates: Array<string>;
  status: HijriOfficialStatus;
}
export interface FindDatesResponse {
  calendar: CalendarSystem;
  dates: Array<string>;
  /** Only `hindu`, only when true: the tithi is skipped, at no sunrise. `dates` is then the one civil day it runs in, the day whose sunrise last came before the tithi begins (Ugadi 2026, a skipped pratipada, is 2026-03-19). Where the Sun does not rise or set, the request is refused with 422 no_sunrise. */
  kshaya?: boolean;
  method: string;
  official?: FindDatesOfficial;
  readonly meta: ResponseMeta;
}
export interface ForecastValue {
  value: Decimal;
  year: number;
}
export interface Forecasts {
  country: string;
  edition: string;
  indicator: ForecastIndicator;
  publisher?: string;
  unit: string;
  values: Array<ForecastValue>;
  readonly meta: ResponseMeta;
}
export interface FundAssetClassWeight {
  asset_class: CompanyFundAssetClass;
  /** Weight. In percent: 0.03 means 0.03%. */
  percent_of_net_assets: Decimal;
}
export interface FundCountryWeight {
  /** Country code the fund reports, two letters; XX where it reports none. */
  country: string;
  /** Weight. In percent: 0.03 means 0.03%. */
  percent_of_net_assets: Decimal;
}
export interface FundDistribution {
  /** Distribution per share, in `currency`. */
  amount: Decimal;
  /** Currency of `amount`. */
  currency: string;
  /** Names the fields Narwhal computed rather than took from the data source; left out on a row from the source. `["amount"]` marks a capital gain row added from the fund's annual report (SEC N-CSR financial highlights) for an ex-date where the source lists only the income part of the year's distribution. */
  derived?: Array<string>;
  /** First day the fund trades without the distribution. */
  ex_date: string;
  /** What the distribution is. Left out where the source does not say. */
  kind?: FundDistributionKind;
  /** Day it is paid. Left out when not known. */
  pay_date?: string;
  /** Day the holder must be on record. Left out when not known. */
  record_date?: string;
}
export interface FundDistributions {
  /** Newest ex-date first. */
  distributions: Array<FundDistribution>;
  /** How often dividends are paid, computed by Narwhal from the newest seven past ex-dates: `monthly`, `quarterly`, `semiannual` or `annual` when the average gap fits and at least two gaps in three are close to it, otherwise `irregular`. The same on every page. Left out with fewer than three past ex-dates and when the next payment is long overdue. */
  frequency?: EquityDividendsFrequency;
  /** Canonical fund id. */
  id: string;
  /** Pass as `cursor` for the next page; null on the last page. */
  next_cursor?: string;
  /** Never sent: every account gets the full history. */
  start?: string;
  readonly meta: ResponseMeta;
}
export interface FundEtfPrice {
  readonly kind: "FundEtfPrice";
  /** `price` minus `previous_close`. Left out with `previous_close`. */
  change?: Decimal;
  /** Change since `previous_close`, in percent (1.5 means 1.5%). */
  change_percent?: Decimal;
  /** Currency of every price field. Pence are converted to pounds. */
  currency: string;
  /** Canonical listing id. */
  id: string;
  /** State of the listing's exchange when you asked: pre, open, post or closed. Only US exchanges have pre and post. */
  market_session: EquityMarketSession;
  /** Previous session's close. Left out when it is not known. */
  previous_close?: Decimal;
  /** Last price, in `currency`. */
  price: Decimal;
  /** True when the price is older than 15 minutes while the exchange is open, or could not be refreshed. A closed market is never stale. */
  stale: boolean;
  /** Ticker on that exchange. */
  symbol: string;
  /** When the price was valid (UTC, whole seconds). */
  timestamp: string;
  /** Always `etf` for a price with a `price` field. */
  type: string;
  /** Shares traded today. Left out when it is not known. */
  volume?: Decimal;
  readonly meta: ResponseMeta;
}
export interface FundHolding {
  amendment?: boolean;
  as_of: string;
  asset_category: string;
  asset_class: CompanyFundAssetClass;
  balance?: Decimal;
  balance_unit?: CompanyFundBalanceUnit;
  company?: string;
  company_id?: string;
  country?: string;
  currency?: string;
  debt?: DebtTerms;
  derivative_type?: string;
  exchange_rate?: Decimal;
  fair_value_level?: CompanyFundFairValueLevel;
  filed: string;
  filing_id: string;
  form: string;
  isin?: string;
  issuer: string;
  issuer_type?: string;
  lei?: string;
  percent_of_net_assets?: Decimal;
  position?: CompanyFundPosition;
  restricted?: boolean;
  securities_lending?: SecuritiesLending;
  ticker?: string;
  title?: string;
  value?: Decimal;
  value_currency?: string;
}
export interface FundHoldingsPage {
  as_of?: string;
  built_at?: string;
  composition: Array<Composition>;
  currency?: string;
  fund?: FundTotals;
  holdings: Array<FundHolding>;
  id: string;
  listings: Array<string>;
  name?: string;
  net_assets?: Decimal;
  /** Pass as cursor to read the next page. Always sent; null on the last page. */
  next_cursor?: string;
  period?: string;
  periods: Array<string>;
  registrant?: string;
  registrant_id?: string;
  returned: number;
  tickers: Array<string>;
  total_holdings?: number;
  truncated?: boolean;
  readonly meta: ResponseMeta;
}
export interface FundNavPrice {
  readonly kind: "FundNavPrice";
  /** `nav` minus `previous_nav`. Left out with `previous_nav`. */
  change?: Decimal;
  /** Change since `previous_nav`, in percent (1.5 means 1.5%). */
  change_percent?: Decimal;
  /** Currency of every amount. */
  currency: string;
  /** The day the NAV is for (YYYY-MM-DD). */
  date: string;
  /** Canonical fund id. */
  id: string;
  /** Net asset value per share, in `currency`. */
  nav: Decimal;
  /** The NAV of the day before. Left out when it is not known. */
  previous_nav?: Decimal;
  /** True when the NAV is older than the next business day after its date, or could not be refreshed. */
  stale: boolean;
  /** The fund's ticker. */
  symbol: string;
  /** Always `mutual_fund` for a NAV. */
  type: string;
  readonly meta: ResponseMeta;
}
export interface FundPerformance {
  /** Day of the close the returns end on. */
  as_of: string;
  /** Currency the returns are measured in. */
  currency: string;
  /** Names the fields Narwhal computed. */
  derived: Array<string>;
  /** Last five years, in percent a year. */
  five_year_annualized?: Decimal;
  /** Last month, in percent. */
  one_month?: Decimal;
  /** Last year, in percent. */
  one_year?: Decimal;
  /** For each return sent, the day of the close it is measured from. */
  start_dates: Record<string, string>;
  /** Last three months, in percent. */
  three_month?: Decimal;
  /** Last three years, in percent a year. */
  three_year_annualized?: Decimal;
  /** Since the last close of the year before, in percent. */
  year_to_date?: Decimal;
}
export interface FundPortfolio {
  /** The day the holdings are as of. */
  as_of: string;
  /** Net assets by asset class, largest first. */
  asset_class_weights?: Array<FundAssetClassWeight>;
  /** Net assets held by country, largest first. Left out when the report cannot be added up whole. */
  country_weights?: Array<FundCountryWeight>;
  /** Currency of `net_assets` and of each holding's `value`. */
  currency?: string;
  /** Names the fields Narwhal computed from the report's holdings. */
  derived: Array<string>;
  /** The day the report was filed. */
  filed: string;
  /** The report. */
  filing_id: string;
  /** Holdings in the report. */
  holdings_count: number;
  /** Net assets of the whole fund, all share classes together. */
  net_assets?: Decimal;
  /** Net assets held in shares whose industry is not known. Sent with `sector_weights`. In percent: 0.03 means 0.03%. */
  sector_unclassified_percent?: Decimal;
  /** Net assets held in shares, by the industry of the company, largest first. Left out for a fund without shares, or when the report cannot be added up whole. */
  sector_weights?: Array<FundSectorWeight>;
  /** The ten largest holdings by weight, largest first. */
  top_holdings: Array<FundTopHolding>;
}
export interface FundPriceError {
  /** not_found: no such listing. not_covered: the exchange has no prices yet. upstream_busy: the price could not be fetched now; try again shortly. */
  code: MarketPriceErrorCode;
  /** The id as it was asked for. */
  id: string;
}
export interface FundPrices {
  /** Ids that returned no price. They are not charged. */
  errors: Array<FundPriceError>;
  /** One price per id that resolved, by id. */
  prices: Array<FundPriceItem>;
  readonly meta: ResponseMeta;
}
export interface FundProfile {
  /** Country of the fund, three letters. */
  country?: string;
  currency: string;
  /** Canonical fund id. */
  id: string;
  /** The exchange's four-letter code. Left out for a mutual fund (no exchange). */
  mic?: string;
  name: string;
  /** Total returns. ETFs only. */
  performance?: FundPerformance;
  /** Net assets, the ten largest holdings and weights by asset class, country and sector. */
  portfolio?: FundPortfolio;
  /** Fees, turnover and inception date of this share class, from its prospectus. */
  prospectus?: FundProspectus;
  /** Fund family and kinds, from the SEC's Form N-CEN. */
  registration?: FundRegistration;
  /** The fund's ticker. */
  symbol: string;
  type: FundType;
  readonly meta: ResponseMeta;
}
export interface FundProspectus {
  /** Fees of the funds this fund holds, a year. In percent: 0.03 means 0.03%. */
  acquired_fund_fees?: Decimal;
  /** Date of the prospectus. */
  as_of: string;
  /** Distribution and service (12b-1) fee a year. In percent: 0.03 means 0.03%. */
  distribution_fee?: Decimal;
  /** Total annual operating expenses a year, before any waiver. In percent: 0.03 means 0.03%. */
  expense_ratio: Decimal;
  /** Fee waiver or reimbursement a year, with the sign the fund filed (usually negative). In percent: 0.03 means 0.03%. */
  fee_waiver?: Decimal;
  /** The prospectus filing these figures come from. */
  filing_id: string;
  /** The date the prospectus measures the class's performance from. Left out when the filing does not tag it. */
  inception_date?: string;
  /** Management fee a year. In percent: 0.03 means 0.03%. */
  management_fee?: Decimal;
  /** Largest deferred sales charge. In percent: 0.03 means 0.03%. */
  max_deferred_sales_charge?: Decimal;
  /** Largest sales charge on a purchase, of the offering price. In percent: 0.03 means 0.03%. */
  max_sales_charge?: Decimal;
  /** Annual operating expenses after waivers and reimbursements. In percent: 0.03 means 0.03%. */
  net_expense_ratio?: Decimal;
  /** Other annual expenses. In percent: 0.03 means 0.03%. */
  other_expenses?: Decimal;
  /** Portfolio turnover in the fund's last fiscal year. In percent: 0.03 means 0.03%. */
  portfolio_turnover?: Decimal;
  /** Redemption fee, with the sign the fund filed. In percent: 0.03 means 0.03%. */
  redemption_fee?: Decimal;
}
export interface FundRegistration {
  /** End of the period the report covers. */
  as_of: string;
  /** The kinds the fund says it is; empty when it names none of these. */
  categories: Array<FundRegistrationCategoriesItem>;
  /** The fund family, as reported. Left out when the fund reports none. */
  family?: string;
  /** The report these fields come from. */
  filing_id: string;
}
export interface FundReturn {
  class_id: string;
  month_1?: Decimal;
  month_2?: Decimal;
  month_3?: Decimal;
}
export interface FundSearchResult {
  /** Country of the fund, three letters. */
  country?: string;
  currency: string;
  /** Canonical fund id. */
  id: string;
  /** The exchange's four-letter code. Left out for a mutual fund (no exchange). */
  mic?: string;
  name: string;
  /** The fund's ticker. */
  symbol: string;
  type: FundType;
}
export interface FundSearchResults {
  /** Pass it back to read the next page. Null on the last page. */
  next_cursor?: string;
  /** At most 50 a page. */
  results: Array<FundSearchResult>;
  readonly meta: ResponseMeta;
}
export interface FundSectorWeight {
  /** ISIC section letter. */
  isic_section: string;
  /** Weight. In percent: 0.03 means 0.03%. */
  percent_of_net_assets: Decimal;
  /** Name of the industry section (ISIC Rev. 4). */
  sector: string;
}
export interface FundSplits {
  /** Canonical fund id. */
  id: string;
  /** Newest first; empty when the fund has none. */
  splits: Array<EquitySplit>;
  /** Never sent: every account gets the full history. */
  start?: string;
  readonly meta: ResponseMeta;
}
export interface FundTopHolding {
  asset_class: CompanyFundAssetClass;
  /** The company of a share holding, for the company routes. */
  company_id?: string;
  /** Country code the fund reports, two letters. */
  country?: string;
  /** Annual coupon of a debt holding, in percent. */
  coupon_rate?: Decimal;
  /** Issuer name, as the fund reports it. */
  issuer: string;
  /** Maturity of a debt holding. */
  maturity_date?: string;
  /** Weight. In percent: 0.03 means 0.03%. */
  percent_of_net_assets: Decimal;
  /** Ticker of a share holding linked to a company. */
  ticker?: string;
  /** Title of the security, as reported. */
  title?: string;
  /** Value in the report's currency. */
  value?: Decimal;
}
export interface FundTotals {
  borrowings_after_year?: Decimal;
  borrowings_within_year?: Decimal;
  cash_not_in_holdings?: Decimal;
  credit_spread_risk_investment_grade?: Tenors;
  credit_spread_risk_non_investment_grade?: Tenors;
  delayed_delivery_payables?: Decimal;
  interest_rate_risk: Array<RateRisk>;
  liquidation_preference?: Decimal;
  net_assets?: Decimal;
  returns: Array<FundReturn>;
  securities_lending_borrowers: Array<LendingBorrower>;
  standby_commitment_payables?: Decimal;
  total_assets?: Decimal;
  total_liabilities?: Decimal;
}
export interface FxBar {
  /** On a computed cross pair, the quote currency's close against USD divided by the base currency's, to 6 significant digits. */
  close: Decimal;
  /** Left out on a computed cross pair. */
  high?: Decimal;
  /** The indicator asked for with `function`, computed by us. Left out without `function` and on bars before the function has enough history. */
  indicator?: BarIndicator;
  /** Left out on a computed cross pair. */
  low?: Decimal;
  /** Left out on a computed cross pair. */
  open?: Decimal;
  timestamp: string;
}
export interface FxBars {
  bars: Array<FxBar>;
  base: string;
  currency: string;
  /** Never sent: bars are live for every account. */
  end?: string;
  /** The indicator computed. Sent only with `function`. */
  indicator_parameters?: BarIndicatorParameters;
  /** Pass as cursor to read the next page. Always sent; null on the last page. */
  next_cursor?: string;
  /** Never sent: every account gets the full history. */
  start?: string;
  readonly meta: ResponseMeta;
}
export interface FxConversion {
  converted: Decimal;
  from: string;
  market_session: MarketSession;
  rate: Decimal;
  stale: boolean;
  timestamp: string;
  to: string;
  readonly meta: ResponseMeta;
}
export interface FxHistoricalObservation {
  date: string;
  rates: Array<FxHistoricalRate>;
}
export interface FxHistoricalRate {
  currency: string;
  rate: Decimal;
}
export interface FxHistory {
  base: string;
  /** Never sent: every account gets the latest finished day. */
  end_date?: string;
  /** Pass as cursor to read the next page. Always sent; null on the last page. */
  next_cursor?: string;
  observations: Array<FxHistoricalObservation>;
  /** Never sent: every account gets the full history. */
  start_date?: string;
  readonly meta: ResponseMeta;
}
export interface FxRate {
  currency: string;
  rate: Decimal;
  stale: boolean;
  timestamp: string;
}
export interface FxRates {
  base: string;
  market_session: MarketSession;
  rates: Array<FxRate>;
  readonly meta: ResponseMeta;
}
export interface Gdp {
  /** Present, as true, only when the figures are annualized. */
  annualized?: boolean;
  country: string;
  currency: string;
  /** Present, as true, only when the figures are not seasonally adjusted. */
  not_seasonally_adjusted?: boolean;
  period: string;
  /** current (at the prices of the period) or constant (at the prices of a base year). Always sent; null where the series does not say. */
  price_basis?: GdpPriceBasis;
  released_on: string;
  /** What the figure is: seasonally_adjusted, not_seasonally_adjusted, calendar_adjusted or trend. Always sent; null where the series does not say. */
  seasonal_adjustment?: GdpSeasonalAdjustment;
  /** Who published the figure: `publisher`, the office's name as the stored series gives it. Also `distributor` when a distributor, not the original publisher, supplies the data. Left out where the stored metadata does not name the publisher. */
  source?: SeriesSource;
  value: Decimal;
  readonly meta: ResponseMeta;
}
export interface GdpDeflatorHistory {
  country: string;
  currency?: string;
  /** Pass as cursor to read the next page. Always sent; null on the last page. */
  next_cursor?: string;
  observations: Array<DepthObservation>;
  series_id: string;
  /** Who published the figure. `publisher` is the statistics body whose figure it is: Eurostat for the countries read from Eurostat, the country's statistics office otherwise; `distributor` is the body Narwhal reads it from. One source per series, for its whole history. */
  source: SeriesSource;
  unit: AverageWagesHistoryUnit;
  readonly meta: ResponseMeta;
}
export interface GdpDeflatorLatest {
  country: string;
  currency?: string;
  period: string;
  /** `preliminary` when the publisher marks the figure provisional. Left out otherwise. */
  release_status?: string;
  released_on?: string;
  series_id: string;
  /** Who published the figure. `publisher` is the statistics body whose figure it is: Eurostat for the countries read from Eurostat, the country's statistics office otherwise; `distributor` is the body Narwhal reads it from. One source per series, for its whole history. */
  source: SeriesSource;
  status?: AverageWagesLatestStatus;
  unit: AverageWagesHistoryUnit;
  value: Decimal;
  readonly meta: ResponseMeta;
}
export interface GdpGrowth {
  /** Whether `quarter_over_quarter` is annualized. `year_over_year` never is. Always sent; null where the series does not say or the answer has no `quarter_over_quarter`. */
  annualization?: GdpGrowthAnnualization;
  /** Present, as true, only when the figures are annualized. */
  annualized?: boolean;
  /** Present only when Narwhal calculated a figure itself because the publisher does not print it. It lists those figures, so a figure not listed is the publisher's own printed one. Where the publisher prints a figure, the printed figure is always the one shown. */
  calculated?: Array<GdpGrowthCalculatedItem>;
  country: string;
  /** Present, as true, only when the figures are not seasonally adjusted. */
  not_seasonally_adjusted?: boolean;
  /** The quarter (`YYYY-Qn`), or the calendar year (`YYYY`) for a country whose office publishes a full-year growth figure and no newer quarter. */
  period: string;
  /** Present, as true, only when the figure was not yet read from the publisher's own release and is an early estimate. It is replaced, and this field dropped, when the release itself is read. */
  provisional?: boolean;
  /** When the figure was published, to the second in UTC. Left out when the figure comes from the stored series. */
  published_at?: string;
  /** Real change on the previous quarter, in percent, not annualized. Left out where the publisher releases only the year-over-year figure, and for a yearly `period`. */
  quarter_over_quarter?: Decimal;
  /** Present, as true, only when this country mixes bases and the quarter-over-quarter figure is not seasonally adjusted. */
  quarter_over_quarter_not_seasonally_adjusted?: boolean;
  /** Set only when `seasonal_adjustment` is mixed: what `quarter_over_quarter` is, null where the release does not state it. Always sent; null otherwise. */
  quarter_over_quarter_seasonal_adjustment?: GdpGrowthQuarterOverQuarterSeasonalAdjustment;
  /** Present, as true, only when this country mixes bases and the quarter-over-quarter figure is seasonally adjusted. */
  quarter_over_quarter_seasonally_adjusted?: boolean;
  released_on: string;
  /** What the figures are: seasonally_adjusted, not_seasonally_adjusted, calendar_adjusted or trend, not_stated where the source does not say, or mixed where `year_over_year` and `quarter_over_quarter` differ (the two fields below then say each). Always sent; null where the series does not say. */
  seasonal_adjustment?: GdpGrowthSeasonalAdjustment;
  /** Present, as true, only when both figures are recorded as seasonally adjusted. */
  seasonally_adjusted?: boolean;
  /** Who published the figure: `publisher`, the office's name as the stored series gives it. Also `distributor` when a distributor, not the original publisher, supplies the data. Left out where the stored metadata does not name the publisher. */
  source?: SeriesSource;
  /** The stage of the figure when Narwhal read it from the publisher's own release: flash, advance, first, second, third, preliminary or final. Left out when the figure comes from the stored series. */
  stage?: ReleaseStage;
  /** Real change on the same quarter a year earlier, in percent. For a yearly `period`, the change on the previous year. */
  year_over_year: Decimal;
  /** Present, as true, only when this country mixes bases and the year-over-year figure is not seasonally adjusted. */
  year_over_year_not_seasonally_adjusted?: boolean;
  /** Set only when `seasonal_adjustment` is mixed: what `year_over_year` is, null where the release does not state it. Always sent; null otherwise. */
  year_over_year_seasonal_adjustment?: GdpGrowthQuarterOverQuarterSeasonalAdjustment;
  /** Present, as true, only when this country mixes bases and the year-over-year figure is seasonally adjusted. */
  year_over_year_seasonally_adjusted?: boolean;
  /** Real change of the year so far, in percent. Left out where the publisher releases none. */
  year_to_date?: Decimal;
  readonly meta: ResponseMeta;
}
export interface GdpGrowthHistory {
  /** Whether `quarter_over_quarter` is annualized. `year_over_year` never is. Always sent; null where the series does not say or the answer has no `quarter_over_quarter`. */
  annualization?: GdpGrowthAnnualization;
  /** Present, as true, only when the figures are annualized. */
  annualized?: boolean;
  /** When the source last updated the newest observation on this page. */
  as_of?: string;
  country: string;
  /** Present, as annual, only when the figures are yearly (the World Bank fallback). Periods are then YYYY. */
  frequency?: string;
  /** Pass as cursor to read the next page. Always sent; null on the last page. */
  next_cursor?: string;
  /** Present, as true, only when the figures are not seasonally adjusted. */
  not_seasonally_adjusted?: boolean;
  observations: Array<GdpGrowthHistoryObservation>;
  /** Present, as true, only when this country mixes bases and the quarter-over-quarter figure is not seasonally adjusted. */
  quarter_over_quarter_not_seasonally_adjusted?: boolean;
  /** Set only when `seasonal_adjustment` is mixed: what `quarter_over_quarter` is, null where the release does not state it. Always sent; null otherwise. */
  quarter_over_quarter_seasonal_adjustment?: GdpGrowthQuarterOverQuarterSeasonalAdjustment;
  /** Present, as true, only when this country mixes bases and the quarter-over-quarter figure is seasonally adjusted. */
  quarter_over_quarter_seasonally_adjusted?: boolean;
  /** What the figures are: seasonally_adjusted, not_seasonally_adjusted, calendar_adjusted or trend, not_stated where the source does not say, or mixed where `year_over_year` and `quarter_over_quarter` differ (the two fields below then say each). Always sent; null where the series does not say. */
  seasonal_adjustment?: GdpGrowthSeasonalAdjustment;
  /** Present, as true, only when both figures are recorded as seasonally adjusted. */
  seasonally_adjusted?: boolean;
  /** Who published the figure: `publisher`, the office's name as the stored series gives it. Also `distributor` when a distributor, not the original publisher, supplies the data. Left out where the stored metadata does not name the publisher. */
  source?: SeriesSource;
  /** Never sent: every account gets the full history. */
  start?: string;
  /** Present, as true, only when this country mixes bases and the year-over-year figure is not seasonally adjusted. */
  year_over_year_not_seasonally_adjusted?: boolean;
  /** Set only when `seasonal_adjustment` is mixed: what `year_over_year` is, null where the release does not state it. Always sent; null otherwise. */
  year_over_year_seasonal_adjustment?: GdpGrowthQuarterOverQuarterSeasonalAdjustment;
  /** Present, as true, only when this country mixes bases and the year-over-year figure is seasonally adjusted. */
  year_over_year_seasonally_adjusted?: boolean;
  readonly meta: ResponseMeta;
}
export interface GdpGrowthHistoryObservation {
  /** Whether this release row's `quarter_over_quarter` is annualized. */
  annualization?: GdpGrowthAnnualization;
  /** Present, as true, only when this release row is annualized. */
  annualized?: boolean;
  /** Present only when Narwhal calculated a figure itself because the publisher does not print it. It lists those figures, so a figure not listed is the publisher's own printed one. Where the publisher prints a figure, the printed figure is always the one shown. */
  calculated?: Array<GdpGrowthCalculatedItem>;
  /** When Narwhal first stored this period (version=first_reported only). Where the measures of one period were first stored at different times, the latest of them. A period released before Narwhal began capturing shows our first capture, not the agency's original release. */
  first_reported_at?: string;
  /** Present, as true, only when this release row is not seasonally adjusted. */
  not_seasonally_adjusted?: boolean;
  period: string;
  /** Present, as true, only when the release figure is an early estimate. */
  provisional?: boolean;
  /** Real change on the previous quarter, in percent, not annualized. */
  quarter_over_quarter?: Decimal;
  /** Present, as true, only when this release row mixes bases and its `quarter_over_quarter` is not seasonally adjusted. */
  quarter_over_quarter_not_seasonally_adjusted?: boolean;
  /** Set only when this row's `seasonal_adjustment` is mixed: what `quarter_over_quarter` is. */
  quarter_over_quarter_seasonal_adjustment?: GdpGrowthQuarterOverQuarterSeasonalAdjustment;
  /** Present, as true, only when this release row mixes bases and its `quarter_over_quarter` is seasonally adjusted. */
  quarter_over_quarter_seasonally_adjusted?: boolean;
  /** What the figures of this release row are, as `seasonal_adjustment` is on the latest answer: seasonally_adjusted, not_seasonally_adjusted, calendar_adjusted, trend, not_stated or mixed. */
  seasonal_adjustment?: GdpGrowthSeasonalAdjustment;
  /** Present, as true, only when both figures of this release row are recorded as seasonally adjusted. */
  seasonally_adjusted?: boolean;
  /** Who published the release figure. Left out on a stored row, which takes the page's `source`. */
  source?: SeriesSource;
  /** The stage of the figure when the row is our read of the publisher's release: flash, advance, first, second, third, preliminary or final. Left out on a stored row. */
  stage?: ReleaseStage;
  /** Real change on the same quarter a year earlier, in percent. */
  year_over_year?: Decimal;
  /** Present, as true, only when this release row mixes bases and its `year_over_year` is not seasonally adjusted. */
  year_over_year_not_seasonally_adjusted?: boolean;
  /** Set only when this row's `seasonal_adjustment` is mixed: what `year_over_year` is. */
  year_over_year_seasonal_adjustment?: GdpGrowthQuarterOverQuarterSeasonalAdjustment;
  /** Present, as true, only when this release row mixes bases and its `year_over_year` is seasonally adjusted. */
  year_over_year_seasonally_adjusted?: boolean;
  /** Real change of the year so far, in percent. Left out where the publisher releases none. */
  year_to_date?: Decimal;
}
export interface GdpHistory {
  /** Present, as true, only when the figures are annualized. */
  annualized?: boolean;
  /** When the source last updated the newest observation on this page. */
  as_of?: string;
  country: string;
  currency: string;
  /** Present, as annual, only when the figures are yearly (the World Bank fallback). Periods are then YYYY. */
  frequency?: string;
  /** Pass as cursor to read the next page. Always sent; null on the last page. */
  next_cursor?: string;
  /** Present, as true, only when the figures are not seasonally adjusted. */
  not_seasonally_adjusted?: boolean;
  observations: Array<GdpHistoryObservation>;
  /** current (at the prices of the period) or constant (at the prices of a base year). Always sent; null where the series does not say. */
  price_basis?: GdpPriceBasis;
  /** What the figure is: seasonally_adjusted, not_seasonally_adjusted, calendar_adjusted or trend. Always sent; null where the series does not say. */
  seasonal_adjustment?: GdpSeasonalAdjustment;
  /** Who published the figure: `publisher`, the office's name as the stored series gives it. Also `distributor` when a distributor, not the original publisher, supplies the data. Left out where the stored metadata does not name the publisher. */
  source?: SeriesSource;
  /** Never sent: every account gets the full history. */
  start?: string;
  readonly meta: ResponseMeta;
}
export interface GdpHistoryObservation {
  /** When Narwhal first stored this period (version=first_reported only). Where the measures of one period were first stored at different times, the latest of them. A period released before Narwhal began capturing shows our first capture, not the agency's original release. */
  first_reported_at?: string;
  period: string;
  value: Decimal;
}
export interface GovernmentConsumptionHistory {
  country: string;
  currency?: string;
  /** Pass as cursor to read the next page. Always sent; null on the last page. */
  next_cursor?: string;
  observations: Array<DepthObservation>;
  /** How the amount is priced: `chain_linked` (volumes, with the reference year in the series list) or `current` (money of the day). */
  price_basis: GovernmentConsumptionHistoryPriceBasis;
  series_id: string;
  /** Who published the figure. `publisher` is the statistics body whose figure it is: Eurostat for the countries read from Eurostat, the country's statistics office otherwise; `distributor` is the body Narwhal reads it from. One source per series, for its whole history. */
  source: SeriesSource;
  unit: AverageWagesHistoryUnit;
  readonly meta: ResponseMeta;
}
export interface GovernmentConsumptionLatest {
  country: string;
  currency?: string;
  period: string;
  /** How the amount is priced: `chain_linked` (volumes, with the reference year in the series list) or `current` (money of the day). */
  price_basis: GovernmentConsumptionHistoryPriceBasis;
  /** `preliminary` when the publisher marks the figure provisional. Left out otherwise. */
  release_status?: string;
  released_on?: string;
  series_id: string;
  /** Who published the figure. `publisher` is the statistics body whose figure it is: Eurostat for the countries read from Eurostat, the country's statistics office otherwise; `distributor` is the body Narwhal reads it from. One source per series, for its whole history. */
  source: SeriesSource;
  status?: AverageWagesLatestStatus;
  unit: AverageWagesHistoryUnit;
  value: Decimal;
  readonly meta: ResponseMeta;
}
export interface GovernmentDefinition {
  annualization: GdpGrowthAnnualization;
  government_scope: GovernmentDefinitionGovernmentScope;
  price_basis: GovernmentConsumptionHistoryPriceBasis;
  reference_period?: string;
  seasonal_adjustment: BusinessConfidenceHistorySeasonalAdjustment;
}
export interface GovernmentFinance {
  country: string;
  /** The World Economic Outlook round the figures come from, YYYY-MM. */
  edition: string;
  indicator: GovernmentFinanceIndicator;
  /** `actual` up to the last year the IMF calls actual for the country, `forecast` after it. */
  kind: GovernmentFinanceKind;
  source?: string;
  unit: string;
  /** Percent of GDP, as the IMF writes it. A negative balance is a deficit. */
  value: Decimal;
  year: number;
  readonly meta: ResponseMeta;
}
export interface GovernmentFinanceHistory {
  country: string;
  /** The World Economic Outlook round the figures come from, YYYY-MM. */
  edition: string;
  indicator: GovernmentFinanceIndicator;
  observations: Array<GovernmentFinanceValue>;
  source?: string;
  unit: string;
  readonly meta: ResponseMeta;
}
export interface GovernmentFinanceValue {
  /** `actual` up to the last year the IMF calls actual for the country, `forecast` after it. */
  kind: GovernmentFinanceKind;
  /** Percent of GDP, as the IMF writes it. */
  value: Decimal;
  year: number;
}
export interface GovernmentSeries {
  readonly kind: "GovernmentSeries";
  country: string;
  currency?: string;
  definition: GovernmentDefinition;
  family: string;
  first_period?: string;
  frequency: DeflatorSeriesFrequency;
  /** Present and true only for the series served when no series_id is given. */
  is_default?: boolean;
  last_period?: string;
  name: string;
  series_id: string;
  unit: string;
}
export interface HarmonisedDefinition {
  annualization?: string;
  base_period?: string;
  base_value?: Decimal;
  classification: string;
  measure: HarmonisedDefinitionMeasure;
  seasonal_adjustment: BusinessConfidenceHistorySeasonalAdjustment;
}
export interface HarmonisedInflationHistory {
  /** The year the index is 100 in. Present for the index level only. */
  base_period?: string;
  /** The index value in the base year. Present for the index level only. */
  base_value?: Decimal;
  /** The price aggregate the figure covers: all items. */
  classification: string;
  country: string;
  currency?: string;
  /** `year_over_year` is the annual rate of change in percent; `level` is the index level. */
  measure: HarmonisedDefinitionMeasure;
  /** Pass as cursor to read the next page. Always sent; null on the last page. */
  next_cursor?: string;
  observations: Array<SignedDepthObservation>;
  /** Always `not_seasonally_adjusted` here. */
  seasonal_adjustment: BusinessConfidenceHistorySeasonalAdjustment;
  series_id: string;
  /** Who published the figure. `publisher` is the statistics body whose index it is; `distributor` is the body Narwhal reads it from. One source per series, for its whole history. */
  source: SeriesSource;
  unit: AverageWagesHistoryUnit;
  readonly meta: ResponseMeta;
}
export interface HarmonisedInflationLatest {
  /** The year the index is 100 in. Present for the index level only. */
  base_period?: string;
  /** The index value in the base year. Present for the index level only. */
  base_value?: Decimal;
  /** The price aggregate the figure covers: all items. */
  classification: string;
  country: string;
  currency?: string;
  /** `year_over_year` is the annual rate of change in percent; `level` is the index level. */
  measure: HarmonisedDefinitionMeasure;
  period: string;
  /** `preliminary` when the publisher marks the figure provisional. Left out otherwise. */
  release_status?: string;
  /** Always `not_seasonally_adjusted` here. */
  seasonal_adjustment: BusinessConfidenceHistorySeasonalAdjustment;
  series_id: string;
  /** Who published the figure. `publisher` is the statistics body whose index it is; `distributor` is the body Narwhal reads it from. One source per series, for its whole history. */
  source: SeriesSource;
  status?: AverageWagesLatestStatus;
  unit: AverageWagesHistoryUnit;
  value: Decimal;
  readonly meta: ResponseMeta;
}
export interface HarmonisedInflationSeries {
  readonly kind: "HarmonisedInflationSeries";
  country: string;
  currency?: string;
  definition: HarmonisedDefinition;
  family: string;
  first_period?: string;
  frequency: string;
  /** Present and true only for the series served when no series_id is given. */
  is_default?: boolean;
  last_period?: string;
  name: string;
  series_id: string;
  unit: HarmonisedInflationSeriesUnit;
}
export interface HijriDate {
  adjustment: number;
  after_sunset: boolean;
  day: number;
  days_in_month: number;
  method: string;
  month: number;
  /** Present whenever `country` is sent; never adjusted. */
  official?: HijriOfficial;
  year: number;
}
export interface HijriOfficial {
  country: string;
  /** The official day of the Hijri month; null while `calculated`. */
  day?: number;
  status: HijriOfficialStatus;
}
export interface HijriOfficialMonth {
  announced_on?: string;
  /** The one body that decides for the country. */
  authority?: string;
  calculated_start: string;
  /** The evening the sighting is expected. Null when no decision is expected: the authority announces none for this month, or the country has no feed (`no_feed`). */
  decision_expected_on?: string;
  month: number;
  /** Present and true for a country Narwhal has no feed for (Egypt, Pakistan): the month stays `calculated` until an announcement is recorded, so no decision date is given. */
  no_feed?: boolean;
  /** Null only while `status` is `calculated`. */
  official_start?: string;
  /** Changed after it was first published. */
  revised: boolean;
  source?: HijriOfficialSource;
  source_url?: string;
  status: HijriOfficialStatus;
  updated_at: string;
}
export interface HijriYearResponse {
  country: string;
  months: Array<HijriOfficialMonth>;
  /** Hijri year, AH 1356-1500. */
  year: number;
  readonly meta: ResponseMeta;
}
export interface HinduDate {
  adhika: boolean;
  /** Days with a sunrise in this month (full moon to full moon if purnimanta). */
  days_in_month: number;
  location: HinduLocation;
  method: string;
  month: HinduMonthKey;
  /** 1 Chaitra to 12 Phalguna. */
  month_number: number;
  paksha: HinduPaksha;
  scheme: HinduScheme;
  shaka_samvat: number;
  /** The tithi at local sunrise, 1-15 within the paksha. */
  tithi: number;
  vikram_samvat: number;
}
export interface HinduLocation {
  lat: Decimal;
  lon: Decimal;
  timezone: string;
}
export interface HouseholdConsumptionHistory {
  country: string;
  currency?: string;
  /** What the amount counts: `households_only` is households alone; `households_and_npish` adds non-profit institutions serving households. */
  household_scope: HouseholdConsumptionHistoryHouseholdScope;
  /** Pass as cursor to read the next page. Always sent; null on the last page. */
  next_cursor?: string;
  observations: Array<DepthObservation>;
  /** How the amount is priced: `chain_linked` (volumes, with the reference year in the series list) or `current` (money of the day). */
  price_basis: GovernmentConsumptionHistoryPriceBasis;
  series_id: string;
  /** Who published the figure. `publisher` is the statistics body whose figure it is: Eurostat for the countries read from Eurostat, the country's statistics office otherwise; `distributor` is the body Narwhal reads it from. One source per series, for its whole history. */
  source: SeriesSource;
  unit: AverageWagesHistoryUnit;
  readonly meta: ResponseMeta;
}
export interface HouseholdConsumptionLatest {
  country: string;
  currency?: string;
  /** What the amount counts: `households_only` is households alone; `households_and_npish` adds non-profit institutions serving households. */
  household_scope: HouseholdConsumptionHistoryHouseholdScope;
  period: string;
  /** How the amount is priced: `chain_linked` (volumes, with the reference year in the series list) or `current` (money of the day). */
  price_basis: GovernmentConsumptionHistoryPriceBasis;
  /** `preliminary` when the publisher marks the figure provisional. Left out otherwise. */
  release_status?: string;
  released_on?: string;
  series_id: string;
  /** Who published the figure. `publisher` is the statistics body whose figure it is: Eurostat for the countries read from Eurostat, the country's statistics office otherwise; `distributor` is the body Narwhal reads it from. One source per series, for its whole history. */
  source: SeriesSource;
  status?: AverageWagesLatestStatus;
  unit: AverageWagesHistoryUnit;
  value: Decimal;
  readonly meta: ResponseMeta;
}
export interface HouseholdDefinition {
  annualization: GdpGrowthAnnualization;
  household_scope: HouseholdConsumptionHistoryHouseholdScope;
  price_basis: GovernmentConsumptionHistoryPriceBasis;
  reference_period?: string;
  seasonal_adjustment: BusinessConfidenceHistorySeasonalAdjustment;
}
export interface HouseholdSeries {
  readonly kind: "HouseholdSeries";
  country: string;
  currency?: string;
  definition: HouseholdDefinition;
  family: string;
  first_period?: string;
  frequency: DeflatorSeriesFrequency;
  /** Present and true only for the series served when no series_id is given. */
  is_default?: boolean;
  last_period?: string;
  name: string;
  series_id: string;
  unit: string;
}
export interface HsCode {
  code: string;
  /** The code's name in the edition's words. */
  label: string;
  /** The code's length: 2 chapter, 4 heading, 6 subheading. */
  level: number;
  /** The code one level up; null for a chapter. */
  parent?: string;
}
export interface HsCodeDetail {
  /** The codes one level down; empty for a subheading. */
  children: Array<HsCode>;
  classification: string;
  code: string;
  edition: HsCodeDetailEdition;
  /** The code's name in the edition's words. */
  label: string;
  /** The code's length: 2 chapter, 4 heading, 6 subheading. */
  level: number;
  /** The code one level up; null for a chapter. */
  parent?: string;
  readonly meta: ResponseMeta;
}
export interface HsCodeList {
  classification: string;
  codes: Array<HsCode>;
  edition: HsCodeDetailEdition;
  /** Pass as cursor to read the next page. Always sent; null on the last page. */
  next_cursor?: string;
  /** Codes that match, over all pages. */
  total: number;
  readonly meta: ResponseMeta;
}
export interface IndexDefinition {
  base_period: string;
  base_value: Decimal;
  seasonal_adjustment: BusinessConfidenceHistorySeasonalAdjustment;
}
export interface IndustrialDefinition {
  base_period: string;
  base_value: Decimal;
  classification: string;
  industry_scope: IndustrialDefinitionIndustryScope;
  seasonal_adjustment: BusinessConfidenceHistorySeasonalAdjustment;
}
export interface IndustrialObservation {
  /** The change fields Narwhal calculated from the figures of the series. Left out when every change is `null`. */
  calculated?: Array<AverageWagesLatestCalculatedItem>;
  /** Percent change from the month before. Calculated by Narwhal from the figures of the series and rounded to one decimal, so it can differ slightly from a publisher's own figure. `null` when the earlier period is not in the series, a period between the two is missing, or the series breaks between them. */
  month_over_month?: Decimal;
  period: string;
  /** `preliminary` when the publisher marks the figure provisional. Left out otherwise. */
  release_status?: string;
  status?: AverageWagesLatestStatus;
  value: Decimal;
  /** Percent change from the same period a year earlier. Calculated by Narwhal from the figures of the series and rounded to one decimal, so it can differ slightly from a publisher's own figure. `null` when the earlier period is not in the series, a period between the two is missing, or the series breaks between them. */
  year_over_year?: Decimal;
}
export interface IndustrialProductionHistory {
  /** The year the index is 100 in. 2021 for Eurostat and INSEE, 2015 for the OECD, 2017 for the Federal Reserve, 2022 for IBGE, 2004 for INDEC. */
  base_period: string;
  /** The index value in the base year. 100 for every series here. */
  base_value: Decimal;
  country: string;
  currency?: string;
  /** Pass as cursor to read the next page. Always sent; null on the last page. */
  next_cursor?: string;
  observations: Array<IndustrialObservation>;
  /** `seasonally_and_calendar_adjusted` for Eurostat, OECD and INSEE series; `seasonally_adjusted` for the Federal Reserve and IBGE series; `not_seasonally_adjusted` for INDEC's Argentine manufacturing index. */
  seasonal_adjustment: BusinessConfidenceHistorySeasonalAdjustment;
  series_id: string;
  /** Who published the index. `publisher` is the statistics body whose index it is; `distributor` is the body Narwhal reads it from. One source per series, for its whole history. */
  source: SeriesSource;
  /** Always `index`. */
  unit: AverageWagesHistoryUnit;
  readonly meta: ResponseMeta;
}
export interface IndustrialProductionLatest {
  /** The year the index is 100 in. 2021 for Eurostat and INSEE, 2015 for the OECD, 2017 for the Federal Reserve, 2022 for IBGE, 2004 for INDEC. */
  base_period: string;
  /** The index value in the base year. 100 for every series here. */
  base_value: Decimal;
  /** The change fields Narwhal calculated from the figures of the series. Left out when every change is `null`. */
  calculated?: Array<AverageWagesLatestCalculatedItem>;
  country: string;
  currency?: string;
  /** Percent change from the month before. Calculated by Narwhal from the figures of the series and rounded to one decimal, so it can differ slightly from a publisher's own figure. `null` when the earlier period is not in the series, a period between the two is missing, or the series breaks between them. */
  month_over_month?: Decimal;
  period: string;
  /** `preliminary` when the publisher marks the figure provisional. Left out otherwise. */
  release_status?: string;
  /** `seasonally_and_calendar_adjusted` for Eurostat, OECD and INSEE series; `seasonally_adjusted` for the Federal Reserve and IBGE series; `not_seasonally_adjusted` for INDEC's Argentine manufacturing index. */
  seasonal_adjustment: BusinessConfidenceHistorySeasonalAdjustment;
  series_id: string;
  /** Who published the index. `publisher` is the statistics body whose index it is; `distributor` is the body Narwhal reads it from. One source per series, for its whole history. */
  source: SeriesSource;
  status?: AverageWagesLatestStatus;
  /** Always `index`. */
  unit: AverageWagesHistoryUnit;
  value: Decimal;
  /** Percent change from the same period a year earlier. Calculated by Narwhal from the figures of the series and rounded to one decimal, so it can differ slightly from a publisher's own figure. `null` when the earlier period is not in the series, a period between the two is missing, or the series breaks between them. */
  year_over_year?: Decimal;
  readonly meta: ResponseMeta;
}
export interface IndustrialSeries {
  readonly kind: "IndustrialSeries";
  country: string;
  currency?: string;
  definition: IndustrialDefinition;
  family: string;
  first_period?: string;
  frequency: string;
  /** Present and true only for the series served when no series_id is given. */
  is_default?: boolean;
  last_period?: string;
  name: string;
  series_id: string;
  unit: string;
}
export interface Inflation {
  /** Present only when Narwhal calculated a figure itself because the publisher does not print it. It lists those figures, so a figure not listed is the publisher's own printed one. Where the publisher prints a figure, the printed figure is always the one shown. */
  calculated?: Array<InflationCalculatedItem>;
  country: string;
  /** Change on the previous month, in percent. Left out where the publisher releases only the year-over-year figure, or none for this month (see `note`), and for a quarterly `period`. */
  month_over_month?: Decimal;
  /** Present, as true, only when the month-over-month rate is seasonally adjusted, as the statistics office leads its release with it (the United States). The year-over-year and year-to-date rates are then the not seasonally adjusted ones. */
  month_over_month_seasonally_adjusted?: boolean;
  /** Present only when a rate of the newest month is missing: says why the publisher printed none (for example the index a year earlier was never published). The answer is still the newest month; its other rates are sent. */
  note?: string;
  /** The month (`YYYY-MM`), or the quarter (`YYYY-Qn`) for a country whose office releases quarterly (New Zealand). */
  period: string;
  /** Present, as true, only when the figure was not yet read from the publisher's own release and is an early estimate. It is replaced, and this field dropped, when the release itself is read. */
  provisional?: boolean;
  /** When the figure was published, to the second in UTC. Left out when the figure comes from the stored series. */
  published_at?: string;
  /** Change on the previous quarter, in percent. Sent only for a quarterly `period`; left out for every monthly country. */
  quarter_over_quarter?: Decimal;
  released_on: string;
  /** Present when the figure was read from the publisher's own release: the publisher's name. Also present, with `publisher` and `distributor`, when a distributor, not the original publisher, supplies the data. */
  source?: SeriesSource;
  /** The stage of the figure when Narwhal read it from the publisher's own release: flash, advance, first, second, third, preliminary or final. Left out when the figure comes from the stored series. */
  stage?: ReleaseStage;
  /** Change on the same month a year earlier, in percent. For a quarterly `period`, the change on the same quarter a year earlier. Null when the publisher printed no such rate for this month; `note` then says why. */
  year_over_year?: Decimal;
  /** Change since December of the previous year, in percent. Left out where the publisher releases none. */
  year_to_date?: Decimal;
  readonly meta: ResponseMeta;
}
export interface InflationCalculator {
  amount: Decimal;
  country: string;
  cumulative_inflation_percent: Decimal;
  from: string;
  from_index: CalculatorIndex;
  result: Decimal;
  source?: CalculatorSource;
  to: string;
  to_index: CalculatorIndex;
  readonly meta: ResponseMeta;
}
export interface InflationExpectation {
  country: string;
  /** How many years ahead the figure looks. For `forward_5y5y` it is 10, the end of the five years that start five years ahead. */
  horizon_years: number;
  /** `breakeven` is computed from two bond yields; `forward` from two breakevens; `survey` is what households answered. */
  kind: InflationExpectationKind;
  measure: InflationExpectationMeasure;
  /** How the figure is made, in words. */
  method: string;
  /** The Treasury nominal par yield a breakeven is computed from; null for a forward or survey measure. */
  nominal_yield_percent?: Decimal;
  /** The day of a breakeven or forward figure (YYYY-MM-DD) or the survey month (YYYY-MM). */
  period: string;
  /** The Treasury par real yield taken from it; null for a forward or survey measure. */
  real_yield_percent?: Decimal;
  /** Who published the figures. A survey answer carries the attribution line the New York Fed asks for. */
  source: string;
  /** Expected inflation in percent per year, with two decimals. */
  value_percent: Decimal;
  readonly meta: ResponseMeta;
}
export interface InflationExpectationHistory {
  country: string;
  horizon_years: number;
  kind: InflationExpectationKind;
  measure: InflationExpectationMeasure;
  method: string;
  /** Pass as cursor to read the next page. Always sent; null on the last page. */
  next_cursor?: string;
  observations: Array<InflationExpectationPoint>;
  source: string;
  readonly meta: ResponseMeta;
}
export interface InflationExpectationPoint {
  nominal_yield_percent?: Decimal;
  period: string;
  real_yield_percent?: Decimal;
  value_percent: Decimal;
}
export interface InflationHistory {
  /** When the source last updated the newest observation on this page. */
  as_of?: string;
  country: string;
  /** Present, as annual, only when the figures are yearly (the World Bank fallback). Periods are then YYYY and only `year_over_year` is sent: the change of the annual average consumer price index on the previous year's average, not December on December. */
  frequency?: string;
  /** Present, as true, only when the month-over-month rate is seasonally adjusted, as the statistics office leads its release with it (the United States). The year-over-year and year-to-date rates are then the not seasonally adjusted ones. */
  month_over_month_seasonally_adjusted?: boolean;
  /** Pass as cursor to read the next page. Always sent; null on the last page. */
  next_cursor?: string;
  observations: Array<InflationHistoryObservation>;
  /** Who published the figure: `publisher`, the office's name as the stored series gives it. Also `distributor` when a distributor, not the original publisher, supplies the data. Left out where the stored metadata does not name the publisher. */
  source?: SeriesSource;
  /** Never sent: every account gets the full history. */
  start?: string;
  readonly meta: ResponseMeta;
}
export interface InflationHistoryObservation {
  /** Present only when Narwhal calculated a figure itself because the publisher does not print it. It lists those figures, so a figure not listed is the publisher's own printed one. Where the publisher prints a figure, the printed figure is always the one shown. */
  calculated?: Array<InflationCalculatedItem>;
  /** When Narwhal first stored this period (version=first_reported only). Where the measures of one period were first stored at different times, the latest of them. A period released before Narwhal began capturing shows our first capture, not the agency's original release. */
  first_reported_at?: string;
  /** Change on the previous month, in percent. */
  month_over_month?: Decimal;
  /** Present, as true, only when this release row's `month_over_month` is seasonally adjusted. */
  month_over_month_seasonally_adjusted?: boolean;
  period: string;
  /** Present, as true, only when the release figure is an early estimate. */
  provisional?: boolean;
  /** Change on the previous quarter, in percent. Sent instead of `month_over_month` where the publisher releases quarterly (New Zealand). */
  quarter_over_quarter?: Decimal;
  /** Who published the release figure. Left out on a stored row, which takes the page's `source`. */
  source?: SeriesSource;
  /** The stage of the figure when the row is our read of the publisher's release: flash, advance, first, second, third, preliminary or final. Left out on a stored row. */
  stage?: ReleaseStage;
  /** Change on the same month a year earlier, in percent. */
  year_over_year?: Decimal;
  /** Change since December of the previous year, in percent. Left out where the publisher releases none. */
  year_to_date?: Decimal;
}
export interface InvestmentHistory {
  country: string;
  currency?: string;
  /** Pass as cursor to read the next page. Always sent; null on the last page. */
  next_cursor?: string;
  observations: Array<DepthObservation>;
  /** How the amount is priced: `chain_linked` (volumes, with the reference year in the series list) or `current` (money of the day). */
  price_basis: GovernmentConsumptionHistoryPriceBasis;
  series_id: string;
  /** Who published the figure. `publisher` is the statistics body whose figure it is: Eurostat for the countries read from Eurostat, the country's statistics office otherwise; `distributor` is the body Narwhal reads it from. One source per series, for its whole history. */
  source: SeriesSource;
  unit: AverageWagesHistoryUnit;
  readonly meta: ResponseMeta;
}
export interface InvestmentLatest {
  country: string;
  currency?: string;
  period: string;
  /** How the amount is priced: `chain_linked` (volumes, with the reference year in the series list) or `current` (money of the day). */
  price_basis: GovernmentConsumptionHistoryPriceBasis;
  /** `preliminary` when the publisher marks the figure provisional. Left out otherwise. */
  release_status?: string;
  released_on?: string;
  series_id: string;
  /** Who published the figure. `publisher` is the statistics body whose figure it is: Eurostat for the countries read from Eurostat, the country's statistics office otherwise; `distributor` is the body Narwhal reads it from. One source per series, for its whole history. */
  source: SeriesSource;
  status?: AverageWagesLatestStatus;
  unit: AverageWagesHistoryUnit;
  value: Decimal;
  readonly meta: ResponseMeta;
}
export interface InvestmentSeries {
  readonly kind: "InvestmentSeries";
  country: string;
  currency?: string;
  definition: MoneyDefinition;
  family: string;
  first_period?: string;
  frequency: DeflatorSeriesFrequency;
  /** Present and true only for the series served when no series_id is given. */
  is_default?: boolean;
  last_period?: string;
  name: string;
  series_id: string;
  unit: string;
}
export interface JapaneseDate {
  day: number;
  day_pillar: string;
  days_in_month: number;
  era: JapaneseEra;
  leap_month: boolean;
  method: string;
  month: number;
  year: number;
  year_pillar: string;
  zodiac: string;
}
export interface JapaneseEra {
  key: string;
  year: number;
}
export interface JobVacancies {
  /** The figures of this object that Narwhal calculated. Left out where it calculated none. */
  calculated?: Array<CoreInflationCalculatedItem>;
  country: string;
  /** Percent change, one decimal, calculated by Narwhal. Of `openings`. Null where the period before was never published. Left out where there are no openings or the series is quarterly. */
  month_over_month?: Decimal;
  /** Open jobs newly registered in the period, in thousands. */
  new_openings?: Decimal;
  /** New open jobs in thousands without seasonal adjustment, where published beside the adjusted figure. */
  new_openings_not_seasonally_adjusted?: Decimal;
  /** Open jobs, in thousands. */
  openings?: Decimal;
  /** Open jobs in thousands without seasonal adjustment, where published beside the adjusted figure. */
  openings_not_seasonally_adjusted?: Decimal;
  /** Open jobs for each job applicant: a ratio, not a percent. */
  openings_per_applicant?: Decimal;
  /** The ratio without seasonal adjustment, where published beside the adjusted one. */
  openings_per_applicant_not_seasonally_adjusted?: Decimal;
  /** Open jobs as a percent of filled and open jobs. */
  openings_rate?: Decimal;
  /** The rate without seasonal adjustment, where published beside the adjusted one. */
  openings_rate_not_seasonally_adjusted?: Decimal;
  /** The month YYYY-MM, or for a quarterly series the quarter YYYY-QN. */
  period: string;
  /** Percent change, one decimal, calculated by Narwhal. Of `openings`. Null where the period before was never published. Left out where there are no openings or the series is monthly. */
  quarter_over_quarter?: Decimal;
  released_on?: string;
  /** Whether `openings` and `openings_rate` are seasonally adjusted. */
  seasonally_adjusted: boolean;
  /** What the figures cover. Countries differ. */
  sector: string;
  /** Present only when a distributor, not the original publisher, supplies the data. */
  source?: SeriesSource;
  /** Percent change, one decimal, calculated by Narwhal. Of `openings`. Null where the same period a year before was never published. Left out where there are no openings. */
  year_over_year?: Decimal;
  readonly meta: ResponseMeta;
}
export interface JobVacanciesHistory {
  country: string;
  /** Pass as cursor to read the next page. Always sent; null on the last page. */
  next_cursor?: string;
  observations: Array<JobVacanciesObservation>;
  /** Whether `openings` and `openings_rate` are seasonally adjusted. */
  seasonally_adjusted: boolean;
  /** What the figures cover. Countries differ. */
  sector: string;
  /** Present only when a distributor, not the original publisher, supplies the data. */
  source?: SeriesSource;
  readonly meta: ResponseMeta;
}
export interface JobVacanciesObservation {
  /** The figures of this object that Narwhal calculated. Left out where it calculated none. */
  calculated?: Array<CoreInflationCalculatedItem>;
  /** Percent change, one decimal, calculated by Narwhal. Of `openings`. Null where the period before was never published. Left out where there are no openings or the series is quarterly. */
  month_over_month?: Decimal;
  /** Open jobs newly registered in the period, in thousands. */
  new_openings?: Decimal;
  /** New open jobs in thousands without seasonal adjustment, where published beside the adjusted figure. */
  new_openings_not_seasonally_adjusted?: Decimal;
  /** Open jobs, in thousands. */
  openings?: Decimal;
  /** Open jobs in thousands without seasonal adjustment, where published beside the adjusted figure. */
  openings_not_seasonally_adjusted?: Decimal;
  /** Open jobs for each job applicant: a ratio, not a percent. */
  openings_per_applicant?: Decimal;
  /** The ratio without seasonal adjustment, where published beside the adjusted one. */
  openings_per_applicant_not_seasonally_adjusted?: Decimal;
  /** Open jobs as a percent of filled and open jobs. */
  openings_rate?: Decimal;
  /** The rate without seasonal adjustment, where published beside the adjusted one. */
  openings_rate_not_seasonally_adjusted?: Decimal;
  /** The month YYYY-MM, or for a quarterly series the quarter YYYY-QN. */
  period: string;
  /** Percent change, one decimal, calculated by Narwhal. Of `openings`. Null where the period before was never published. Left out where there are no openings or the series is monthly. */
  quarter_over_quarter?: Decimal;
  /** Percent change, one decimal, calculated by Narwhal. Of `openings`. Null where the same period a year before was never published. Left out where there are no openings. */
  year_over_year?: Decimal;
}
export interface LabourCosts {
  country: string;
  /** An index of the cost of labour per hour worked, where a country publishes one. */
  labour_cost_index?: LabourIndex;
  /** Output per unit of labour input (the United States: per hour worked). */
  labour_productivity?: LabourIndex;
  /** The month YYYY-MM, or for a quarterly series the quarter YYYY-QN. */
  period: string;
  released_on?: string;
  /** Present only when a distributor, not the original publisher, supplies the data. */
  source?: SeriesSource;
  /** Labour compensation per unit of output. */
  unit_labour_costs?: LabourIndex;
  readonly meta: ResponseMeta;
}
export interface LabourCostsHistory {
  country: string;
  /** Pass as cursor to read the next page. Always sent; null on the last page. */
  next_cursor?: string;
  observations: Array<LabourCostsObservation>;
  /** Present only when a distributor, not the original publisher, supplies the data. */
  source?: SeriesSource;
  readonly meta: ResponseMeta;
}
export interface LabourCostsObservation {
  /** An index of the cost of labour per hour worked, where a country publishes one. */
  labour_cost_index?: LabourIndex;
  /** Output per unit of labour input (the United States: per hour worked). */
  labour_productivity?: LabourIndex;
  /** The month YYYY-MM, or for a quarterly series the quarter YYYY-QN. */
  period: string;
  /** Labour compensation per unit of output. */
  unit_labour_costs?: LabourIndex;
}
export interface LabourForceParticipation {
  country: string;
  period: string;
  /** The rate, in percent. */
  rate: Decimal;
  released_on: string;
  /** Present only when a distributor, not the original publisher, supplies the data. */
  source?: SeriesSource;
  readonly meta: ResponseMeta;
}
export interface LabourIndex {
  /** Percent change from the period before at an annual rate, as the publisher prints it (the headline figure of the United States). Left out where it prints none. */
  annualized_change?: Decimal;
  /** The figures of this object that Narwhal calculated. Left out where it calculated none. */
  calculated?: Array<CoreInflationCalculatedItem>;
  /** Base period and base value, for example 2017=100. */
  index_base: string;
  /** Percent change, one decimal, calculated by Narwhal. Null where the period before was never published. Left out for a quarterly series. */
  month_over_month?: Decimal;
  /** Percent change, one decimal, calculated by Narwhal. Null where the period before was never published. Not annualized. Left out for a monthly series. */
  quarter_over_quarter?: Decimal;
  /** Whether the figures are seasonally adjusted. */
  seasonally_adjusted: boolean;
  /** What the index covers. Countries differ. */
  sector: string;
  /** The index. */
  value: Decimal;
  /** Percent change, one decimal, calculated by Narwhal. Null where the same period a year before was never published. */
  year_over_year?: Decimal;
}
export interface LendingBorrower {
  lei?: string;
  name: string;
  value?: Decimal;
}
export interface LineItemsInput {
  /** Only periods ending on or before this day. */
  end_date?: string;
  /** Periods per company, newest first. Default: 1, or every period in the date range (at most 40) when a date is given. */
  limit?: number;
  /** Standard item names, as `fields` of the financials route, or the name of any concept the company reports, exactly as `filings_get_as_reported` lists it (`PaymentsForProceedsFromOtherInvestingActivities`; companies of the US, Korea, Japan, the EU, the EEA and the UK; Taiwan companies take standard items only). A name that is neither is `unknown_field`. A concept figure is the one the period's own filing gives for that period, in the concept's own unit (named in the row's `units`); it works with `period` annual, semiannual and quarterly, not ttm. */
  line_items: Array<string>;
  /** `ttm` is the last four quarters added up at each quarter end (balance-sheet items are those of the last quarter; a company that files only annually gets its fiscal years). The others are as on the financials route. */
  period?: FinancialsPeriod;
  /** Only periods ending on or after this day. */
  start_date?: string;
  /** Company ids (usa:0000320193), registry tickers (usa:AAPL, jpn:7203) or bare US tickers (AAPL). */
  tickers: Array<string>;
}
export interface LineItemsPage {
  /** Tickers or ids that match no company. */
  not_found?: Array<string>;
  results: Array<LineItemsResult>;
  readonly meta: ResponseMeta;
}
export interface LineItemsResult {
  annual?: Array<FinancialRow>;
  as_of?: string;
  basis?: FinancialsBasis;
  currency?: string;
  from_fy?: number;
  id: string;
  quarterly?: Array<FinancialRow>;
  semiannual?: Array<FinancialRow>;
  ttm?: Array<FinancialRow>;
}
export interface ListedSecurity {
  /** The company's SEC Central Index Key, ten digits. */
  cik?: string;
  /** FIGI of the security across one country's exchanges. */
  composite_figi?: string;
  /** Country of the listing, three letters. */
  country?: string;
  /** The currency the listing trades in. */
  currency: string;
  /** FIGI of this listing (OpenFIGI). */
  figi?: string;
  /** Canonical listing id. */
  id: string;
  /** ISIN. */
  isin?: string;
  /** Delisted names only: the last day our symbol list carried it (YYYY-MM-DD). */
  last_listed_on?: string;
  /** The exchange's four-letter code. */
  mic: string;
  name: string;
  /** FIGI of the share class across every country. */
  share_class_figi?: string;
  symbol: string;
  /** What the listing is. An `etf` id is read on the /v1/funds routes. */
  type: ListedSecurityType;
}
export interface LunisolarDate {
  day: number;
  day_pillar: string;
  days_in_month: number;
  leap_month: boolean;
  method: string;
  month: number;
  year: number;
  year_pillar: string;
  zodiac: string;
}
export interface MoneyDefinition {
  annualization: GdpGrowthAnnualization;
  price_basis: GovernmentConsumptionHistoryPriceBasis;
  reference_period?: string;
  seasonal_adjustment: BusinessConfidenceHistorySeasonalAdjustment;
}
export interface MoneySupplyDefinition {
  aggregate: string;
  definition_label: string;
  seasonal_adjustment: BusinessConfidenceHistorySeasonalAdjustment;
}
export interface MoneySupplyHistory {
  /** Always `broad_money` here. */
  aggregate: string;
  country: string;
  currency?: string;
  /** The aggregate's name at its source: Broad Money in the International Monetary Fund's dataset, M2 for the United States. */
  definition_label: string;
  /** Pass as cursor to read the next page. Always sent; null on the last page. */
  next_cursor?: string;
  observations: Array<DepthObservation>;
  /** Always `not_seasonally_adjusted` here. */
  seasonal_adjustment: BusinessConfidenceHistorySeasonalAdjustment;
  series_id: string;
  /** Who published the figure. For the countries read from the International Monetary Fund, `publisher` is the body the Fund's series metadata names as the original source and `distributor` is the Fund, which Narwhal reads it from. For the United States both are the Board of Governors of the Federal Reserve System, which Narwhal reads from the Board's own H.6 release. One source per series, for its whole history. */
  source: SeriesSource;
  /** Always `currency` here. */
  unit: AverageWagesHistoryUnit;
  readonly meta: ResponseMeta;
}
export interface MoneySupplyLatest {
  /** Always `broad_money` here. */
  aggregate: string;
  country: string;
  currency?: string;
  /** The aggregate's name at its source: Broad Money in the International Monetary Fund's dataset, M2 for the United States. */
  definition_label: string;
  period: string;
  /** `preliminary` when the publisher marks the figure provisional. Left out otherwise. */
  release_status?: string;
  /** Always `not_seasonally_adjusted` here. */
  seasonal_adjustment: BusinessConfidenceHistorySeasonalAdjustment;
  series_id: string;
  /** Who published the figure. For the countries read from the International Monetary Fund, `publisher` is the body the Fund's series metadata names as the original source and `distributor` is the Fund, which Narwhal reads it from. For the United States both are the Board of Governors of the Federal Reserve System, which Narwhal reads from the Board's own H.6 release. One source per series, for its whole history. */
  source: SeriesSource;
  status?: AverageWagesLatestStatus;
  /** Always `currency` here. */
  unit: AverageWagesHistoryUnit;
  value: Decimal;
  readonly meta: ResponseMeta;
}
export interface MoneySupplySeries {
  readonly kind: "MoneySupplySeries";
  country: string;
  currency?: string;
  definition: MoneySupplyDefinition;
  family: string;
  first_period?: string;
  frequency: string;
  /** Present and true only for the series served when no series_id is given. */
  is_default?: boolean;
  last_period?: string;
  name: string;
  series_id: string;
  unit: string;
}
export interface NoContent {
  readonly meta: ResponseMeta;
}
export interface PalmoilFfbMarketHistory {
  readonly kind: "PalmoilFfbMarketHistory";
  currency: string;
  /** Pass as cursor to read the next page. Always sent; null on the last page. */
  next_cursor?: string;
  observations: Array<PalmoilFfbObservation>;
  series_id: string;
  unit: string;
  /** Canonical lowercase name of the unit, the same on every surface that uses it, for example barrel, troy_ounce, mmbtu or tonne. `unit` keeps the source's wording. */
  unit_key: string;
  readonly meta: ResponseMeta;
}
export interface PalmoilFfbMarketPrice {
  readonly kind: "PalmoilFfbMarketPrice";
  currency: string;
  period_end: string;
  period_start: string;
  price: Decimal;
  revision: number;
  series_id: string;
  unit: string;
  /** Canonical lowercase name of the unit, the same on every surface that uses it, for example barrel, troy_ounce, mmbtu or tonne. `unit` keeps the source's wording. */
  unit_key: string;
  readonly meta: ResponseMeta;
}
export interface PalmoilFfbObservation {
  readonly kind: "PalmoilFfbObservation";
  period_end: string;
  period_start: string;
  price: Decimal;
  revision: number;
}
export interface PalmoilMarketHistory {
  readonly kind: "PalmoilMarketHistory";
  currency: string;
  /** Pass as cursor to read the next page. Always sent; null on the last page. */
  next_cursor?: string;
  observations: Array<PalmoilMarketObservation>;
  series_id: string;
  unit: string;
  /** Canonical lowercase name of the unit, the same on every surface that uses it, for example barrel, troy_ounce, mmbtu or tonne. `unit` keeps the source's wording. */
  unit_key: string;
  readonly meta: ResponseMeta;
}
export interface PalmoilMarketObservation {
  readonly kind: "PalmoilMarketObservation";
  period_end: string;
  period_start: string;
  price: Decimal;
  price_month: string;
  revision: number;
}
export interface PalmoilMarketPrice {
  readonly kind: "PalmoilMarketPrice";
  currency: string;
  period_end: string;
  period_start: string;
  price: Decimal;
  price_month: string;
  revision: number;
  series_id: string;
  unit: string;
  /** Canonical lowercase name of the unit, the same on every surface that uses it, for example barrel, troy_ounce, mmbtu or tonne. `unit` keeps the source's wording. */
  unit_key: string;
  readonly meta: ResponseMeta;
}
export interface PalmoilScalarHistory {
  readonly kind: "PalmoilScalarHistory";
  currency: string;
  /** Pass as cursor to read the next page. Always sent; null on the last page. */
  next_cursor?: string;
  observations: Array<PalmoilScalarObservation>;
  series_id: string;
  unit: string;
  /** Canonical lowercase name of the unit, the same on every surface that uses it, for example barrel, troy_ounce, mmbtu or tonne. `unit` keeps the source's wording. */
  unit_key: string;
  readonly meta: ResponseMeta;
}
export interface PalmoilScalarObservation {
  readonly kind: "PalmoilScalarObservation";
  period_end: string;
  period_start: string;
  price: Decimal;
  revision: number;
}
export interface PalmoilScalarPrice {
  readonly kind: "PalmoilScalarPrice";
  currency: string;
  period_end: string;
  period_start: string;
  price: Decimal;
  revision: number;
  series_id: string;
  unit: string;
  /** Canonical lowercase name of the unit, the same on every surface that uses it, for example barrel, troy_ounce, mmbtu or tonne. `unit` keeps the source's wording. */
  unit_key: string;
  readonly meta: ResponseMeta;
}
export interface PalmoilScalarSeries {
  readonly kind: "PalmoilScalarSeries";
  /** Regional scope. Left out for a national series. */
  area?: string;
  country: string;
  coverage_end: string;
  coverage_start: string;
  currency: string;
  frequency: PalmoilFrequency;
  observation_type: string;
  period_type: PalmoilPeriodType;
  price_type: PalmoilScalarPriceType;
  product: PalmoilProduct;
  series_id: string;
  /** `discontinued` when the newest observation ended more than three of the series' own periods ago (at least 30 days, a year for irregular series); the series is no longer updated and its latest price is not current. Otherwise `active`. */
  status: PalmoilScalarSeriesStatus;
  unit: PalmoilScalarUnit;
  /** Canonical lowercase name of the unit, the same on every surface that uses it, for example barrel, troy_ounce, mmbtu or tonne. `unit` keeps the source's wording. */
  unit_key: string;
}
export interface PalmoilScheduleHistory {
  readonly kind: "PalmoilScheduleHistory";
  currency: string;
  /** Pass as cursor to read the next page. Always sent; null on the last page. */
  next_cursor?: string;
  observations: Array<PalmoilScheduleObservation>;
  series_id: string;
  unit: string;
  /** Canonical lowercase name of the unit, the same on every surface that uses it, for example barrel, troy_ounce, mmbtu or tonne. `unit` keeps the source's wording. */
  unit_key: string;
  readonly meta: ResponseMeta;
}
export interface PalmoilScheduleObservation {
  readonly kind: "PalmoilScheduleObservation";
  period_end: string;
  period_start: string;
  prices: Array<CommodityOilPalmFfbAgePrice>;
  revision: number;
}
export interface PalmoilSchedulePrice {
  readonly kind: "PalmoilSchedulePrice";
  currency: string;
  period_end: string;
  period_start: string;
  prices: Array<CommodityOilPalmFfbAgePrice>;
  revision: number;
  series_id: string;
  unit: string;
  /** Canonical lowercase name of the unit, the same on every surface that uses it, for example barrel, troy_ounce, mmbtu or tonne. `unit` keeps the source's wording. */
  unit_key: string;
  readonly meta: ResponseMeta;
}
export interface PalmoilScheduleSeries {
  readonly kind: "PalmoilScheduleSeries";
  /** Regional scope. Left out for a national series. */
  area?: string;
  country: string;
  coverage_end: string;
  coverage_start: string;
  currency: string;
  frequency: PalmoilFrequency;
  observation_type: string;
  period_type: string;
  price_type: string;
  /** Left out when the source names no arrangement. */
  producer_arrangement?: ProducerArrangement;
  product: string;
  series_id: string;
  /** `discontinued` when the newest observation ended more than three of the series' own periods ago (at least 30 days, a year for irregular series); the series is no longer updated and its latest price is not current. Otherwise `active`. */
  status: PalmoilScalarSeriesStatus;
  unit: string;
  /** Canonical lowercase name of the unit, the same on every surface that uses it, for example barrel, troy_ounce, mmbtu or tonne. `unit` keeps the source's wording. */
  unit_key: string;
}
export interface PalmoilSeriesDiscovery {
  /** Pass as cursor to read the next page. Always sent; null on the last page. */
  next_cursor?: string;
  series: Array<PalmoilSeries>;
  readonly meta: ResponseMeta;
}
export interface Payrolls {
  /** The figures of this object that Narwhal calculated. Left out where it calculated none. */
  calculated?: Array<string>;
  /** Change from the period before, thousands of jobs, calculated by Narwhal. Null where the period before was never published. */
  change?: Decimal;
  /** Jobs, in thousands. */
  value: Decimal;
}
export interface PersianDate {
  day: number;
  days_in_month: number;
  method: string;
  month: number;
  year: number;
}
export interface PhysicalLatest {
  attribution: string;
  currency: string;
  period_end: string;
  period_start: string;
  price: Decimal;
  /** Publication date. Left out when the source gives none. */
  published_on?: string;
  revision: number;
  series_id: string;
  unit: string;
  /** Canonical lowercase name of the unit, the same on every surface that uses it, for example barrel, troy_ounce, mmbtu or tonne. `unit` keeps the source's wording. */
  unit_key?: string;
  unit_quantity: Decimal;
  readonly meta: ResponseMeta;
}
export interface PhysicalObservation {
  period_end: string;
  period_start: string;
  price: Decimal;
  /** Publication date. Left out when the source gives none. */
  published_on?: string;
  revision: number;
}
export interface PhysicalObservations {
  attribution: string;
  currency: string;
  /** Pass as cursor to read the next page. Always sent; null on the last page. */
  next_cursor?: string;
  observations: Array<PhysicalObservation>;
  series_id: string;
  unit: string;
  /** Canonical lowercase name of the unit, the same on every surface that uses it, for example barrel, troy_ounce, mmbtu or tonne. `unit` keeps the source's wording. */
  unit_key?: string;
  unit_quantity: Decimal;
  readonly meta: ResponseMeta;
}
export interface PhysicalSeries {
  /** Regional scope. Left out for a national or world series. */
  area?: string;
  attribution: string;
  /** Price definition. Left out when the source gives none. */
  basis?: string;
  /** The crude oil benchmark: wti, brent, urals or dubai. Sent on crude oil only; a crude oil row without it is crude oil as a whole. */
  benchmark?: CommodityBenchmark;
  category: PhysicalCategory;
  commodity: string;
  /** Stable key for the commodity, the same on spot, futures, predictions and physical prices, for example gold or crude-oil. Use it to join them. Left out for retail fuels, which no futures or spot row matches. */
  commodity_key?: string;
  country: string;
  coverage_end: string;
  coverage_start: string;
  currency: string;
  description: string;
  frequency: PhysicalFrequency;
  price_type: PhysicalPriceType;
  product: string;
  series_id: string;
  /** `discontinued` when the newest observation ended more than three of the series' own periods ago (at least 30 days, a year for irregular series); the series is no longer updated and its latest price is not current. Otherwise `active`. */
  status: PalmoilScalarSeriesStatus;
  /** True when the price includes value-added tax (China domestic prices include 13% VAT), false when it excludes it. Left out when the source does not say. */
  tax_included?: boolean;
  unit: string;
  /** Canonical lowercase name of the unit, the same on every surface that uses it, for example barrel, troy_ounce, mmbtu or tonne. `unit` keeps the source's wording. */
  unit_key?: string;
  unit_quantity: Decimal;
  readonly meta: ResponseMeta;
}
export interface PhysicalSeriesPage {
  /** Pass as cursor to read the next page. Always sent; null on the last page. */
  next_cursor?: string;
  series: Array<PhysicalSeries>;
  readonly meta: ResponseMeta;
}
export interface PointPolicyRate {
  readonly kind: "PointPolicyRate";
  announced_on?: string;
  authority: string;
  country: string;
  currency: string;
  effective_on?: string;
  instrument: string;
  observed_on?: string;
  qualifier: PointPolicyRateQualifier;
  rate: Decimal;
  rate_type: string;
  unit: string;
  readonly meta: ResponseMeta;
}
export interface PolicyPath {
  as_of?: string;
  meetings: Array<PolicyPathMeeting>;
  readonly meta: ResponseMeta;
}
export interface PolicyPathDay {
  date: string;
  meetings: Array<PolicyPathOdds>;
}
export interface PolicyPathHistory {
  days: Array<PolicyPathDay>;
  meeting_dates: Array<PolicyPathMeetingDate>;
  readonly meta: ResponseMeta;
}
export interface PolicyPathMeeting {
  cumulative_change_bps: Decimal;
  event_id: string;
  expected_change_bps: Decimal;
  p_cut: string;
  p_hike: string;
  p_hold: string;
  resolves_at?: string;
}
export interface PolicyPathMeetingDate {
  event_id: string;
  resolves_at?: string;
}
export interface PolicyPathOdds {
  cumulative_change_bps: Decimal;
  event_id: string;
  expected_change_bps: Decimal;
  p_cut: string;
  p_hike: string;
  p_hold: string;
}
export interface PolicyRateHistoryResponse {
  country: string;
  /** Pass as cursor to read the next page. Always sent; null on the last page. */
  next_cursor?: string;
  observations: Array<PolicyRateObservation>;
  readonly meta: ResponseMeta;
}
export interface PopulationHistory {
  /** When the source last updated the newest observation on this page. */
  as_of?: string;
  country: string;
  frequency: string;
  /** Pass as cursor to read the next page. Always sent; null on the last page. */
  next_cursor?: string;
  observations: Array<PopulationHistoryObservation>;
  /** Present only when a distributor, not the original publisher, supplies the data. */
  source?: SeriesSource;
  /** Never sent: every account gets the full history. */
  start?: string;
  unit: string;
  readonly meta: ResponseMeta;
}
export interface PopulationHistoryObservation {
  /** When Narwhal first stored this period (version=first_reported only). Where the measures of one period were first stored at different times, the latest of them. A period released before Narwhal began capturing shows our first capture, not the agency's original release. */
  first_reported_at?: string;
  period: string;
  /** Total population, in persons (mid-year). */
  value: Decimal;
}
export interface PositionsHistory {
  /** Our commodity id, on the main contract of a commodity we serve. */
  commodity?: string;
  contract_units?: string;
  /** ISO 4217 code, on the main contract of a currency we serve. */
  currency?: string;
  /** The CFTC's commodity group. */
  group?: string;
  /** CFTC contract market code. */
  market: string;
  /** The CFTC's market and exchange name. */
  name: string;
  /** Pass as cursor to read the next page. Always sent; null on the last page. */
  next_cursor?: string;
  report: PositionsHistoryReport;
  source?: string;
  weeks: Array<PositionsWeek>;
  readonly meta: ResponseMeta;
}
export interface PositionsMarket {
  /** Our commodity id, on the main contract of a commodity we serve. */
  commodity?: string;
  contract_units?: string;
  /** ISO 4217 code, on the main contract of a currency we serve. */
  currency?: string;
  /** The CFTC's commodity group. */
  group?: string;
  /** CFTC contract market code. */
  market: string;
  /** The CFTC's market and exchange name. */
  name: string;
  /** The newest week held. */
  report_date: string;
  reports: Array<PositionsReportWeek>;
  source?: string;
  readonly meta: ResponseMeta;
}
export interface PositionsMarketEntry {
  /** Our commodity id, on the main contract of a commodity we serve. */
  commodity?: string;
  contract_units?: string;
  /** ISO 4217 code, on the main contract of a currency we serve. */
  currency?: string;
  /** The CFTC's commodity group. */
  group?: string;
  /** CFTC contract market code. */
  market: string;
  /** The CFTC's market and exchange name. */
  name: string;
  /** The newest week held. */
  report_date: string;
  reports: Array<PositionsHistoryReport>;
}
export interface PositionsMarkets {
  markets: Array<PositionsMarketEntry>;
  source?: string;
  readonly meta: ResponseMeta;
}
export interface PositionsReportWeek {
  open_interest: number;
  open_interest_change?: number;
  report: PositionsHistoryReport;
  /** The Tuesday the positions are counted on. */
  report_date: string;
  traders: Array<TraderPositions>;
}
export interface PositionsWeek {
  open_interest: number;
  open_interest_change?: number;
  /** The Tuesday the positions are counted on. */
  report_date: string;
  traders: Array<TraderPositions>;
}
export interface PredictionAccuracy {
  /** Settled events of the topic. Void events are not counted. */
  events_settled: number;
  leads: Array<PredictionAccuracyLead>;
  /** What the topic is measured by: median_error for a price topic (how far the market's median was from the settled value), favourite_won for a yes/no topic (how often the favourite won). Null for extreme and timing topics, which are not measured. */
  measure?: PredictionAccuracyMeasure;
  shape: PredictionShape;
  topic_id: string;
  /** Combined unit text such as usd_per_barrel; the unit of the two error figures. */
  unit?: string;
  /** Canonical lowercase name of the unit, the same on every surface that uses it, for example barrel, troy_ounce, mmbtu or tonne. `unit` keeps the source's wording. */
  unit_key?: string;
  readonly meta: ResponseMeta;
}
export interface PredictionAccuracyLead {
  /** Settled events behind the figures of this row: with a live blended quote at this lead and a settled outcome (for a yes/no topic, also one favourite: exactly 50% has none). */
  events: number;
  /** Yes/no topics (measure favourite_won): the share of events the favourite won, between 0 and 1. Null below 20 events, and always null on a price topic. */
  favourite_won_rate?: Decimal;
  /** How long before the close the market is read: 1h, 1d or 7d. The market is the last stored quote at or before that time, and only when it was live and the topic had a blended value then. */
  lead: PredictionAccuracyLeadLead;
  /** Price topics (measure median_error): the average distance, in the topic's unit, between the market's median and the settled value. Null below 20 events, and always null on a yes/no topic. */
  mean_abs_error?: Decimal;
  /** Price topics (measure median_error): the middle distance, in the topic's unit, between the market's median and the settled value. Null below 20 events, and always null on a yes/no topic. */
  median_abs_error?: Decimal;
  /** Why the figures are null: too_few_events, or shape_not_measured for extreme and timing topics (their settled outcomes cannot be matched to the stored quotes). Null when the figures are given. */
  reason?: PredictionAccuracyLeadReason;
}
export interface PredictionAccuracyList {
  /** Every topic with at least one settled event, ended topics included, ordered by topic id. */
  topics: Array<PredictionAccuracy>;
  readonly meta: ResponseMeta;
}
export interface PredictionBar {
  close: string;
  high?: string;
  low?: string;
  open?: string;
  /** Start of the bar. */
  timestamp: string;
}
export interface PredictionEventSummary {
  /** The crude oil benchmark: wti, brent, urals or dubai. Sent on crude oil only; a crude oil row without it is crude oil as a whole. */
  benchmark?: CommodityBenchmark;
  closes_at?: string;
  /** Stable key for the commodity, the same on spot, futures, predictions and physical prices, for example gold or crude-oil. Use it to join them. Sent only when the market is on a commodity price. */
  commodity_key?: string;
  event_id: string;
  question: string;
  /** Economic calendar release this market resolves on, only when Narwhal publishes that release. */
  release_id?: string;
  resolves_at?: string;
  /** The venues' results, on settled and void events as soon as the venues report them. */
  result?: PredictionResultSummary;
  shape: PredictionShape;
  status: PredictionEventStatus;
  topic_id: string;
}
export interface PredictionEventsPage {
  events: Array<PredictionEventSummary>;
  /** Pass as cursor to read the next page. Always sent; null on the last page. */
  next_cursor?: string;
  readonly meta: ResponseMeta;
}
export interface PredictionHistory {
  /** The venue whose market a chart line comes from before capture started. */
  backfill_venue?: Venue;
  /** Never sent: the answer covers the whole requested window. */
  end?: string;
  /** Always sent; null on the last page. Otherwise pass it as cursor, with the same start, end and interval, for the next page. A page holds about 5,000 bars. */
  next_cursor?: string;
  series: Array<PredictionSeries>;
  readonly meta: ResponseMeta;
}
export interface PredictionResult {
  /** When Narwhal found that the outcome or value of a final result had changed. Sent only if it did. */
  amended_at?: string;
  /** True when every venue's result is final. */
  final: boolean;
  /** Latest available venue settlement time, sent once every venue has a result row or is marked unavailable, whether final or not. Omitted if no settlement time exists. */
  settled_at?: string;
  venues: Array<PredictionResultVenue>;
}
export interface PredictionResultMarket {
  /** Kalshi market ticker or Polymarket market id. */
  market_id: string;
  /** Kalshi: yes, no, void or scalar. Polymarket: the winning outcome's label, split for a 50-50 resolution, custom for a custom payout, or unresolved. */
  outcome: string;
  /** Kalshi: the YES settlement price in dollars (yes 1, no 0). Polymarket: the winning outcome's final price (1 for a clean win; the top payout for split and custom). Read it with the outcome. Null when the venue gives none. */
  value?: Decimal;
}
export interface PredictionResultSummary {
  /** When Narwhal found that the outcome or value of a final result had changed. Sent only if it did. */
  amended_at?: string;
  /** True when every venue's result is final. */
  final: boolean;
  /** Latest available venue settlement time, sent once every venue has a result row or is marked unavailable, whether final or not. Omitted if no settlement time exists. */
  settled_at?: string;
}
export interface PredictionResultVenue {
  /** When Narwhal found that the outcome or value of a final result had changed (a dispute or amendment). Sent only if it did. */
  amended_at?: string;
  /** True once the venue has finalized the result. A result the venue has determined but not finalized can still change. */
  final?: boolean;
  markets: Array<PredictionResultMarket>;
  /** When the venue settled the market. */
  settled_at?: string;
  /** Sent only when true: the venue has removed this event's markets and Narwhal holds no result for them. Such a venue does not hold the event's final open. */
  unavailable?: boolean;
  venue: Venue;
}
export interface PredictionSeries {
  active_from: string;
  /** Sent only once the series has ended. */
  active_to?: string;
  bars: Array<PredictionBar>;
  key: string;
}
export interface PredictionTopic {
  /** The crude oil benchmark: wti, brent, urals or dubai. Sent on crude oil only; a crude oil row without it is crude oil as a whole. */
  benchmark?: CommodityBenchmark;
  /** The calendar release family this topic follows, when it follows one. */
  calendar?: TopicCalendar;
  /** Stable key for the commodity, the same on spot, futures, predictions and physical prices, for example gold or crude-oil. Use it to join them. Sent only when the market is on a commodity price. */
  commodity_key?: string;
  /** The day the topic ended: its question is over, or its venue stopped listing it. Null on a live topic. An ended topic is left out of the topics list unless include_ended is true, and a read by its id still answers. */
  ended?: string;
  group: TopicGroup;
  /** The first open event of the topic, when there is one. */
  next_event_id?: string;
  /** Currency the price is in, when `unit` combines it with the unit, for example USD for usd_per_barrel. */
  price_currency?: string;
  resolution_kind: ResolutionKind;
  shape: PredictionShape;
  title: string;
  topic_id: string;
  /** Combined unit text such as usd_per_barrel. */
  unit?: string;
  /** Canonical lowercase name of the unit, the same on every surface that uses it, for example barrel, troy_ounce, mmbtu or tonne. `unit` keeps the source's wording. */
  unit_key?: string;
  venues: Array<Venue>;
}
export interface PredictionTopicDetail {
  /** The crude oil benchmark: wti, brent, urals or dubai. Sent on crude oil only; a crude oil row without it is crude oil as a whole. */
  benchmark?: CommodityBenchmark;
  /** The calendar release family this topic follows, when it follows one. */
  calendar?: TopicCalendar;
  /** Stable key for the commodity, the same on spot, futures, predictions and physical prices, for example gold or crude-oil. Use it to join them. Sent only when the market is on a commodity price. */
  commodity_key?: string;
  /** The day the topic ended: its question is over, or its venue stopped listing it. Null on a live topic. An ended topic is left out of the topics list unless include_ended is true, and a read by its id still answers. */
  ended?: string;
  /** Upcoming and trading events, then the five most recent non-open events (closed, settled or void), ordered by resolution time. */
  events: Array<PredictionTopicEvent>;
  group: TopicGroup;
  /** Currency the price is in, when `unit` combines it with the unit, for example USD for usd_per_barrel. */
  price_currency?: string;
  resolution_kind: ResolutionKind;
  shape: PredictionShape;
  title: string;
  topic_id: string;
  /** Combined unit text such as usd_per_barrel. */
  unit?: string;
  /** Canonical lowercase name of the unit, the same on every surface that uses it, for example barrel, troy_ounce, mmbtu or tonne. `unit` keeps the source's wording. */
  unit_key?: string;
  venues: Array<Venue>;
  readonly meta: ResponseMeta;
}
export interface PredictionTopicEvent {
  closes_at?: string;
  event_id: string;
  question: string;
  /** Economic calendar release this market resolves on, only when Narwhal publishes that release. */
  release_id?: string;
  resolves_at?: string;
  /** The venues' results, on settled and void events as soon as the venues report them. */
  result?: PredictionResultSummary;
  status: PredictionEventStatus;
}
export interface PredictionTopics {
  topics: Array<PredictionTopic>;
  readonly meta: ResponseMeta;
}
export interface PredictionVenue {
  /** Sent only for a venue left out of the probabilities. */
  excluded_reason?: VenueExclusionReason;
  /** How this venue's market differs from the event; sent only when it does. */
  match?: VenueMatch;
  open_interest_usd?: Decimal;
  /** The venue's own resolution rules, capped at 2,000 characters. */
  rules_text?: string;
  rules_url?: string;
  /** Sent once the venue has settled or voided its market. */
  settlement?: PredictionVenueSettlement;
  settlement_source?: string;
  url: string;
  venue: Venue;
  volume_24h_usd?: Decimal;
  /** Sent only for a blended venue. */
  weight?: string;
}
export interface PredictionWebhookEvent {
  /** Left out when not set. */
  closes_at?: string;
  /** The prediction market ID, returned as `event_id` by the prediction routes. The outer `event_id` identifies the delivery. */
  prediction_event_id: string;
  /** Calendar release, sent only when the public calendar serves it. */
  release_id?: string;
  /** Left out when not set. */
  resolves_at?: string;
  settlements: Array<PredictionWebhookSettlement>;
  shape: PredictionShape;
  status: PredictionWebhookStatus;
  topic_id: string;
}
export interface PredictionWebhookSettlement {
  status: SettlementStatus;
  venue: Venue;
}
export interface Problem {
  /** Stable machine-readable error code. Documented values are listed in `x-narwhal-codes`; the list may grow, so treat an unknown code by its HTTP status. */
  code: string;
  detail: string;
  request_id: string;
  status: number;
  title: string;
  type: string;
}
export interface ProducerPricesDefinition {
  base_period: string;
  base_value: Decimal;
  market: ProducerPricesDefinitionMarket;
  producer_scope: string;
  seasonal_adjustment: BusinessConfidenceHistorySeasonalAdjustment;
}
export interface ProducerPricesHistory {
  /** The period the index is 100 in: a year (`2021` for Eurostat's series, `2015` for the United Kingdom) or a month (`2009-11` for the United States, `2018-12` for Brazil, `2020-01` for Canada, `2015-12` for Argentina). */
  base_period: string;
  /** The index value in the base period. 100 for every series here. */
  base_value: Decimal;
  country: string;
  currency?: string;
  /** The market the prices are for. `domestic` is output sold on the home market, not exports: Eurostat's series, the United Kingdom, Brazil and Argentina. `total` is the United States and Canada, whose indexes include exports. */
  market: ProducerPricesDefinitionMarket;
  /** Pass as cursor to read the next page. Always sent; null on the last page. */
  next_cursor?: string;
  observations: Array<IndustrialObservation>;
  /** The industry or products the index covers, in the series' own words: NACE Rev. 2 sections B to E36 (industry except construction, sewerage, waste management and remediation) for Eurostat's series; final demand for the United States; manufactured products excluding duty for the United Kingdom; goods manufactured in Canada; general industry (extractive and manufacturing) for Brazil; the general level of INDEC's producer price index at basic prices for Argentina. */
  producer_scope: string;
  /** `not_seasonally_adjusted` for every series but the United States, which is `seasonally_adjusted`. */
  seasonal_adjustment: BusinessConfidenceHistorySeasonalAdjustment;
  series_id: string;
  /** Who published the index. `publisher` is the statistics body whose index it is; `distributor` is the body Narwhal reads it from. One source per series, for its whole history. */
  source: SeriesSource;
  /** Always `index`. */
  unit: AverageWagesHistoryUnit;
  readonly meta: ResponseMeta;
}
export interface ProducerPricesLatest {
  /** The period the index is 100 in: a year (`2021` for Eurostat's series, `2015` for the United Kingdom) or a month (`2009-11` for the United States, `2018-12` for Brazil, `2020-01` for Canada, `2015-12` for Argentina). */
  base_period: string;
  /** The index value in the base period. 100 for every series here. */
  base_value: Decimal;
  /** The change fields Narwhal calculated from the figures of the series. Left out when every change is `null`. */
  calculated?: Array<AverageWagesLatestCalculatedItem>;
  country: string;
  currency?: string;
  /** The market the prices are for. `domestic` is output sold on the home market, not exports: Eurostat's series, the United Kingdom, Brazil and Argentina. `total` is the United States and Canada, whose indexes include exports. */
  market: ProducerPricesDefinitionMarket;
  /** Percent change from the month before. Calculated by Narwhal from the figures of the series and rounded to one decimal, so it can differ slightly from a publisher's own figure. `null` when the earlier period is not in the series, a period between the two is missing, or the series breaks between them. */
  month_over_month?: Decimal;
  period: string;
  /** The industry or products the index covers, in the series' own words: NACE Rev. 2 sections B to E36 (industry except construction, sewerage, waste management and remediation) for Eurostat's series; final demand for the United States; manufactured products excluding duty for the United Kingdom; goods manufactured in Canada; general industry (extractive and manufacturing) for Brazil; the general level of INDEC's producer price index at basic prices for Argentina. */
  producer_scope: string;
  /** `preliminary` when the publisher marks the figure provisional. Left out otherwise. */
  release_status?: string;
  /** `not_seasonally_adjusted` for every series but the United States, which is `seasonally_adjusted`. */
  seasonal_adjustment: BusinessConfidenceHistorySeasonalAdjustment;
  series_id: string;
  /** Who published the index. `publisher` is the statistics body whose index it is; `distributor` is the body Narwhal reads it from. One source per series, for its whole history. */
  source: SeriesSource;
  status?: AverageWagesLatestStatus;
  /** Always `index`. */
  unit: AverageWagesHistoryUnit;
  value: Decimal;
  /** Percent change from the same period a year earlier. Calculated by Narwhal from the figures of the series and rounded to one decimal, so it can differ slightly from a publisher's own figure. `null` when the earlier period is not in the series, a period between the two is missing, or the series breaks between them. */
  year_over_year?: Decimal;
  readonly meta: ResponseMeta;
}
export interface ProducerSeries {
  readonly kind: "ProducerSeries";
  country: string;
  currency?: string;
  definition: ProducerPricesDefinition;
  family: string;
  first_period?: string;
  frequency: string;
  /** Present and true only for the series served when no series_id is given. */
  is_default?: boolean;
  last_period?: string;
  name: string;
  series_id: string;
  unit: string;
}
export interface ProfileCurrency {
  code: string;
  decimals: number;
  name: string;
  symbol: string;
}
export interface ProfileFigure {
  date: string;
  lower_bound?: Decimal;
  note?: string;
  source?: ProfileSource;
  unit: string;
  upper_bound?: Decimal;
  value?: string;
}
export interface ProfileSource {
  distributor?: string;
  publisher: string;
}
export interface PropertyDefinition {
  base_period?: string;
  base_value?: Decimal;
  derivation?: string;
  dwelling_scope: string;
  geographic_scope: string;
  measure: PropertyDefinitionMeasure;
  price_basis: EffectiveRateType;
  property_type: PropertyDefinitionPropertyType;
  seasonal_adjustment: BusinessConfidenceHistorySeasonalAdjustment;
}
export interface PropertyPricesHistory {
  /** The year the index is 100 in. Present for the index level only. 2025 for the Eurostat series but France's, which is 2015; 2010 for the BIS series. */
  base_period?: string;
  /** The index value in the base year. Present for the index level only. */
  base_value?: Decimal;
  /** Present, as true, only on the two rates: Narwhal calculated them from the published index as 100 times the index over the index a quarter (or four quarters) earlier, less 1, rounded to one decimal. A quarter whose two index values cannot fix the rounded rate has no rate. */
  calculated?: boolean;
  country: string;
  currency?: string;
  /** The dwellings the index covers: all dwellings bought by households, new and existing, for Eurostat's series; the BIS series differ by country and the text says which dwellings, and from when where the BIS spliced an earlier compilation. */
  dwelling_scope: string;
  /** The area the index covers: the whole country for most series; some BIS series cover cities or urban areas, and where the BIS spliced an earlier compilation into the series the text says from when each one holds. */
  geographic_scope: string;
  /** `level` is the index level; `quarter_over_quarter` and `year_over_year` are the change on the previous quarter and on the same quarter a year earlier, in percent. */
  measure: PropertyDefinitionMeasure;
  /** Pass as cursor to read the next page. Always sent; null on the last page. */
  next_cursor?: string;
  observations: Array<SignedDepthObservation>;
  /** Always `nominal` here: prices in money of the day, not deflated. */
  price_basis: EffectiveRateType;
  /** Always `residential` here: dwellings. */
  property_type: PropertyDefinitionPropertyType;
  /** `not_seasonally_adjusted` for every series but the BIS series of the United States and South Africa, which are `seasonally_adjusted`. */
  seasonal_adjustment: BusinessConfidenceHistorySeasonalAdjustment;
  series_id: string;
  /** Who published the index. `publisher` is the statistics body whose index it is; `distributor` is the body Narwhal reads it from. One source per series, for its whole history. */
  source: SeriesSource;
  unit: AverageWagesHistoryUnit;
  readonly meta: ResponseMeta;
}
export interface PropertyPricesLatest {
  /** The year the index is 100 in. Present for the index level only. 2025 for the Eurostat series but France's, which is 2015; 2010 for the BIS series. */
  base_period?: string;
  /** The index value in the base year. Present for the index level only. */
  base_value?: Decimal;
  /** Present, as true, only on the two rates: Narwhal calculated them from the published index as 100 times the index over the index a quarter (or four quarters) earlier, less 1, rounded to one decimal. A quarter whose two index values cannot fix the rounded rate has no rate. */
  calculated?: boolean;
  country: string;
  currency?: string;
  /** The dwellings the index covers: all dwellings bought by households, new and existing, for Eurostat's series; the BIS series differ by country and the text says which dwellings, and from when where the BIS spliced an earlier compilation. */
  dwelling_scope: string;
  /** The area the index covers: the whole country for most series; some BIS series cover cities or urban areas, and where the BIS spliced an earlier compilation into the series the text says from when each one holds. */
  geographic_scope: string;
  /** `level` is the index level; `quarter_over_quarter` and `year_over_year` are the change on the previous quarter and on the same quarter a year earlier, in percent. */
  measure: PropertyDefinitionMeasure;
  period: string;
  /** Always `nominal` here: prices in money of the day, not deflated. */
  price_basis: EffectiveRateType;
  /** Always `residential` here: dwellings. */
  property_type: PropertyDefinitionPropertyType;
  /** `preliminary` when the publisher marks the figure provisional. Left out otherwise. */
  release_status?: string;
  /** `not_seasonally_adjusted` for every series but the BIS series of the United States and South Africa, which are `seasonally_adjusted`. */
  seasonal_adjustment: BusinessConfidenceHistorySeasonalAdjustment;
  series_id: string;
  /** Who published the index. `publisher` is the statistics body whose index it is; `distributor` is the body Narwhal reads it from. One source per series, for its whole history. */
  source: SeriesSource;
  status?: AverageWagesLatestStatus;
  unit: AverageWagesHistoryUnit;
  value: Decimal;
  readonly meta: ResponseMeta;
}
export interface PropertyPricesSeries {
  readonly kind: "PropertyPricesSeries";
  country: string;
  currency?: string;
  definition: PropertyDefinition;
  family: string;
  first_period?: string;
  frequency: string;
  /** Present and true only for the series served when no series_id is given. */
  is_default?: boolean;
  last_period?: string;
  name: string;
  series_id: string;
  unit: HarmonisedInflationSeriesUnit;
}
export interface Quote {
  /** Venue market ids behind this row: Kalshi tickers or Polymarket YES token ids. */
  market_ids: Array<string>;
  probability: string;
  venue: Venue;
}
export interface RangePolicyRate {
  readonly kind: "RangePolicyRate";
  announced_on?: string;
  authority: string;
  country: string;
  currency: string;
  effective_on?: string;
  instrument: string;
  lower_bound: Decimal;
  observed_on?: string;
  rate_type: string;
  unit: string;
  upper_bound: Decimal;
  readonly meta: ResponseMeta;
}
export interface RateCoverage {
  /** Set when status is follows: the country whose decisions apply. */
  follows_country?: string;
  /** The day we last checked this. Null when status is covered. */
  last_checked?: string;
  /** One plain sentence saying why. Null when status is covered. */
  reason?: string;
  /** When it began, where known. For no_policy_rate, when the rate ended. */
  since?: string;
  /** covered: we hold decisions for this country, its own or its union's. follows: the country has no rate of its own and follows follows_country. no_policy_rate: the bank sets no policy rate, or the rate ended on `since`. not_covered: the bank has a rate but we have no trusted source for its decisions yet. */
  status: RateCoverageStatus;
}
export interface RateDecision {
  /** The move on the main rate as the bank stated it. Null means the move was not stated; null is not hold. */
  action?: RateDecisionAction;
  announced_on?: string;
  /** Null when action is null. */
  any_rate_moved?: boolean;
  /** The deciding central bank. */
  authority: string;
  authority_id: string;
  /** The country, or the union id for a union's row. */
  country: string;
  currency?: string;
  /** What decided_on is. decision: the day the decision was made or announced. effective: the day the rate took effect; the decision day is not known. read: the day we read the bank's page; neither the decision day nor the effective day is known. */
  date_basis: RateDecisionDateBasis;
  /** Last meeting day in the bank's local date. date_basis says what this date is. */
  decided_on: string;
  decision_basis?: RateDecisionDecisionBasis;
  decision_id: string;
  effective_on?: string;
  /** statement: the bank's announcement. own_table: the bank's own rate table. table: a BIS table, used only when the bank's site cannot be read. report: a page by another official or international body that states the decision. */
  evidence_kind: RateDecisionEvidenceKind;
  /** Set when the country is a member of the union that made this decision. */
  from_union?: DecisionFromUnion;
  quotes: Array<DecisionQuote>;
  rates: Array<DecisionRate>;
  /** confirmed: checked against the BIS policy rate table. provisional: not checked against that table; a decision read from the bank's own page stays provisional. */
  served_state: ExchangeClosureStatus;
  /** When that body published the source. Null when source_tier is own. */
  source_published_on?: string;
  /** The body that published the source. Null when source_tier is own. */
  source_publisher?: string;
  /** own: the bank's own site. official: another official body of the country. international: an international body such as the IMF, BIS or World Bank. Another body is used only when the bank's site cannot be read. */
  source_tier: RateDecisionSourceTier;
  /** Set on a bank's newest decision when it was read from a page showing the rate in force now: the rate has not changed since this date. A rate that has not moved for years is still current. Null on every other decision, and always null when date_basis is read. */
  unchanged_since?: string;
  votes_status: RateDecisionVotesStatus;
}
export interface RateDecisions {
  country: string;
  /** Why the decisions are what they are. Every economy we track gets an answer, with an empty decisions list when there is nothing to show. A country we do not track is not found. */
  coverage: RateCoverage;
  /** Newest decision first. Empty when nothing matches or the bank has none. */
  decisions: Array<RateDecision>;
  readonly meta: ResponseMeta;
}
export interface RateHistory {
  /** When the source last updated the newest observation on this page. */
  as_of?: string;
  country: string;
  /** Present, as annual, only when the figures are yearly (the World Bank fallback). Periods are then YYYY. */
  frequency?: string;
  /** Pass as cursor to read the next page. Always sent; null on the last page. */
  next_cursor?: string;
  observations: Array<RateHistoryObservation>;
  /** Present only when a distributor, not the original publisher, supplies the data. */
  source?: SeriesSource;
  /** Never sent: every account gets the full history. */
  start?: string;
  readonly meta: ResponseMeta;
}
export interface RateHistoryObservation {
  /** When Narwhal first stored this period (version=first_reported only). Where the measures of one period were first stored at different times, the latest of them. A period released before Narwhal began capturing shows our first capture, not the agency's original release. */
  first_reported_at?: string;
  period: string;
  /** The rate, in percent. */
  rate: Decimal;
}
export interface RateRisk {
  currency: string;
  dv01?: Tenors;
  dv100?: Tenors;
}
export interface RealGdpDefinition {
  annualization: GdpGrowthAnnualization;
  price_basis: RealGdpDefinitionPriceBasis;
  reference_period?: string;
  seasonal_adjustment: BusinessConfidenceHistorySeasonalAdjustment;
}
export interface RealGdpHistory {
  country: string;
  currency?: string;
  /** Pass as cursor to read the next page. Always sent; null on the last page. */
  next_cursor?: string;
  observations: Array<DepthObservation>;
  series_id: string;
  /** Who published the figure. `publisher` is the statistics body whose figure it is: Eurostat for the countries read from Eurostat, the country's statistics office otherwise; `distributor` is the body Narwhal reads it from. One source per series, for its whole history. */
  source: SeriesSource;
  unit: AverageWagesHistoryUnit;
  readonly meta: ResponseMeta;
}
export interface RealGdpLatest {
  country: string;
  currency?: string;
  period: string;
  /** `preliminary` when the publisher marks the figure provisional. Left out otherwise. */
  release_status?: string;
  released_on?: string;
  series_id: string;
  /** Who published the figure. `publisher` is the statistics body whose figure it is: Eurostat for the countries read from Eurostat, the country's statistics office otherwise; `distributor` is the body Narwhal reads it from. One source per series, for its whole history. */
  source: SeriesSource;
  status?: AverageWagesLatestStatus;
  unit: AverageWagesHistoryUnit;
  value: Decimal;
  readonly meta: ResponseMeta;
}
export interface RealGdpSeries {
  readonly kind: "RealGdpSeries";
  country: string;
  currency?: string;
  definition: RealGdpDefinition;
  family: string;
  first_period?: string;
  frequency: DeflatorSeriesFrequency;
  /** Present and true only for the series served when no series_id is given. */
  is_default?: boolean;
  last_period?: string;
  name: string;
  series_id: string;
  unit: string;
}
export interface ReferenceRate {
  /** The day the rate applies to, as the publisher dates it. */
  date: string;
  name: string;
  /** When Narwhal first read the value, UTC; null for history loaded in bulk. */
  published_at?: string;
  /** The rate's key, also its catalogue series: `refrate:<rate>`. */
  rate: ReferenceRateRate;
  /** The rate in percent per year, with the digits the publisher prints. */
  rate_percent: Decimal;
  /** The publisher of the rate, for example `Federal Reserve Bank of New York`. */
  source: string;
  /** `overnight`, or the length of an average, for example `30-day average`. */
  tenor: string;
  /** The transaction volume behind the rate, in billions of the rate's currency; null where the publisher gives none. */
  volume_bn?: Decimal;
}
export interface ReferenceRates {
  /** The country asked for, or `EMU` for the euro area. */
  country: string;
  /** The newest day held of each rate of the country, in the order the publisher lists them. */
  rates: Array<ReferenceRate>;
  readonly meta: ResponseMeta;
}
export interface RegionalCpi {
  /** Sent for the euro area (EMU) only, and says what its figure is: Eurostat's harmonised index of consumer prices, all items (HICP total). The euro area has no national consumer price index. Left out for a country, whose figure is its own national index. */
  classification?: string;
  country: string;
  /** Base period and base value of the index, for example 1982-84=100. */
  index_base: string;
  /** The month (`YYYY-MM`), or the quarter (`YYYY-Qn`) for a country whose office releases quarterly. */
  period: string;
  region: string;
  region_name: string;
  released_on: string;
  /** Present only when a distributor, not the original publisher, supplies the data. */
  source?: SeriesSource;
  value: Decimal;
  readonly meta: ResponseMeta;
}
export interface RegionalGdp {
  /** Present, as true, only when the figures are annualized. */
  annualized?: boolean;
  /** Present only when the values are at constant prices: the base year. */
  base_period?: string;
  country: string;
  currency: string;
  /** Present, as true, only when the figures are not seasonally adjusted. */
  not_seasonally_adjusted?: boolean;
  period: string;
  region: string;
  region_name: string;
  released_on: string;
  /** Present only when a distributor, not the original publisher, supplies the data. */
  source?: SeriesSource;
  value: Decimal;
  readonly meta: ResponseMeta;
}
export interface Registration {
  cik?: string;
  class: RegistrationClass;
  company_id?: string;
  currency?: string;
  exchange?: string;
  file_number?: string;
  filed: string;
  filing_id: string;
  financials?: RegistrationFinancials;
  form: string;
  law_firms?: Array<string>;
  management?: Array<RegistrationPerson>;
  name?: string;
  offered_as?: RegistrationOfferedAs;
  offering?: RegistrationOffering;
  offering_amount?: Decimal;
  price_high?: Decimal;
  price_low?: Decimal;
  price_per_share?: Decimal;
  proceeds_before_expenses?: Decimal;
  proceeds_per_share?: Decimal;
  shares_offered?: Decimal;
  ticker?: string;
  underwriters?: Array<string>;
  underwriting_discount?: Decimal;
  underwriting_discount_per_share?: Decimal;
}
export interface RegistrationFinancials {
  cash?: Decimal;
  currency?: string;
  fiscal_year_end: string;
  net_income?: Decimal;
  revenue?: Decimal;
  total_assets?: Decimal;
  total_equity?: Decimal;
  total_liabilities?: Decimal;
}
export interface RegistrationOffering {
  exchange?: string;
  filed_date?: string;
  first_trade_date?: string;
  offer_price?: Decimal;
  offered_as?: RegistrationOfferedAs;
  priced_date?: string;
  shares_offered?: Decimal;
  status: RegistrationOfferingStatus;
  withdrawn_date?: string;
}
export interface RegistrationPerson {
  age?: number;
  name: string;
  title: string;
}
export interface RegistrationsPage {
  end: string;
  /** Pass as cursor to read the next page. Always sent; null on the last page. */
  next_cursor?: string;
  registrations: Array<Registration>;
  start: string;
  readonly meta: ResponseMeta;
}
export interface RegistryCoverage {
  companies: number;
  registry: Registry;
}
export interface ReleaseEventPayload {
  indicators?: Array<EconomicReleaseIndicator>;
  officially_published_at?: string;
  reference_period?: string;
  schedule: EconomicReleaseSchedule;
  status: ReleaseStatus;
  /** The publisher's own title, in its own language. */
  title: string;
  variant?: string;
}
export interface ResourceHistory {
  /** The requested as_of day, when one was sent. */
  as_of?: string;
  country: string;
  currency?: string;
  /** Pass as cursor to read the next page. Always sent; null on the last page. */
  next_cursor?: string;
  observations: Array<ResourceObservation>;
  series_id: string;
  /** Present only when a distributor, not the original publisher, supplies the data. */
  source?: SeriesSource;
  unit: ResourceUnit;
  readonly meta: ResponseMeta;
}
export interface ResourceObservation {
  /** When Narwhal first stored this value (version=first_reported only). Periods released before Narwhal began capturing show the first capture, not the agency's original release. */
  first_reported_at?: string;
  period: string;
  released_on?: string;
  status?: ResourceObservationStatus;
  value: Decimal;
}
export interface RestatedFigure {
  filing_id: string;
  value: Decimal;
}
export interface RestatedSegmentValue {
  filing_id: string;
  /** The value as a percent of the company's consolidated figure for the same concept, period and currency in `filing_id`, two decimals, half away from zero (`"37.42"`). It is the filing's own undimensioned figure, never the sum of the members: filers add subtotal and consolidated members, and some tag segment profit before unallocated costs with the consolidated concept, so members do not always add to 100. Negative when the value and the total have opposite signs (a loss-making segment of a profitable company); a loss-making segment of a company with a consolidated loss is positive. Left out when the filing prints no consolidated figure of that concept and period (for example the total is tagged with another concept), the total is zero, or the currencies differ. */
  percent_of_total?: Decimal;
  value: Decimal;
}
export interface RetailDefinition {
  annualization?: GdpGrowthAnnualization;
  base_period?: string;
  base_value?: Decimal;
  price_basis?: GovernmentConsumptionHistoryPriceBasis;
  reference_period?: string;
  retail_scope: string;
  sales_basis: RetailDefinitionSalesBasis;
  seasonal_adjustment: BusinessConfidenceHistorySeasonalAdjustment;
}
export interface RetailObservation {
  /** The change fields Narwhal calculated from the figures of the series. Left out when every change is `null`. */
  calculated?: Array<AverageWagesLatestCalculatedItem>;
  /** Percent change from the month before. Calculated by Narwhal from the figures of the series and rounded to one decimal, so it can differ slightly from a publisher's own figure. `null` when the earlier period is not in the series, a period between the two is missing, or the series breaks between them. */
  month_over_month?: Decimal;
  period: string;
  /** `preliminary` when the publisher marks the figure provisional. Left out otherwise. */
  release_status?: string;
  status?: AverageWagesLatestStatus;
  value: Decimal;
  /** Percent change from the same period a year earlier. Calculated by Narwhal from the figures of the series and rounded to one decimal, so it can differ slightly from a publisher's own figure. `null` when the earlier period is not in the series, a period between the two is missing, or the series breaks between them. */
  year_over_year?: Decimal;
}
export interface RetailSalesHistory {
  /** The year the index is 100 in. 2021 for Eurostat and INSEE, 2015 for the OECD. */
  base_period: string;
  /** The index value in the base year. 100 for every series here. */
  base_value: Decimal;
  country: string;
  currency?: string;
  /** Pass as cursor to read the next page. Always sent; null on the last page. */
  next_cursor?: string;
  observations: Array<RetailObservation>;
  /** The retail trade the index covers. */
  retail_scope: string;
  /** `volume` is sales at constant prices; `value` is sales in money. */
  sales_basis: RetailDefinitionSalesBasis;
  /** Always `seasonally_and_calendar_adjusted` here. */
  seasonal_adjustment: BusinessConfidenceHistorySeasonalAdjustment;
  series_id: string;
  /** Who published the index. `publisher` is the statistics body whose index it is; `distributor` is the body Narwhal reads it from. One source per series, for its whole history. */
  source: SeriesSource;
  /** Always `index`. */
  unit: AverageWagesHistoryUnit;
  readonly meta: ResponseMeta;
}
export interface RetailSalesLatest {
  /** The year the index is 100 in. 2021 for Eurostat and INSEE, 2015 for the OECD. */
  base_period: string;
  /** The index value in the base year. 100 for every series here. */
  base_value: Decimal;
  /** The change fields Narwhal calculated from the figures of the series. Left out when every change is `null`. */
  calculated?: Array<AverageWagesLatestCalculatedItem>;
  country: string;
  currency?: string;
  /** Percent change from the month before. Calculated by Narwhal from the figures of the series and rounded to one decimal, so it can differ slightly from a publisher's own figure. `null` when the earlier period is not in the series, a period between the two is missing, or the series breaks between them. */
  month_over_month?: Decimal;
  period: string;
  /** `preliminary` when the publisher marks the figure provisional. Left out otherwise. */
  release_status?: string;
  /** The retail trade the index covers. */
  retail_scope: string;
  /** `volume` is sales at constant prices; `value` is sales in money. */
  sales_basis: RetailDefinitionSalesBasis;
  /** Always `seasonally_and_calendar_adjusted` here. */
  seasonal_adjustment: BusinessConfidenceHistorySeasonalAdjustment;
  series_id: string;
  /** Who published the index. `publisher` is the statistics body whose index it is; `distributor` is the body Narwhal reads it from. One source per series, for its whole history. */
  source: SeriesSource;
  status?: AverageWagesLatestStatus;
  /** Always `index`. */
  unit: AverageWagesHistoryUnit;
  value: Decimal;
  /** Percent change from the same period a year earlier. Calculated by Narwhal from the figures of the series and rounded to one decimal, so it can differ slightly from a publisher's own figure. `null` when the earlier period is not in the series, a period between the two is missing, or the series breaks between them. */
  year_over_year?: Decimal;
  readonly meta: ResponseMeta;
}
export interface RetailSeries {
  readonly kind: "RetailSeries";
  country: string;
  currency?: string;
  definition: RetailDefinition;
  family: string;
  first_period?: string;
  frequency: string;
  /** Present and true only for the series served when no series_id is given. */
  is_default?: boolean;
  last_period?: string;
  name: string;
  series_id: string;
  unit: RetailSeriesUnit;
}
export interface SanctionsAlgorithm {
  /** How it scores. */
  description: string;
  /** The same, as documentation. */
  docs: SanctionsAlgorithmDocs;
  /** Each feature by name. */
  features: Record<string, SanctionsAlgorithmFeature>;
  /** The algorithm's name. */
  name: string;
}
export interface SanctionsAlgorithmDocs {
  /** Empty: it has no settings. */
  config: JsonValue;
  /** How it scores. */
  description: string;
  /** The same features. */
  features: Record<string, SanctionsAlgorithmFeature>;
  /** The algorithm's name. */
  name: string;
}
export interface SanctionsAlgorithmFeature {
  /** The feature's weight; negative lowers the score. */
  coefficient: Decimal;
  /** What it compares. */
  description: string;
  /** Where it is explained. */
  url: string;
}
export interface SanctionsAlgorithms {
  /** The one matcher. */
  algorithms: Array<SanctionsAlgorithm>;
  /** The name best stands for. */
  best: string;
  /** best. */
  default: string;
  readonly meta: ResponseMeta;
}
export interface SanctionsCatalog {
  /** Datasets read in the last 72 hours. */
  current: Array<string>;
  /** Each list, then each collection. */
  datasets: Array<SanctionsDatasetInfo>;
  /** False. */
  index_stale: boolean;
  /** Datasets not read in the last 72 hours. */
  outdated: Array<string>;
  readonly meta: ResponseMeta;
}
export interface SanctionsCoverage {
  /** Empty. */
  countries: Array<string>;
  /** Null. */
  end?: string;
  /** How often we read the list. */
  frequency: string;
  /** Null. */
  schedule?: string;
  /** Null. */
  start?: string;
}
export interface SanctionsDatasetInfo {
  /** Null. */
  category?: string;
  /** The lists a collection holds. */
  children: Array<string>;
  /** How often it is read. */
  coverage: SanctionsCoverage;
  /** Null. */
  delta_url?: string;
  /** False. */
  deprecated: boolean;
  /** Null. */
  deprecation?: string;
  /** The same text. */
  description: string;
  /** Null. */
  entities_url?: string;
  /** Entities, their list entries and their addresses. */
  entity_count: number;
  /** True once it has been read. */
  index_current: boolean;
  /** The same as version. */
  index_version?: string;
  /** The same as updated_at. */
  last_export?: string;
  /** Null. */
  license?: string;
  /** True for a list. */
  load: boolean;
  /** The name the match and search paths take. */
  name: string;
  /** False. */
  namespace: boolean;
  /** Who publishes it. Null for a collection. */
  publisher?: SanctionsPublisher;
  /** Empty. */
  resources: Array<string>;
  /** One line on what it holds. */
  summary: string;
  /** list.sanction for a list. */
  tags: Array<string>;
  /** People, bodies, vessels and aircraft listed now. */
  thing_count: number;
  /** The dataset's title. */
  title: string;
  /** When we last read it, UTC, such as 2026-11-29T00:00:00. Null: not yet. */
  updated_at?: string;
  /** The publisher's page of the list. */
  url?: string;
  /** The file's publication date and a mark of its text. */
  version?: string;
}
export interface SanctionsEchoQuery {
  /** Your own id, when you gave one. */
  id?: string;
  /** The query's properties as read. */
  properties: Record<string, Array<string>>;
  /** The query's schema. */
  schema: string;
}
export interface SanctionsEntity {
  /** Its main name. */
  caption: string;
  /** The lists that name it. */
  datasets: Array<string>;
  /** When we first read it on a list, UTC, such as 2026-11-29T00:00:00. */
  first_seen: string;
  /** The entity's id. */
  id: string;
  /** When its entry last changed, UTC, such as 2026-11-29T00:00:00. */
  last_change: string;
  /** When we last read it on a list, UTC, such as 2026-11-29T00:00:00. */
  last_seen: string;
  /** FollowTheMoney properties, each a list: name, alias, weakAlias, birthDate, country, nationality, address, passportNumber, registrationNumber, imoNumber, topics and others. addressEntity holds address ids; in a nested answer it and sanctions hold whole entities. */
  properties: JsonValue;
  /** Other ids of the same entity. */
  referents: Array<string>;
  /** Its FollowTheMoney schema, such as Person or Company. */
  schema: string;
  /** True while at least one list names it. */
  target: boolean;
  readonly meta: ResponseMeta;
}
export interface SanctionsFacet {
  /** The facet's name. */
  label: string;
  /** Most frequent first. */
  values: Array<SanctionsFacetValue>;
}
export interface SanctionsFacetValue {
  /** Entities found that have it. */
  count: number;
  /** The value in words. */
  label: string;
  /** The value, as the filter takes it. */
  name: string;
}
export interface SanctionsFeature {
  /** The listed value that was compared. */
  candidate?: string;
  /** What was compared and how it came out. */
  detail: string;
  /** The value of the query that was compared. */
  query?: string;
  /** The feature's score, 0 to 1, before its weight. */
  score: Decimal;
}
export interface SanctionsMatchBody {
  /** 1 to 100 queries, each under a key of your own. Each query is 10 calls. */
  queries: JsonValue;
  /** Replace the weight of a feature by its name; see /v1/sanctions/algorithms. */
  weights?: JsonValue;
}
export interface SanctionsMatchResponse {
  /** The most results per query. */
  limit: number;
  /** One answer per query key. */
  responses: Record<string, SanctionsQueryResults>;
  readonly meta: ResponseMeta;
}
export interface SanctionsPublisher {
  /** Its short name. */
  acronym: string;
  /** Its code, such as us. */
  country: string;
  /** The country in words. */
  country_label: string;
  /** What it is. */
  description: string;
  /** Empty. */
  logo_url: string;
  /** The publisher's name. */
  name: string;
  /** Its name in English. */
  name_en: string;
  /** True: every list here comes from its official publisher. */
  official: boolean;
  /** Its website. */
  url: string;
}
export interface SanctionsQueryResults {
  /** The query that was answered. */
  query: SanctionsEchoQuery;
  /** Best score first. */
  results: Array<SanctionsScoredEntity>;
  /** 200. */
  status: number;
  /** Entities at the cutoff or above among those compared, before the limit. */
  total: SanctionsTotal;
}
export interface SanctionsScoredEntity {
  /** Its main name. */
  caption: string;
  /** The lists that name it. */
  datasets: Array<string>;
  /** Each feature's score with what it compared. */
  explanations: Record<string, SanctionsFeature>;
  /** Each feature's score by name. */
  features: Record<string, Decimal>;
  /** When we first read it on a list, UTC, such as 2026-11-29T00:00:00. */
  first_seen: string;
  /** The entity's id. */
  id: string;
  /** When its entry last changed, UTC, such as 2026-11-29T00:00:00. */
  last_change: string;
  /** When we last read it on a list, UTC, such as 2026-11-29T00:00:00. */
  last_seen: string;
  /** True when score reaches the threshold. It is a reason to check, not proof of identity. */
  match: boolean;
  /** FollowTheMoney properties, each a list: name, alias, weakAlias, birthDate, country, nationality, address, passportNumber, registrationNumber, imoNumber, topics and others. addressEntity holds address ids; in a nested answer it and sanctions hold whole entities. */
  properties: JsonValue;
  /** Other ids of the same entity. */
  referents: Array<string>;
  /** Its FollowTheMoney schema, such as Person or Company. */
  schema: string;
  /** How well the entity fits the query, 0 to 1. */
  score: Decimal;
  /** True while at least one list names it. */
  target: boolean;
}
export interface SanctionsSearchResponse {
  /** countries, topics and datasets of everything found. */
  facets: Record<string, SanctionsFacet>;
  /** Results per page. */
  limit: number;
  /** Results skipped. */
  offset: number;
  /** Best name first. */
  results: Array<SanctionsEntity>;
  /** Entities the query and filters find. */
  total: SanctionsTotal;
  readonly meta: ResponseMeta;
}
export interface SanctionsTotal {
  /** Always eq. */
  relation: string;
  /** How many were found. */
  value: number;
}
export interface ScalarEvent {
  /** Which of median, p10 and p90 sit in the open top row; the value is then that row's lower bound. Empty when none does. */
  above: Array<ScalarEventAbove>;
  /** When the venues were last checked. */
  as_of?: string;
  /** The crude oil benchmark: wti, brent, urals or dubai. Sent on crude oil only; a crude oil row without it is crude oil as a whole. */
  benchmark?: CommodityBenchmark;
  closes_at?: string;
  /** Stable key for the commodity, the same on spot, futures, predictions and physical prices, for example gold or crude-oil. Use it to join them. Sent only when the market is on a commodity price. */
  commodity_key?: string;
  event_id: string;
  median?: Decimal;
  /** The ranges of the numeric axis, lowest first, with their probabilities. Empty when no venue could quote the event. */
  outcomes: Array<ScalarOutcome>;
  p10?: Decimal;
  p90?: Decimal;
  /** Currency the price is in, when `unit` combines it with the unit, for example USD for usd_per_barrel. */
  price_currency?: string;
  question: string;
  /** Economic calendar release this market resolves on, only when Narwhal publishes that release. */
  release_id?: string;
  resolution: string;
  resolves_at?: string;
  /** Narwhal endpoint that publishes the official value; not part of this API. */
  resolves_with?: string;
  /** The venues' results with each market's outcome, on settled and void events as soon as the venues report them. */
  result?: PredictionResult;
  /** Sent on upcoming, trading and closed events. On upcoming and trading events, true after more than 3 minutes without a venue check or when the stored snapshot was already stale. On those events, no probabilities are sent after more than 30 minutes without a venue check, if no check time is recorded, or if the stored snapshot had no live quotes. In that case, every `quotes` list is empty and every venue is excluded. The exclusion reason is stale unless the venue already has another reason. A closed event also sends no probabilities if it had no live quotes when it closed. Closed events are stale only when their stored snapshot was already stale; elapsed time never makes them stale. Do not trade on stale events. Absent on settled and void events. */
  stale?: boolean;
  status: PredictionEventStatus;
  topic_id: string;
  /** Combined unit text such as usd_per_barrel. */
  unit?: string;
  /** Canonical lowercase name of the unit, the same on every surface that uses it, for example barrel, troy_ounce, mmbtu or tonne. `unit` keeps the source's wording. */
  unit_key?: string;
  venues: Array<PredictionVenue>;
  readonly meta: ResponseMeta;
}
export interface ScalarOutcome {
  key: string;
  label: string;
  /** Null means an open lower tail. */
  lower?: Decimal;
  probability?: string;
  quotes: Array<Quote>;
  /** Null means an open upper tail. */
  upper?: Decimal;
}
export interface ScreenBasisInfo {
  basis: ScreenBasisInfoBasis;
  description: string;
}
export interface ScreenCount {
  companies: number;
  value: string;
}
export interface ScreenFilterField {
  description: string;
  field: string;
  operators: Array<ScreenFilterFieldOperatorsItem>;
  type: ScreenFilterFieldType;
  unit?: string;
}
export interface ScreenFilters {
  bases: Array<ScreenBasisInfo>;
  built_at?: string;
  /** Currencies companies report in, with how many companies each. */
  currencies: Array<ScreenCount>;
  fields: Array<ScreenFilterField>;
  max_filters?: number;
  max_limit?: number;
  registries: Array<ScreenCount>;
  readonly meta: ResponseMeta;
}
export interface ScreenInput {
  /** Screen the companies as they stood on this day: each company's newest row built from filings made by then, from 2010-01-31 on. Rows are kept for month ends, so a filing shows from the month end after it was made (never earlier). Only companies that are listed today are covered, and a company whose newest figures end more than 18 months before the day is left out. The price fields (`close`, `market_cap`, the price ratios and yields) are not kept and cannot be used with it. */
  as_of?: string;
  /** Which row of each company to screen: `annual`: The newest fiscal year. Flows cover the year; balances are at its end.; `quarterly`: The newest quarter. Flows cover that quarter alone (a fourth quarter that is not filed on its own is the year minus the first three); balances are at its end. Growth is against the same quarter a year before. A company that files only annually has no quarterly row.; `ttm`: The last four quarters added up (the fiscal year itself for a company that files only annually or whose quarters are not four in a row); balances are at the end of the last quarter. Growth is against the four quarters ending a year before. Price ratios, where offered, use this basis whatever row is asked for. */
  basis?: ScreenBasisInfoBasis;
  /** Only companies that report in this currency. Amounts are not converted, so a filter or order on an amount or per-share field needs one currency here or a `currency` `eq` filter. */
  currency?: string;
  cursor?: string;
  /** Numeric fields to return. Default: the ones filtered or ordered on. */
  fields?: Array<string>;
  filters?: JsonValue;
  lang?: Language;
  limit?: number;
  order?: ScreenInputOrder;
  /** A numeric field. Default: company id. */
  order_by?: string;
}
export interface ScreenPage {
  companies: Array<ScreenRow>;
  next_cursor?: string;
  readonly meta: ResponseMeta;
}
export interface ScreenRow {
  country?: string;
  currency?: string;
  filed_on?: string;
  fiscal_year?: number;
  id: string;
  isic?: string;
  name: string;
  period_end?: string;
  registry: Registry;
  ticker?: string;
}
export interface SecuritiesLending {
  cash_collateral?: boolean;
  cash_collateral_value?: Decimal;
  loan_value?: Decimal;
  non_cash_collateral?: boolean;
  on_loan?: boolean;
}
export interface SecurityListing {
  code: string;
  from?: string;
  mic: string;
  to?: string;
}
export interface SegmentValue {
  axis: SegmentValueAxis;
  concept: string;
  currency: string;
  end: string;
  /** The filing `value` was filed in: the first report of this period. */
  filing_id?: string;
  label?: string;
  measure: SegmentValueMeasure;
  member: string;
  /** The value as a percent of the company's consolidated figure for the same concept, period and currency in `filing_id`, two decimals, half away from zero (`"37.42"`). It is the filing's own undimensioned figure, never the sum of the members: filers add subtotal and consolidated members, and some tag segment profit before unallocated costs with the consolidated concept, so members do not always add to 100. Negative when the value and the total have opposite signs (a loss-making segment of a profitable company); a loss-making segment of a company with a consolidated loss is positive. Left out when the filing prints no consolidated figure of that concept and period (for example the total is tagged with another concept), the total is zero, or the currencies differ. */
  percent_of_total?: Decimal;
  restated?: RestatedSegmentValue;
  /** `true` when no figure as filed is held: the report of this period does not hold the member (a later filing re-cut the period into other members), or the report is not loaded yet (the period is in `segments_unread`). `value` and `filing_id` are left out and `restated` is the only figure, a later filing's, which in the second case may not be a restatement at all. When the report is loaded the row gains `value` and `filing_id`. */
  restated_only?: boolean;
  start?: string;
  /** The figure as filed in the report of this period (`filing_id`). Left out for a `restated_only` member. */
  value?: Decimal;
}
export interface SeriesPage {
  /** Pass as cursor to read the next page. Always sent; null on the last page. */
  next_cursor?: string;
  series: Array<SeriesPageItem>;
  readonly meta: ResponseMeta;
}
export interface SeriesSource {
  /** Organisation that distributes the statistic. */
  distributor?: string;
  /** Original publisher named by the distributor. */
  publisher: string;
}
export interface SignedDepthObservation {
  period: string;
  /** `preliminary` when the publisher marks the figure provisional. Left out otherwise. */
  release_status?: string;
  status?: AverageWagesLatestStatus;
  value: Decimal;
}
export interface SolarDate {
  day: number;
  days_in_month: number;
  era: string;
  method: string;
  month: number;
  year: number;
}
export interface SplitsCalendar {
  /** Days of the window we could not load right now. `entries` holds every other day; a day listed here is unknown, not empty. Left out when every day was loaded. A REST answer then carries a `Retry-After` header: ask again after that many seconds for the listed days. */
  days_not_loaded?: Array<string>;
  /** By date, then id. */
  entries: Array<SplitsCalendarEntry>;
  /** Always null: a request of at most 7 days is one page. */
  next_cursor?: string;
  readonly meta: ResponseMeta;
}
export interface SplitsCalendarEntry {
  /** First day the shares trade split-adjusted. */
  date: string;
  /** `ratio` as one number, computed by Narwhal: new shares divided by old, up to 8 places (10:1 is "10", 1:10 is "0.1"). Multiply a share count from before the split by it. */
  factor?: Decimal;
  /** Our listing id, for example XNAS:MSFT. */
  id: string;
  /** The company's name. */
  name: string;
  /** New shares for old: 4:1 gives four shares for each one held; 1:10 is a reverse split. */
  ratio: string;
  /** The listing's ticker. */
  symbol: string;
}
export interface TaxRate {
  /** What the rate measures. */
  basis: string;
  /** The rate in percent. */
  rate_percent: Decimal;
  /** The table or publisher the rate was read from. */
  source: string;
  /** The year the publisher states the rate for. */
  year: number;
}
export interface TaxRates {
  /** Combined statutory corporate income tax rate; null when not published. */
  corporate_income_tax?: TaxRate;
  country: string;
  /** `OECD` when an income tax rate is given, and the publisher of the VAT rate when there is one. */
  source: string;
  /** Top statutory personal income tax rate; null when not published. */
  top_personal_income_tax?: TaxRate;
  /** Standard VAT or GST rate; null when we hold none for the country. */
  vat?: TaxRate;
  readonly meta: ResponseMeta;
}
export interface TechnicalValue {
  /** Average directional index, 0 to 100. */
  adx?: Decimal;
  /** Average true range, in the price's currency. */
  atr?: Decimal;
  /** Commodity channel index. */
  cci?: Decimal;
  /** Stochastic %D, the average of slow %K, 0 to 100. */
  d_values?: Decimal;
  /** The session date the value is as of (its close). */
  date: string;
  /** `macd` minus `signal`. */
  divergence?: Decimal;
  /** Directional movement index (DX), 0 to 100. */
  dmi?: Decimal;
  /** Exponential moving average of the close. */
  ema?: Decimal;
  /** Stochastic RSI %D, the average of %K, 0 to 100. */
  fastdline?: Decimal;
  /** Stochastic RSI %K, 0 to 100. */
  fastkline?: Decimal;
  /** Stochastic slow %K, 0 to 100. */
  k_values?: Decimal;
  /** Lower Bollinger band: middle - 2 standard deviations. */
  lband?: Decimal;
  /** Fast EMA minus slow EMA of the close. */
  macd?: Decimal;
  /** Middle Bollinger band: simple average of the close. */
  mband?: Decimal;
  /** Relative strength index, 0 to 100. */
  rsi?: Decimal;
  /** Parabolic stop and reverse, in the price's currency. */
  sar?: Decimal;
  /** EMA of the `macd` line. */
  signal?: Decimal;
  /** Simple moving average of the close. */
  sma?: Decimal;
  /** Upper Bollinger band: middle + 2 standard deviations. */
  uband?: Decimal;
  /** Linearly weighted moving average of the close. */
  wma?: Decimal;
}
export interface Tenors {
  five_year?: Decimal;
  one_year?: Decimal;
  ten_year?: Decimal;
  thirty_year?: Decimal;
  three_month?: Decimal;
}
export interface TimingEvent {
  /** When the venues were last checked. */
  as_of?: string;
  /** The crude oil benchmark: wti, brent, urals or dubai. Sent on crude oil only; a crude oil row without it is crude oil as a whole. */
  benchmark?: CommodityBenchmark;
  closes_at?: string;
  /** Stable key for the commodity, the same on spot, futures, predictions and physical prices, for example gold or crude-oil. Use it to join them. Sent only when the market is on a commodity price. */
  commodity_key?: string;
  event_id: string;
  /** Derived: 1 minus the last step. */
  not_within_window?: string;
  /** Currency the price is in, when `unit` combines it with the unit, for example USD for usd_per_barrel. */
  price_currency?: string;
  question: string;
  /** Economic calendar release this market resolves on, only when Narwhal publishes that release. */
  release_id?: string;
  resolution: string;
  resolves_at?: string;
  /** Narwhal endpoint that publishes the official value; not part of this API. */
  resolves_with?: string;
  /** The venues' results with each market's outcome, on settled and void events as soon as the venues report them. */
  result?: PredictionResult;
  /** Sent on upcoming, trading and closed events. On upcoming and trading events, true after more than 3 minutes without a venue check or when the stored snapshot was already stale. On those events, no probabilities are sent after more than 30 minutes without a venue check, if no check time is recorded, or if the stored snapshot had no live quotes. In that case, every `quotes` list is empty and every venue is excluded. The exclusion reason is stale unless the venue already has another reason. A closed event also sends no probabilities if it had no live quotes when it closed. Closed events are stale only when their stored snapshot was already stale; elapsed time never makes them stale. Do not trade on stale events. Absent on settled and void events. */
  stale?: boolean;
  status: PredictionEventStatus;
  steps: Array<TimingStep>;
  topic_id: string;
  /** Combined unit text such as usd_per_barrel. */
  unit?: string;
  /** Canonical lowercase name of the unit, the same on every surface that uses it, for example barrel, troy_ounce, mmbtu or tonne. `unit` keeps the source's wording. */
  unit_key?: string;
  venues: Array<PredictionVenue>;
  readonly meta: ResponseMeta;
}
export interface TimingStep {
  by: string;
  key: string;
  /** A decision meeting, or a date by which it happens. */
  kind: TimingStepKind;
  /** "28 Oct 2026 meeting" or "31 Dec 2026". */
  label: string;
  probability?: string;
  quotes: Array<Quote>;
}
export interface TopicCalendar {
  country: string;
  family: string;
}
export interface TradeChange {
  /** value minus previous_value. */
  absolute: string;
  /** absolute over previous_value, in percent, 4 decimals; null if it was 0. */
  percent?: Decimal;
  /** The month a year earlier. */
  previous_period: string;
  previous_release_status?: TradeChangePreviousReleaseStatus;
  previous_value: Decimal;
  /** Release status of the later side; null when the publisher does not say. */
  release_status?: TradeChangePreviousReleaseStatus;
}
export interface TradeCoverage {
  countries: Array<TradeCoverageRow>;
  readonly meta: ResponseMeta;
}
export interface TradeCoverageRow {
  /** The source the partners and products routes answer from today, one per answer, in this order: the country's own publisher (own); its UN Comtrade filing (third_party); other countries' reports about it (partner_reported, never an official figure). Other countries' reports would come before UN Comtrade only when at least 200 reporters have rows about the country, which is more than Narwhal holds, so they come last. By chapter UN Comtrade holds nothing, so partner_reported answers. Null while Narwhal holds nothing for the country. */
  answers_with?: TradeCoverageRowAnswersWith;
  /** Latest month the country has filed with UN Comtrade; null if none. */
  comtrade_latest_period?: string;
  /** Latest year filed with Comtrade. */
  comtrade_latest_year?: number;
  /** Months the country has filed with Comtrade. */
  comtrade_periods?: number;
  country: string;
  /** First month Narwhal holds from the country's own publisher; null if none. */
  first_period?: string;
  /** A monthly headline total is published. */
  has_headline: boolean;
  /** Services trade is published. */
  has_services: boolean;
  /** A national tariff book is available. */
  has_tariff_book: boolean;
  /** Latest month Narwhal holds from the country's own publisher; null if none. */
  latest_period?: string;
  /** all: every partner. top_n: the publisher prints only its top partners and a rest row. Null when partners_tier is partner_reported. */
  partner_coverage?: TradeCoverageRowPartnerCoverage;
  /** Who answers the partners route: the country's own statistics office, or other countries' reports about it with the flows swapped. */
  partners_tier: TradeCoverageRowPartnersTier;
  /** Who answers the products route. `own` only where the country's own product rows are held: a country with partner totals only (Canada, Mexico, Australia) says partner_reported, as does every country without product files of its own. UN Comtrade holds partner totals only, so it never answers by product. */
  products_tier: TradeCoverageRowPartnersTier;
  /** Latest month Narwhal holds from UN Comtrade for the country; null if none. */
  third_party_latest_period?: string;
  /** Every source with rows now: the `basis` values that answer for this country. `basis` on the routes forces one of them. */
  tiers_held: Array<TradeCoverageRowAnswersWith>;
}
export interface TradeFlowRow {
  /** The tier this row comes from. Rows of different tiers are never summed. */
  basis: TradeCoverageRowAnswersWith;
  /** Whole units of this currency. */
  currency: string;
  flow: TradeFlowRowFlow;
  net_weight_kg?: string;
  /** ISO3 of the partner; empty for an unallocated line. */
  partner: string;
  partner_kind: TradeFlowRowPartnerKind;
  partner_label: string;
  period: string;
  period_end: string;
  period_start: string;
  period_type: TradeFlowRowPeriodType;
  /** The chapter with `hs`; else null. */
  product_code?: string;
  reporter: string;
  source: string;
  unallocated_reason?: TradeFlowRowUnallocatedReason;
  /** Whole units of `currency`, as a decimal string. */
  value: Decimal;
}
export interface TradeFlows {
  /** The tiers the rows on this answer come from. */
  bases: Array<TradeCoverageRowAnswersWith>;
  /** Names of the fields Narwhal computed. */
  calculated: Array<string>;
  /** Present with currency=USD: the rate used for each month. */
  fx?: Array<TradeFxRate>;
  /** Newest month among the directly held rows; null when none. */
  latest_period?: string;
  /** Pass as cursor to read the next page. Always sent; null on the last page. */
  next_cursor?: string;
  /** Read this before using the figures: set when a row is partner-reported. */
  note?: string;
  /** Reporters with rows on this page, sorted. Another page can name others: `total` counts the rows of all pages, not the reporters. */
  reporters: Array<string>;
  rows: Array<TradeFlowRow>;
  scope: string;
  /** Rows that match, over all pages. */
  total: number;
  readonly meta: ResponseMeta;
}
export interface TradeFxRate {
  /** Days in the average. */
  days: number;
  from_currency: string;
  period: string;
  /** Average of the month's daily rates, as a decimal string. */
  rate: Decimal;
  to_currency: string;
}
export interface TradeHistory {
  /** When the source last updated the newest observation on this page. */
  as_of?: string;
  country: string;
  currency: string;
  /** Present, as true, only when the figures leave out precious metals, including non-monetary gold (the United Kingdom). */
  excludes_precious_metals?: boolean;
  /** Present, as annual, only when the figures are yearly (the World Bank fallback). Periods are then YYYY. */
  frequency?: string;
  /** Pass as cursor to read the next page. Always sent; null on the last page. */
  next_cursor?: string;
  /** Present, as true, only when the figures are the original series, not seasonally adjusted. */
  not_seasonally_adjusted?: boolean;
  observations: Array<TradeHistoryObservation>;
  /** What the totals cover. goods: trade in goods only, so services are not included. A headline figure that adds services is a different series and is not served here. */
  scope: string;
  /** What the figure is: seasonally_adjusted, not_seasonally_adjusted, calendar_adjusted or trend. Always sent; null where the series does not say. */
  seasonal_adjustment?: GdpSeasonalAdjustment;
  /** Present, as true, only when the figures are seasonally adjusted. */
  seasonally_adjusted?: boolean;
  /** Who published the figure: `publisher`, the office's name as the stored series gives it. Also `distributor` when a distributor, not the original publisher, supplies the data. Left out where the stored metadata does not name the publisher. */
  source?: SeriesSource;
  /** Never sent: every account gets the full history. */
  start?: string;
  readonly meta: ResponseMeta;
}
export interface TradeHistoryObservation {
  /** Merchandise exports in the period. */
  exports?: Decimal;
  /** When Narwhal first stored this period (version=first_reported only). Where the measures of one period were first stored at different times, the latest of them. A period released before Narwhal began capturing shows our first capture, not the agency's original release. */
  first_reported_at?: string;
  /** Merchandise imports in the period. */
  imports?: Decimal;
  period: string;
}
export interface TradePartnerRow {
  /** With `change`: against a year earlier; null if that row does not exist. */
  change?: TradeChange;
  flow: TradeFlowRowFlow;
  /** Net weight in kg where the publisher gives it. */
  net_weight_kg?: string;
  /** ISO3 of the partner; empty for an unallocated line. */
  partner: string;
  partner_kind: TradeFlowRowPartnerKind;
  /** The publisher's own name for the partner. */
  partner_label: string;
  /** The month; for a year to date, its last month. */
  period: string;
  period_end: string;
  period_start: string;
  period_type: TradeFlowRowPeriodType;
  /** With `top`: the row's rank (1 largest). */
  rank?: number;
  /** With `share`: fraction of 1, 6 decimals (calculated). */
  share?: string;
  unallocated_reason?: TradeFlowRowUnallocatedReason;
  /** Whole units of `currency`, as a decimal string. */
  value: Decimal;
}
export interface TradePartners {
  basis: TradeCoverageRowAnswersWith;
  /** Names of the fields Narwhal computed. */
  calculated: Array<string>;
  classification: string;
  country: string;
  coverage: TradePartnersCoverage;
  currency: string;
  /** The HS edition if one covers every month; else null (rows name their own). */
  edition?: HsCodeDetailEdition;
  edition_basis: TradePartnersEditionBasis;
  /** Present with currency=USD: the rate used for each month. */
  fx?: Array<TradeFxRate>;
  /** Newest month held for this country. */
  latest_period: string;
  /** Pass as cursor to read the next page. Always sent; null on the last page. */
  next_cursor?: string;
  /** Read this before using the figures: set on partner-reported answers. */
  note?: string;
  partner_basis: string;
  /** Null for partner_reported answers: the partners are the reporters held. */
  partner_coverage?: TradeCoverageRowPartnerCoverage;
  /** With `partner_reported`: the countries whose reports were swapped into this answer (their imports from the country are its exports). Null for the other tiers. */
  reporters_included?: TradeReporters;
  rows: Array<TradePartnerRow>;
  scope: string;
  source: string;
  /** Rows that match, over all pages. */
  total: number;
  /** customs, balance_of_payments, eurostat_concept. */
  total_basis?: string;
  /** Per month and flow: the publisher's own total beside the sum of the rows. With `hs` the totals are those of that product, not of the month. */
  totals: Array<TradeTotal>;
  trade_scope: string;
  trade_system: string;
  valuation_basis: string;
  readonly meta: ResponseMeta;
}
export interface TradePriceIndex {
  /** The figures of this object that Narwhal calculated. Left out where it calculated none. */
  calculated?: Array<CoreInflationCalculatedItem>;
  /** What the publisher's index covers, for example all commodities or industrial products. Countries differ. */
  coverage: string;
  /** Base period and base value of the index, for example 2021=100. */
  index_base: string;
  /** Percent, one decimal, calculated by Narwhal from the stored index levels. Null where the month before was never published. Sent for a monthly country, left out for a quarterly one. */
  month_over_month?: Decimal;
  /** Percent, one decimal, calculated by Narwhal from the stored index levels. Null where the quarter before was never published. Sent for a quarterly country, left out for a monthly one. */
  quarter_over_quarter?: Decimal;
  /** The index as the publisher prints it, not seasonally adjusted. */
  value: Decimal;
  /** Percent, one decimal, calculated by Narwhal from the stored index levels. Null where the same period a year before (the same month, or the quarter four back) was never published. */
  year_over_year?: Decimal;
}
export interface TradePrices {
  country: string;
  /** The export price index. Left out where the country has none for the period. */
  export_prices?: TradePriceIndex;
  /** The import price index. Left out where the country has none for the period. */
  import_prices?: TradePriceIndex;
  /** The month YYYY-MM, or for a country whose indices are quarterly the quarter YYYY-QN. */
  period: string;
  /** Present only when a distributor, not the original publisher, supplies the data. */
  source?: SeriesSource;
  readonly meta: ResponseMeta;
}
export interface TradePricesHistory {
  country: string;
  /** Pass as cursor to read the next page. Always sent; null on the last page. */
  next_cursor?: string;
  observations: Array<TradePricesObservation>;
  /** Present only when a distributor, not the original publisher, supplies the data. */
  source?: SeriesSource;
  readonly meta: ResponseMeta;
}
export interface TradePricesObservation {
  /** The export price index. Left out where the country has none for the period. */
  export_prices?: TradePriceIndex;
  /** The import price index. Left out where the country has none for the period. */
  import_prices?: TradePriceIndex;
  /** The month YYYY-MM, or for a country whose indices are quarterly the quarter YYYY-QN. */
  period: string;
}
export interface TradeProductPartners {
  basis: TradeCoverageRowAnswersWith;
  /** Names of the fields Narwhal computed. */
  calculated: Array<string>;
  classification: string;
  country: string;
  coverage: TradePartnersCoverage;
  currency: string;
  /** The HS edition if one covers every month; else null (rows name their own). */
  edition?: HsCodeDetailEdition;
  edition_basis: TradePartnersEditionBasis;
  /** Present with currency=USD: the rate used for each month. */
  fx?: Array<TradeFxRate>;
  /** Newest month held for this country. */
  latest_period: string;
  /** Pass as cursor to read the next page. Always sent; null on the last page. */
  next_cursor?: string;
  /** Read this before using the figures: set on partner-reported answers. */
  note?: string;
  partner_basis: string;
  /** Null for partner_reported answers: the partners are the reporters held. */
  partner_coverage?: TradeCoverageRowPartnerCoverage;
  product_code: string;
  /** The code's name; null for a residual line the HS edition has no name for. */
  product_label?: string;
  product_level: number;
  /** With `partner_reported`: the countries whose reports were swapped into this answer (their imports from the country are its exports). Null for the other tiers. */
  reporters_included?: TradeReporters;
  rows: Array<TradePartnerRow>;
  scope: string;
  source: string;
  /** Rows that match, over all pages. */
  total: number;
  /** customs, balance_of_payments, eurostat_concept. */
  total_basis?: string;
  /** Per month and flow: the publisher's own total beside the sum of the rows. With `hs` the totals are those of that product, not of the month. */
  totals: Array<TradeTotal>;
  trade_scope: string;
  trade_system: string;
  valuation_basis: string;
  readonly meta: ResponseMeta;
}
export interface TradeProductRow {
  /** With `change`: against a year earlier; null if that row does not exist. */
  change?: TradeChange;
  /** The HS edition of the month's source; null when reporters use different ones. */
  edition?: HsCodeDetailEdition;
  flow: TradeFlowRowFlow;
  /** Net weight in kg where the publisher gives it. */
  net_weight_kg?: string;
  /** The month; for a year to date, its last month. */
  period: string;
  period_end: string;
  period_start: string;
  period_type: TradeFlowRowPeriodType;
  product_code: string;
  product_label?: string;
  product_level: number;
  /** With `top`: the row's rank (1 largest). */
  rank?: number;
  /** With `share`: fraction of 1, 6 decimals (calculated). */
  share?: string;
  /** Whole units of `currency`, as a decimal string. */
  value: Decimal;
}
export interface TradeProducts {
  basis: TradeCoverageRowAnswersWith;
  /** Names of the fields Narwhal computed. */
  calculated: Array<string>;
  classification: string;
  country: string;
  coverage: TradePartnersCoverage;
  currency: string;
  /** The HS edition if one covers every month; else null (rows name their own). */
  edition?: HsCodeDetailEdition;
  edition_basis: TradePartnersEditionBasis;
  /** Present with currency=USD: the rate used for each month. */
  fx?: Array<TradeFxRate>;
  /** Newest month held for this country. */
  latest_period: string;
  /** Pass as cursor to read the next page. Always sent; null on the last page. */
  next_cursor?: string;
  /** Read this before using the figures: set on partner-reported answers. */
  note?: string;
  /** The partner the rows are limited to, if any. */
  partner?: string;
  partner_basis: string;
  /** Null for partner_reported answers: the partners are the reporters held. */
  partner_coverage?: TradeCoverageRowPartnerCoverage;
  /** With `partner_reported`: the countries whose reports were swapped into this answer (their imports from the country are its exports). Null for the other tiers. */
  reporters_included?: TradeReporters;
  rows: Array<TradeProductRow>;
  scope: string;
  source: string;
  /** Rows that match, over all pages. */
  total: number;
  /** customs, balance_of_payments, eurostat_concept. */
  total_basis?: string;
  /** Per month and flow: the publisher's own total beside the sum of the rows. With `hs` the totals are those of that product, not of the month. */
  totals: Array<TradeTotal>;
  trade_scope: string;
  trade_system: string;
  valuation_basis: string;
  readonly meta: ResponseMeta;
}
export interface TradeReporters {
  count: number;
  /** ISO3 of the reporters, sorted. */
  countries: Array<string>;
}
export interface TradeSummary {
  /** Exports minus imports. */
  balance: Decimal;
  country: string;
  currency: string;
  /** Present, as true, only when the figures leave out precious metals, including non-monetary gold (the United Kingdom). */
  excludes_precious_metals?: boolean;
  exports: Decimal;
  imports: Decimal;
  /** Present, as true, only when the figures are the original series, not seasonally adjusted. */
  not_seasonally_adjusted?: boolean;
  period: string;
  released_on: string;
  /** What the totals cover. goods: trade in goods only, so services are not included. A headline figure that adds services is a different series and is not served here. */
  scope: string;
  /** What the figure is: seasonally_adjusted, not_seasonally_adjusted, calendar_adjusted or trend. Always sent; null where the series does not say. */
  seasonal_adjustment?: GdpSeasonalAdjustment;
  /** Present, as true, only when the figures are seasonally adjusted. */
  seasonally_adjusted?: boolean;
  /** Who published the figure: `publisher`, the office's name as the stored series gives it. Also `distributor` when a distributor, not the original publisher, supplies the data. Left out where the stored metadata does not name the publisher. */
  source?: SeriesSource;
  readonly meta: ResponseMeta;
}
export interface TradeTotal {
  flow: TradeFlowRowFlow;
  /** The publisher's own goods total for the month; null when none exists (always null with `hs`: the publisher prints no total for one product). */
  official_total?: Decimal;
  period: string;
  /** Sum of every partner row of the month and flow except group rows (calculated). With `hs`: the sum of that product's rows in the answer (the named `partner`'s, if one is given; `top` and paging do not cut it), and `official_total` is null. */
  sum_of_rows: string;
}
export interface TraderPositions {
  category: TraderPositionsCategory;
  long?: number;
  long_change?: number;
  /** Long minus short; spreading left out. */
  net?: number;
  /** Change in net since this market's previous report. */
  net_change?: number;
  short?: number;
  short_change?: number;
  /** Null where the report gives no spreading figure. */
  spreading?: number;
  spreading_change?: number;
}
export interface TreasuryAuction {
  announcement_date?: string;
  auction_date: string;
  /** As the Treasury computes it, without the Federal Reserve's add-on. */
  bid_to_cover?: Decimal;
  /** Competitive bid deadline, HH:MM US Eastern time. */
  closing_time_eastern?: string;
  cusip: string;
  /** US dollars, competitive bids of direct bidders. */
  direct_accepted?: Decimal;
  /** Percent; floating rate notes. */
  high_discount_margin?: Decimal;
  /** Percent; bills. */
  high_discount_rate?: Decimal;
  /** Price per 100 dollars. */
  high_price?: Decimal;
  /** Percent; notes, bonds and TIPS. */
  high_yield?: Decimal;
  /** US dollars, competitive bids of indirect bidders. */
  indirect_accepted?: Decimal;
  /** Coupon in percent. */
  interest_rate?: Decimal;
  /** Percent; bills. */
  investment_rate?: Decimal;
  issue_date: string;
  maturity_date: string;
  /** US dollars. */
  offering_amount?: Decimal;
  /** The security's first term, on a reopening. */
  original_term?: string;
  /** US dollars, competitive bids of primary dealers. */
  primary_dealer_accepted?: Decimal;
  reopening: boolean;
  /** The term offered, such as 4-Week or 10-Year. */
  term: string;
  /** US dollars accepted, with the Federal Reserve's add-on. */
  total_accepted?: Decimal;
  /** US dollars bid, with the Federal Reserve's add-on. */
  total_tendered?: Decimal;
  type: TreasuryAuctionType;
}
export interface TreasuryAuctions {
  auctions: Array<TreasuryAuction>;
  /** Pass as cursor to read the next page. Always sent; null on the last page. */
  next_cursor?: string;
  source?: string;
  readonly meta: ResponseMeta;
}
export interface Unemployment {
  /** Present only when Narwhal calculated a figure itself because the publisher does not print it. It lists those figures, so a figure not listed is the publisher's own printed one. Where the publisher prints a figure, the printed figure is always the one shown. */
  calculated?: Array<string>;
  country: string;
  /** Present, as true, only when the rate is not seasonally adjusted. */
  not_seasonally_adjusted?: boolean;
  period: string;
  /** Present, as true, only when the figure was not yet read from the publisher's own release and is an early estimate. It is replaced, and this field dropped, when the release itself is read. */
  provisional?: boolean;
  /** When the figure was published, to the second in UTC. Left out when the figure comes from the stored series. */
  published_at?: string;
  /** The rate, in percent. */
  rate: Decimal;
  released_on: string;
  /** What the figure is: seasonally_adjusted, not_seasonally_adjusted, calendar_adjusted or trend. Always sent; null where the series does not say. */
  seasonal_adjustment?: GdpSeasonalAdjustment;
  /** Present, as true, only when the rate is seasonally adjusted. */
  seasonally_adjusted?: boolean;
  /** Present when the figure was read from the publisher's own release: the publisher's name. Also present, with `publisher` and `distributor`, when a distributor, not the original publisher, supplies the data. */
  source?: SeriesSource;
  /** The stage of the figure when Narwhal read it from the publisher's own release: flash, advance, first, second, third, preliminary or final. Left out when the figure comes from the stored series. */
  stage?: ReleaseStage;
  /** Present, as true, only when the rate is the trend (the statistics office's smoothed series). */
  trend?: boolean;
  readonly meta: ResponseMeta;
}
export interface UnemploymentHistory {
  /** When the source last updated the newest observation on this page. */
  as_of?: string;
  country: string;
  /** Present, as annual, only when the figures are yearly (the World Bank fallback). Periods are then YYYY. */
  frequency?: string;
  /** Pass as cursor to read the next page. Always sent; null on the last page. */
  next_cursor?: string;
  /** Present, as true, only when the rate is not seasonally adjusted. */
  not_seasonally_adjusted?: boolean;
  observations: Array<UnemploymentHistoryObservation>;
  /** What the figure is: seasonally_adjusted, not_seasonally_adjusted, calendar_adjusted or trend. Always sent; null where the series does not say. */
  seasonal_adjustment?: GdpSeasonalAdjustment;
  /** Present, as true, only when the rate is seasonally adjusted. */
  seasonally_adjusted?: boolean;
  /** Present only when a distributor, not the original publisher, supplies the data. */
  source?: SeriesSource;
  /** Never sent: every account gets the full history. */
  start?: string;
  /** Present, as true, only when the rate is the trend (the statistics office's smoothed series). */
  trend?: boolean;
  readonly meta: ResponseMeta;
}
export interface UnemploymentHistoryObservation {
  /** When Narwhal first stored this period (version=first_reported only). Where the measures of one period were first stored at different times, the latest of them. A period released before Narwhal began capturing shows our first capture, not the agency's original release. */
  first_reported_at?: string;
  /** Present, as true, only when this release row's rate is not seasonally adjusted. */
  not_seasonally_adjusted?: boolean;
  period: string;
  /** Present, as true, only when the release figure is an early estimate. */
  provisional?: boolean;
  /** The rate, in percent. */
  rate: Decimal;
  /** This release row's basis in words, as on the latest answer. */
  seasonal_adjustment?: GdpSeasonalAdjustment;
  /** Present, as true, only when this release row's rate is seasonally adjusted. */
  seasonally_adjusted?: boolean;
  /** Who published the release figure. Left out on a stored row, which takes the page's `source`. */
  source?: SeriesSource;
  /** The stage of the figure when the row is our read of the publisher's release: flash, advance, first, second, third, preliminary or final. Left out on a stored row. */
  stage?: ReleaseStage;
  /** Present, as true, only when this release row's rate is the trend. */
  trend?: boolean;
}
export interface UpcomingTreasuryAuctions {
  /** The day in New York the list starts from. */
  as_of: string;
  auctions: Array<TreasuryAuction>;
  source?: string;
  readonly meta: ResponseMeta;
}
export interface VenueMatch {
  differences: Array<VenueDifference>;
  note?: string;
}
export interface Wages {
  country: string;
  /** One entry per series the country publishes: the sectors in the order total economy, private, manufacturing, all employees before production employees. */
  earnings: Array<Earnings>;
  /** The month YYYY-MM, or for a quarterly series the quarter YYYY-QN. */
  period: string;
  released_on?: string;
  /** Present only when a distributor, not the original publisher, supplies the data. */
  source?: SeriesSource;
  readonly meta: ResponseMeta;
}
export interface WagesHistory {
  country: string;
  /** Pass as cursor to read the next page. Always sent; null on the last page. */
  next_cursor?: string;
  observations: Array<WagesObservation>;
  /** Present only when a distributor, not the original publisher, supplies the data. */
  source?: SeriesSource;
  readonly meta: ResponseMeta;
}
export interface WagesObservation {
  /** One entry per series the country publishes: the sectors in the order total economy, private, manufacturing, all employees before production employees. */
  earnings: Array<Earnings>;
  /** The month YYYY-MM, or for a quarterly series the quarter YYYY-QN. */
  period: string;
}
export interface WebhookConfigurationHistory {
  config_version: number;
  countries: Array<string>;
  enabled: boolean;
  families: Array<WebhookFamily>;
  recorded_at: string;
  url: string;
}
export interface WebhookDeliveriesResponse {
  deliveries: Array<WebhookDelivery>;
  /** Pass as cursor to read the next page. Always sent; null on the last page. */
  next_cursor?: string;
  readonly meta: ResponseMeta;
}
export interface WebhookDelivery {
  attempts: number;
  config_version: number;
  created_at: string;
  delivery_id: string;
  /** Position of the event in `GET /v1/events`. Left out on test deliveries. */
  event_cursor?: number;
  /** Sent only for a test delivery. */
  is_test?: boolean;
  /** Why the last attempt failed. */
  last_error?: string;
  /** HTTP status of the last attempt. */
  last_status?: number;
  /** Sent only while the delivery is `pending` or `leased`. */
  next_attempt_at?: string;
  /** Sent only when greater than 0. */
  replays?: number;
  /** Sent only while the delivery is `pending` or `leased`. */
  retry_until?: string;
  state: WebhookDeliveryState;
  updated_at: string;
}
export interface WebhookDestinationCreated {
  config_version: number;
  countries: Array<string>;
  created_at: string;
  destination_id: string;
  /** Why a destination is not enabled: `customer` (switched off by the account) or `plan_limit` (paused because the account was suspended or its destination limit does not include it; a change of plan does not pause a destination). Left out when enabled. */
  disabled_reason?: WebhookDisabledReason;
  enabled: boolean;
  families: Array<WebhookFamily>;
  secret: string;
  secret_version: number;
  updated_at: string;
  url: string;
  readonly meta: ResponseMeta;
}
export interface WebhookDestinationInput {
  /** Countries from the active profile's catalogue. */
  countries: Array<string>;
  enabled?: boolean;
  families: Array<WebhookFamily>;
  url: string;
}
export interface WebhookDestinationList {
  destination_limit: number;
  destinations: Array<WebhookDestinationResponse>;
  readonly meta: ResponseMeta;
}
export interface WebhookDestinationResponse {
  config_version: number;
  countries: Array<string>;
  created_at: string;
  destination_id: string;
  /** Why a destination is not enabled: `customer` (switched off by the account) or `plan_limit` (paused because the account was suspended or its destination limit does not include it; a change of plan does not pause a destination). Left out when enabled. */
  disabled_reason?: WebhookDisabledReason;
  enabled: boolean;
  families: Array<WebhookFamily>;
  secret_version: number;
  updated_at: string;
  url: string;
  readonly meta: ResponseMeta;
}
export interface WebhookEvent {
  country?: string;
  cursor?: string;
  /** The country's latest value, read when the event was first delivered and the same on every retry and replay: the fields the operation's latest endpoint returns (`GET /v1/economics/{country}/cpi` for `economics_get_cpi`, and so on). A yield curve event carries the newest curve of the stream. Left out when the value could not be read; fetch it from the endpoint then. A `release.updated` event carries it when it also stands for the linked data event, which is then not sent to the same destination. */
  data?: JsonValue;
  /** The decision as `GET /v1/economics/{country}/rate-decisions` returns it for the decision's own country, with every field present (`null` kept). */
  decision?: RateDecision;
  event_id: string;
  family?: DeliveryFamily;
  /** The operation whose latest value `data` holds, for example `economics_get_cpi`. Sent on `dataset.published` and `yield_curve.published`, and on `release.updated` when the linked data event exists at delivery time. */
  operation?: string;
  prediction?: PredictionWebhookEvent;
  recorded_at: string;
  /** The release revision, sent on `release.updated`. Every timestamp in it is UTC. Date changes and cancellations are not sent; read them from the calendar. */
  release?: ReleaseEventPayload;
  /** The release, on release events. */
  release_id?: string;
  /** Left out on release events, which carry `release_id`. */
  resource_id?: string;
  resource_version?: string;
  schema_version: string;
  type: WebhookEventType;
}
export interface WebhookHistoryResponse {
  history: Array<WebhookConfigurationHistory>;
  readonly meta: ResponseMeta;
}
export interface WebhookTestResponse {
  /** Left out when nothing was queued. */
  delivery_id?: string;
  /** Sent when rate limited. */
  retry_after_seconds?: number;
  status: WebhookTestStatus;
  readonly meta: ResponseMeta;
}
export interface YieldCurve {
  country: string;
  curve_type: YieldCurveType;
  date: string;
  /** The publisher of the curve, named where it asks to be: `Swiss National Bank` for CHE. Left out elsewhere. */
  source?: string;
  /** Present when `spreads=true` was sent: the 2s10s, 3m10s and 5s30s spreads. */
  spreads?: YieldSpreads;
  yields: Array<YieldPoint>;
  readonly meta: ResponseMeta;
}
export interface YieldCurveHistoryObservation {
  date: string;
  yields: Array<YieldPoint>;
}
export interface YieldCurveHistoryResponse {
  country: string;
  curve_type: YieldCurveType;
  /** Pass as cursor to read the next page. Always sent; null on the last page. */
  next_cursor?: string;
  observations: Array<YieldCurveHistoryObservation>;
  /** The publisher of the curve, named where it asks to be: `Swiss National Bank` for CHE. Left out elsewhere. */
  source?: string;
  readonly meta: ResponseMeta;
}
export interface YieldPoint {
  maturity: string;
  /** The same term as `maturity`, as an ISO 8601 duration in one spelling for every country: `P6M` for both `6m` and `0.5y`, `P1Y`, `P1Y6M`, `P30Y`, and `P6W` for `1.5m` (six weeks). Left out if the label has no whole-month or whole-week form. */
  tenor?: string;
  yield_percent: Decimal;
}
export interface YieldSpreads {
  n_2s10s_bp?: Decimal;
  n_3m10s_bp?: Decimal;
  n_5s30s_bp?: Decimal;
  inverted?: boolean;
}
export interface YouthUnemployment {
  /** Ages the rate covers, for example 16-24 or 15-24. Countries differ. */
  age_band: string;
  /** The figures of this object that Narwhal calculated. Left out where it calculated none. */
  calculated?: Array<YouthUnemploymentCalculatedItem>;
  /** Change in percentage points, one decimal, calculated by Narwhal. Null where the period before was never published. */
  change_on_period?: Decimal;
  /** Change in percentage points, one decimal, calculated by Narwhal. Null where the same period a year before was never published. */
  change_on_year?: Decimal;
  country: string;
  /** The month YYYY-MM, or for a quarterly series the quarter YYYY-QN. */
  period: string;
  released_on?: string;
  /** Whether the figures are seasonally adjusted. */
  seasonally_adjusted: boolean;
  /** Present only when a distributor, not the original publisher, supplies the data. */
  source?: SeriesSource;
  /** Unemployment rate of the age band, percent. */
  value: Decimal;
  readonly meta: ResponseMeta;
}
export interface YouthUnemploymentHistory {
  /** Ages the rate covers, for example 16-24 or 15-24. Countries differ. */
  age_band: string;
  country: string;
  /** Pass as cursor to read the next page. Always sent; null on the last page. */
  next_cursor?: string;
  observations: Array<YouthUnemploymentObservation>;
  /** Whether the figures are seasonally adjusted. */
  seasonally_adjusted: boolean;
  /** Present only when a distributor, not the original publisher, supplies the data. */
  source?: SeriesSource;
  readonly meta: ResponseMeta;
}
export interface YouthUnemploymentObservation {
  /** The figures of this object that Narwhal calculated. Left out where it calculated none. */
  calculated?: Array<YouthUnemploymentCalculatedItem>;
  /** Change in percentage points, one decimal, calculated by Narwhal. Null where the period before was never published. */
  change_on_period?: Decimal;
  /** Change in percentage points, one decimal, calculated by Narwhal. Null where the same period a year before was never published. */
  change_on_year?: Decimal;
  /** The month YYYY-MM, or for a quarterly series the quarter YYYY-QN. */
  period: string;
  /** Unemployment rate of the age band, percent. */
  value: Decimal;
}
export interface FundPriceUnknown {
  readonly kind: "unknown";
  raw: Record<string, unknown>;
  readonly raw_body: Uint8Array;
  readonly meta: ResponseMeta;
}
export type FundPrice = FundEtfPrice | FundNavPrice | FundPriceUnknown;
export interface FundPriceItemUnknown {
  readonly kind: "unknown";
  raw: Record<string, unknown>;
  readonly raw_body: Uint8Array;
}
export type FundPriceItem = FundEtfPrice | FundNavPrice | FundPriceItemUnknown;
export interface PalmoilHistoryUnknown {
  readonly kind: "unknown";
  raw: Record<string, unknown>;
  readonly raw_body: Uint8Array;
  readonly meta: ResponseMeta;
}
export type PalmoilHistory =
  | PalmoilScheduleHistory
  | PalmoilMarketHistory
  | PalmoilScalarHistory
  | PalmoilFfbMarketHistory
  | PalmoilHistoryUnknown;
export interface PalmoilObservationUnknown {
  readonly kind: "unknown";
  raw: Record<string, unknown>;
  readonly raw_body: Uint8Array;
}
export type PalmoilObservation =
  | PalmoilScheduleObservation
  | PalmoilMarketObservation
  | PalmoilScalarObservation
  | PalmoilFfbObservation
  | PalmoilObservationUnknown;
export interface PalmoilPriceUnknown {
  readonly kind: "unknown";
  raw: Record<string, unknown>;
  readonly raw_body: Uint8Array;
  readonly meta: ResponseMeta;
}
export type PalmoilPrice =
  | PalmoilSchedulePrice
  | PalmoilMarketPrice
  | PalmoilScalarPrice
  | PalmoilFfbMarketPrice
  | PalmoilPriceUnknown;
export interface PalmoilSeriesUnknown {
  readonly kind: "unknown";
  raw: Record<string, unknown>;
  readonly raw_body: Uint8Array;
}
export type PalmoilSeries =
  | PalmoilScheduleSeries
  | PalmoilScalarSeries
  | PalmoilSeriesUnknown;
export interface PolicyRateUnknown {
  readonly kind: "unknown";
  raw: Record<string, unknown>;
  readonly raw_body: Uint8Array;
  readonly meta: ResponseMeta;
}
export type PolicyRate = PointPolicyRate | RangePolicyRate | PolicyRateUnknown;
export interface PolicyRateObservationUnknown {
  readonly kind: "unknown";
  raw: Record<string, unknown>;
  readonly raw_body: Uint8Array;
}
export type PolicyRateObservation =
  | PointPolicyRate
  | RangePolicyRate
  | PolicyRateObservationUnknown;
export interface SeriesPageItemUnknown {
  readonly kind: "unknown";
  raw: Record<string, unknown>;
  readonly raw_body: Uint8Array;
}
export type SeriesPageItem =
  | EarningsSeries
  | BusinessConfidenceSeries
  | ConsumerConfidenceSeries
  | CurrentAccountSeries
  | EmploymentSeries
  | DeflatorSeries
  | GovernmentSeries
  | InvestmentSeries
  | HarmonisedInflationSeries
  | HouseholdSeries
  | IndustrialSeries
  | MoneySupplySeries
  | ProducerSeries
  | PropertyPricesSeries
  | RealGdpSeries
  | RetailSeries
  | SeriesPageItemUnknown;

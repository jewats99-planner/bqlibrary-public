(function (root,factory) {
  const engine = factory();
  if (typeof module === 'object' && module.exports) module.exports = engine;
  else root.BQLGoldDecision = engine;
})(globalThis,() => {
  'use strict';
  const maxDollars = 100000000;
  const maxItems = 1000000;
  const symbols = {gold:'XAU', silver:'XAG'};
  // Deliberately broad sanity limits, not forecasts or market valuations.
  // Values outside these bounds require a future reviewed configuration change.
  const maxSpot = Object.freeze({gold:100000,silver:10000});
  function spotOK(metal,price) {
    return Object.hasOwn(maxSpot,metal) && typeof price === 'number' &&
      Number.isFinite(price) && price >= 0.01 && price <= maxSpot[metal];
  }
  function currentQuoteOK(metal,quote,now = Date.now()) {
    if (!quote || !spotOK(metal,quote.price) || typeof quote.updatedAt !== 'string' ||
        !/(?:Z|[+-]\d{2}:?\d{2})$/i.test(quote.updatedAt)) return false;
    const age = now - Date.parse(quote.updatedAt);
    return Number.isFinite(age) && age >= -10*60e3 && age <= 24*3600e3;
  }
  function advertisedPriceOK(metal,weight,price) {
    return weightOK(weight) && Object.hasOwn(maxSpot,metal) &&
      typeof price === 'number' && Number.isFinite(price) && price >= 0.01 &&
      price <= Math.min(maxDollars,maxSpot[metal]*weight*20);
  }

  // Convert decimal amounts to cents before multiplying. In budget comparisons
  // income rounds down and charges round up, including fractional-cent quotes.
  function cents(amount,up = false) {
    if (amount === '' || amount === null || amount === undefined) return null;
    const parts = /^(\d+)(?:\.(\d+))?(?:e([+-]?\d+))?$/i.exec(String(amount));
    if (!parts || +amount > maxDollars || !Number.isFinite(+amount)) return null;
    const [,whole,fraction = '',exponent = '0'] = parts;
    const places = fraction.length - Number(exponent) - 2;
    if (Math.abs(places) > 100 || whole.length + fraction.length > 100) return null;
    const raw = BigInt(whole + fraction);
    if (places <= 0) return raw * 10n ** BigInt(-places);
    const divisor = 10n ** BigInt(places);
    return raw / divisor + (up && raw % divisor ? 1n : 0n);
  }
  const dollars = amount => Number(amount) / 100;
  const weightOK = weight => typeof weight === 'number' && weight > 0 && weight <= 10000;
  const countOK = count => Number.isInteger(count) && count >= 0 && count <= maxItems;
  function affordability({budget,unit,fees,limit = maxItems,weight}) {
    const available = cents(budget), price = cents(unit,true), charges = cents(fees,true);
    if (available === null || !price || charges === null || !countOK(limit)) return null;
    const possible = available > charges ? (available - charges) / price : 0n;
    const quantity = Number(possible < BigInt(limit) ? possible : BigInt(limit));
    const total = quantity ? BigInt(quantity) * price + charges : 0n;
    return {
      quantity, cost:dollars(total), fees:quantity ? dollars(charges) : 0,
      remaining:dollars(available - total), ounces:weightOK(weight) ? quantity * weight : null,
    };
  }
  function purchase({unit, fees, quantity, weight, spot, buyback, metal}) {
    const unitCents = cents(unit,true), feeCents = cents(fees,true), resale = cents(buyback);
    if (!unitCents || feeCents === null || !quantity || !countOK(quantity) || !weightOK(weight)) return null;
    const exact = unitCents * BigInt(quantity) + feeCents;
    if (exact > BigInt(Number.MAX_SAFE_INTEGER)) return null;
    const cost = dollars(exact), ounces = quantity * weight;
    const validSpot = metal === undefined ? (spotOK('gold',spot) || spotOK('silver',spot)) : spotOK(metal,spot);
    const value = validSpot ? spot * ounces : null;
    const metalValue = value !== null && Number.isFinite(value) && value <= Number.MAX_SAFE_INTEGER / 100 ? value : null;
    return {
      cost, ounces, fees:dollars(feeCents), breakEven:cost,
      metalValue, premium:metalValue === null ? null : cost - metalValue,
      premiumPercent:metalValue === null ? null : (cost / metalValue - 1) * 100,
      buybackGap:resale === null ? null : dollars(exact - resale),
    };
  }
  function historicalAlternative({paid,actualOunces,unit,fees,alternativeWeight}) {
    if (!Number.isFinite(actualOunces) || actualOunces < 0 || !weightOK(alternativeWeight)) return null;
    const alternative = affordability({budget:paid,unit,fees,weight:alternativeWeight});
    if (!alternative) return null;
    return {...alternative,actualOunces,ounceDifference:alternative.ounces - actualOunces};
  }

  function calendarDate(value) {
    if (typeof value !== 'string' || !/^\d{4}-\d{2}-\d{2}$/.test(value)) return null;
    const day = new Date(value + 'T00:00:00Z');
    return Number.isFinite(day.getTime()) && day.toISOString().slice(0,10) === value ? day : null;
  }
  function historicalObservation(data,metal,requested) {
    const day = calendarDate(requested);
    if (!day || !symbols[metal]) return {status:'invalid'};
    if (data?.apiVersion !== '1.0' || data.priceType !== 'historical_spot_reference' ||
        data.symbol !== symbols[metal] || data.metal !== metal || data.currency !== 'USD' ||
        data.unit !== 'troy_ounce' || data.interval !== 'daily' || data.requestedFrom !== requested ||
        data.requestedTo !== requested || data.isTruncated !== false || !Array.isArray(data.data) ||
        data.count !== data.data.length) return {status:'invalid'};
    const datePart = requested.slice(5);
    if (day.getUTCDay() % 6 === 0 || ['01-01','12-25'].includes(datePart) ||
        (day.getUTCDay() === 1 && ['01-02','12-26'].includes(datePart)) ||
        (day.getUTCDay() === 5 && ['12-24','12-31'].includes(datePart))) return {status:'closed'};
    if (!data.count) return {status:'missing'};
    if (data.count !== 1 || data.data[0]?.date !== requested) return {status:'invalid'};
    const entry = data.data[0];
    if (entry.isMarketClosed === true || entry.isCalculatedFallback === true) return {status:'closed'};
    if (entry.isMarketClosed !== false || entry.isCalculatedFallback !== false ||
        ![entry.minimum,entry.average,entry.maximum].every(value => spotOK(metal,value)) ||
        entry.minimum > entry.average || entry.average > entry.maximum) return {status:'invalid'};
    return {status:'ok',price:entry.average,date:requested};
  }
  return {affordability,purchase,historicalAlternative,historicalObservation,calendarDate,symbols,spotOK,currentQuoteOK,advertisedPriceOK};
});

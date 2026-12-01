(() => {
  const form = document.getElementById('dealer-comparison');
  const dollars = new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD' });
  const percent = new Intl.NumberFormat('en-US', { style: 'percent', maximumFractionDigits: 2 });
  const quantityFormat = new Intl.NumberFormat('en-US', { maximumFractionDigits: 8 });

  function read(id) {
    const input = document.getElementById(id);
    return input.validity.valid && input.value !== '' ? input.valueAsNumber : NaN;
  }

  function cents(id) {
    return Math.round(read(id) * 100);
  }

  function calculate() {
    const ounces = read('compare-ounces');
    const spot = cents('compare-spot');
    const quantity = read('compare-quantity');
    const budget = cents('compare-budget');
    const metalValue = ounces * spot * quantity;

    for (const dealer of ['a', 'b']) {
      const output = document.getElementById(`dealer-${dealer}-result`);
      const price = cents(`dealer-${dealer}-price`);
      const fees = cents(`dealer-${dealer}-fees`);
      const total = price * quantity + fees;
      const affordable = Math.max(0, Math.floor((budget - fees) / price));
      const fineOunces = affordable * ounces;
      const premium = total - metalValue;

      if (![quantity, spot, budget, price, fees, total].every(Number.isSafeInteger) ||
          !Number.isFinite(metalValue) || !Number.isFinite(fineOunces)) {
        output.textContent = 'Enter valid values in all four shared fields and both quote fields for this dealer.';
        continue;
      }

      output.textContent = `Total for ${quantityFormat.format(quantity)} ${quantity === 1 ? 'item' : 'items'}: ${dollars.format(total / 100)}. ` +
        `Premium including fees: ${dollars.format(premium / 100)} (${percent.format(premium / metalValue)}). ` +
        `Within your budget: ${quantityFormat.format(affordable)} whole ${affordable === 1 ? 'item' : 'items'}, ` +
        `containing ${quantityFormat.format(fineOunces)} fine troy ${fineOunces === 1 ? 'ounce' : 'ounces'}.`;
    }
  }

  form.addEventListener('submit', event => event.preventDefault());
  form.addEventListener('input', calculate);
  form.addEventListener('reset', () => queueMicrotask(calculate));
})();

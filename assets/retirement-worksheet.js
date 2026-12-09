(() => {
  'use strict';
  const $ = id => document.getElementById(id);
  const currency = new Intl.NumberFormat('en-US', {style: 'currency', currency: 'USD'});
  const plannerUrl = 'https://jewats99-planner.github.io/retirement-planner/planner-v2.html?handoff=1';
  const plannerOrigin = new URL(plannerUrl).origin;
  const moneyFields = ['income', 'expense', 'gapSocialSecurity', 'gapPension'];
  let pending;

  function cents(input) {
    if (!input.validity.valid) return NaN;
    return input.value === '' ? null : Math.round(input.valueAsNumber * 100);
  }

  function financialLabel(input) {
    return input.getAttribute('aria-label') || input.labels[0].textContent;
  }

  function recordedAmount(input) {
    const value = cents(input);
    if (value === null) return 'Unanswered';
    return Number.isFinite(value) ? currency.format(value / 100) : 'Invalid amount. Review this entry.';
  }

  function sendToPlanner() {
    const status = $('plannerTransferStatus');
    const [income, spending, socialSecurity, pension] = moneyFields.map(id => cents($(id)));
    if (!Number.isFinite(income) || !Number.isFinite(spending)) {
      status.textContent = 'Enter valid monthly income and spending before opening the planner with your figures.';
      return;
    }
    if (Number.isNaN(socialSecurity) || Number.isNaN(pension) || socialSecurity + pension > income) {
      $('gapSocialSecurity').closest('details').open = true;
      status.textContent = 'Enter valid income portions that add up to no more than your total monthly income.';
      return;
    }
    if (pending) pending();
    const planner = window.open(plannerUrl, '_blank');
    if (!planner) {
      status.textContent = 'Allow pop-ups for this site and try again to transfer your figures.';
      return;
    }
    const values = {
      income, spending, socialSecurity, pension, healthcareIncluded: $('gapHealthcare').checked
    };
    let sent = false;
    function receive(event) {
      if (event.origin !== plannerOrigin || event.source !== planner) return;
      if (event.data?.type === 'bql-retirement-ready' && !sent) {
        sent = true;
        planner.postMessage({type: 'bql-retirement-figures', values}, plannerOrigin);
      }
      if (event.data?.type === 'bql-retirement-accepted' && sent) {
        stop();
        status.textContent = 'Your income and spending were transferred. Review the annual amounts in the planner tab.';
      }
    }
    function stop() {
      clearTimeout(timer);
      window.removeEventListener('message', receive);
      pending = undefined;
    }
    const timer = setTimeout(() => {
      stop();
      status.textContent = 'The planner did not confirm the transfer. Try again, or open the planner and enter your figures there.';
    }, 15000);
    pending = stop;
    window.addEventListener('message', receive);
    status.textContent = 'Waiting for the planner to confirm your transfer.';
  }

  function collectWorksheet() {
    const date = new Intl.DateTimeFormat('en-US', {dateStyle: 'long'}).format(new Date());
    const [income, expense] = moneyFields.slice(0, 2).map(id => cents($(id)));
    const hasTotals = Number.isFinite(income) && Number.isFinite(expense);
    const total = value => hasTotals ? currency.format(value / 100) : 'Requires valid income and spending amounts';
    return {
      date,
      groups: [
        ['Your household figures', [
          ...moneyFields.map(id => [financialLabel($(id)), recordedAmount($(id))]),
          ['Monthly income minus spending', total(income - expense)],
          ['Monthly shortfall', total(Math.max(0, expense - income))],
          ['Annual shortfall', total(12 * Math.max(0, expense - income))]
        ]],
        ['Optional expense checklist', [...document.querySelectorAll('.expense-value')]
          .map(input => [financialLabel(input), recordedAmount(input)])],
        ['Family discussion', [...document.querySelectorAll('[data-worksheet]')]
          .map(input => [financialLabel(input), input.value.trim() || 'Unanswered'])]
      ]
    };
  }

  function renderPreview(worksheet) {
    const preview = $('familyPreview');
    preview.replaceChildren();
    const heading = document.createElement('h3');
    heading.textContent = 'Family Retirement Worksheet';
    const date = document.createElement('p');
    date.textContent = 'Generated ' + worksheet.date;
    preview.append(heading, date);
    for (const [group, entries] of worksheet.groups) {
      const title = document.createElement('h4');
      title.textContent = group;
      const list = document.createElement('dl');
      for (const [question, answer] of entries) {
        const name = document.createElement('dt');
        const value = document.createElement('dd');
        name.textContent = question;
        value.textContent = answer;
        list.append(name, value);
      }
      preview.append(title, list);
    }
  }

  function downloadWorksheet(worksheet) {
    const pdf = new window.jspdf.jsPDF({unit: 'mm', format: 'letter'});
    pdf.setProperties({title: 'Family Retirement Worksheet', creator: 'BQLibrary'});
    let y = 18;
    function write(text, size, bold = false) {
      pdf.setFont('helvetica', bold ? 'bold' : 'normal');
      pdf.setFontSize(size);
      for (const line of pdf.splitTextToSize(text, 180)) {
        if (y > 260) {
          pdf.addPage();
          y = 18;
        }
        pdf.text(line, 18, y);
        y += size >= 15 ? 8 : 5;
      }
    }
    write('Family Retirement Worksheet', 19, true);
    write('Generated ' + worksheet.date, 10);
    for (const [group, entries] of worksheet.groups) {
      y += 5;
      write(group, 13, true);
      for (const [question, answer] of entries) {
        write(question, 10, true);
        write(answer, 10);
        if (group === 'Family discussion') write('__________________________________________________', 9);
        y += 2;
      }
    }
    write('Additional notes, decisions and follow-up', 12, true);
    for (let line = 0; line < 4; line++) write('__________________________________________________', 9);
    pdf.save('family-retirement-worksheet.pdf');
  }

  $('gapForm').addEventListener('submit', event => event.preventDefault());
  $('plannerTransfer').addEventListener('click', sendToPlanner);
  $('previewFamily').addEventListener('click', () => {
    renderPreview(collectWorksheet());
    $('familyPreview').hidden = false;
    $('previewFamily').setAttribute('aria-expanded', 'true');
    $('familyPreview').focus();
  });
  $('downloadFamily').addEventListener('click', () => {
    const worksheet = collectWorksheet();
    if (!$('familyPreview').hidden) renderPreview(worksheet);
    const needsBrowserFonts = worksheet.groups.some(([, entries]) => entries.some(([, answer]) =>
      /[^\u000a\u000d\u0020-\u007e\u00a0-\u00ff\u2018-\u201d\u2022\u2026\u20ac]/.test(answer)));
    if (needsBrowserFonts) {
      renderPreview(worksheet);
      $('familyPreview').hidden = false;
      $('previewFamily').setAttribute('aria-expanded', 'true');
      $('familyStatus').textContent = 'Choose Save as PDF in your browser’s print dialog to keep all the characters in your answers.';
      document.body.classList.add('print-family-worksheet');
      window.addEventListener('afterprint', () => document.body.classList.remove('print-family-worksheet'), {once: true});
      window.print();
      return;
    }
    try {
      downloadWorksheet(worksheet);
      $('familyStatus').textContent = 'Your worksheet PDF is ready.';
    } catch {
      $('familyStatus').textContent = 'The worksheet PDF could not be created. You can still preview your answers or download the blank worksheet.';
    }
  });
})();

/*! Copyright © 2026 Jonathan Watson — BQLibrary.org. Original materials reserved; see LICENSE.txt. Third-party licenses remain applicable. */
(() => {
  'use strict';

  const get = id => document.getElementById(id);
  const roles = [
    ['CEO', [
      'What business result should this investment improve, and what would tell us it hasn’t worked?',
      'Which decisions will this system change, and who will be accountable for making them?',
      'If we acquire a business, open a site, or change direction, what would be hard to adapt or unwind?',
      "What measurable evidence would cause us to stop or change the project before spending more?",
      "Which business processes must remain reliable during transition, and who owns that continuity?",
    ]],
    ['CFO', [
      'What will this cost over five years once we include integrations, internal staff time, upgrades, and downtime?',
      'Who owns the savings estimate, and what happens to the business case if adoption or savings run behind plan?',
      'What will it cost to leave, including exporting data, running two systems in parallel, and meeting contract terms?',
      "What contingency budget is available if data migration or integration takes longer than planned?",
      "How will we verify benefits after launch rather than relying on the original business case?",
    ]],
    ['Project Manager', [
      'What real work should users complete in a pilot before we agree the system meets requirements?',
      'Which data cleanup, approvals, and integration tasks must happen first, and who owns each one?',
      'If the launch fails halfway through, what is our rollback point and who decides when to use it?',
      "Which dependencies are outside the project team's control, and how will they be escalated?",
      "Who signs off on real-world user acceptance, and what happens when critical scenarios fail?",
    ]],
    ['Manufacturing Manager', [
      'If the network or an equipment connection goes down mid-shift, can operators keep producing safely and reconcile counts, scrap, and lot records when it comes back?',
      'Can the system handle an unplanned changeover, rework, or a split lot while preserving traceability?',
      'What does the workflow look like on our busiest shift, with gloves on, shared terminals, and a new operator covering the line?',
      "How will the system handle equipment downtime, maintenance, and unplanned production changes?",
      "What training and staffing are needed to support every shift during the transition?",
    ]],
    ['Quality and Compliance Manager', [
      'Can we trace a finished lot back to its materials, process settings, and approvals after rework or splitting?',
      'Who can change a specification, and can we prove which revision was in force when an item was made?',
      'Can we produce audit evidence after an upgrade or vendor exit without relying on the vendor to retrieve it?',
      "How are deviations, corrective actions, and exceptions recorded and approved?",
      "What evidence proves that migrated records are complete, accurate, and retrievable?",
    ]],
    ['IT and Security Lead', [
      'Which systems must exchange data, and who notices and fixes a failed or duplicated transfer?',
      'What can vendor support staff access, and how do we approve, log, and revoke that access?',
      'Can we demonstrate that a backup restores the data and configuration we need within the time the business can tolerate?',
      "What is the incident response plan if the new system is compromised or unavailable?",
      "How will access rights be reviewed when employees change roles or leave?",
    ]],
    ['Procurement Manager', [
      'Which promises from the demo need to become acceptance criteria or commitments in the contract?',
      'Which features depend on optional modules, third-party licenses, or custom work?',
      'What happens to support, pricing, and our data if the vendor changes ownership or discontinues the product?',
      "What service levels and remedies apply if the vendor misses critical obligations?",
      "Which renewal terms, price increases, and data-return rights must be negotiated before signing?",
    ]],
    ['Frontline Supervisor', [
      'What extra steps does this add during the busiest part of a shift, and what existing work can we drop?',
      'How does a new hire or temporary worker handle an exception without needing a supervisor at every step?',
      'Can the next shift see what was done, what is on hold, and what needs attention without chasing a person or a spreadsheet?',
      "What feedback from frontline users will be collected during the pilot, and who acts on it?",
      "How will supervisors manage exceptions when the new system cannot complete a task?",
    ]],
  ];

  const role = get('techRole');
  const list = get('techList');
  roles.forEach(([label], index) => role.add(new Option(label, String(index))));
  function showRole() {
    const selected = role.value === '' ? null : roles[role.value];
    list.replaceChildren();
    get('techResults').classList.toggle('hidden', !selected);
    get('techRoleHeading').textContent = selected ? selected[0] : '';
    get('techStatus').textContent = selected
      ? 'Five requirements questions are ready. Review them below before printing.'
      : 'Choose a role to preview its five questions.';
    if (!selected) return;
    for (const question of selected[1]) {
      const item = document.createElement('li');
      item.textContent = question;
      list.appendChild(item);
    }
  }
  role.addEventListener('change', showRole);
  get('techPrint').addEventListener('click', () => window.print());
  showRole();
  get('techSuggest').addEventListener('click', () => {
    const question = get('techQuestion').value.trim();
    const status = get('techSuggestStatus');
    if (question.length < 10) {
      status.textContent = 'Please enter a question of at least 10 characters.';
      return;
    }
    const url = 'mailto:contact@bqlibrary.org?subject=' +
      encodeURIComponent('Suggested technology question') +
      '&body=' + encodeURIComponent('Hello,\\n\\nI would like to suggest this question for the BQLibrary technology page:\\n\\n' + question + '\\n');
    status.textContent = 'Your email app may open with a draft. You must send it from your email app to submit the question.';
    const link = document.createElement('a');
    link.href = url;
    link.click();
  });
 get('techEmail').addEventListener('click',()=>{
  const message=get('techInquiry').value.trim(),status=get('techEmailStatus');
  if(message.length<25){status.textContent='Add two or three sentences about the decision and its deadline before preparing an inquiry.';return;}
  const address='contact@bqlibrary.org';
  const subject='Inquiry: Independent Organizational Readiness Review';
  const body='Hello,\n\nI am considering an organizational readiness review for a technology or business-process investment. Here is the decision and our readiness question (no confidential material):\n\n'+message+'\n\nPlease let me know whether this fits your scope and how you would proceed.\n';
  const url='mailto:'+address+'?subject='+encodeURIComponent(subject)+'&body='+encodeURIComponent(body);
  status.textContent='Your email app may open with a draft. Send the draft from your email app when you are ready.';
  const draft=document.createElement('a');
  draft.href=url;
  draft.click();
 });
})();
